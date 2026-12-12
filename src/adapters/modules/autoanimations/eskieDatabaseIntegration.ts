import { BaseFoundryAdapter } from '../../foundry/index.js';
import { dependency } from '../../../lib/dependency.js';
import { log } from '../../../lib/logger.js';
import { format } from '../../../lib/utils.js';
import {
    ESKIE_AA_MENU_UPDATES,
    EskieAaDbSection,
    EskieAssetTier,
    EskieMenuAssetSpec,
    EskieMenuUpdateMap,
    EskieMenuUpdateTables,
} from './eskieMenuUpdates.js';

const foundryPlatform = new BaseFoundryAdapter();

/**
 * Automated Animations 8.0.8 is required:
 * - 8.0.7 introduced `AutomatedAnimations.refreshDatabase()` to rebuild select menus after `aa.ready`.
 * - 8.0.8 fixed `_templates` preservation across `refreshDatabase()` re-registrations.
 */
export const MIN_AA_DATABASE_VERSION = '8.0.8';
const MIN_AA_WARNING_FOUNDRY_GENERATION = 14;

const VALID_AA_DB_SECTIONS: ReadonlySet<string> = new Set<EskieAaDbSection>([
    'melee',
    'range',
    'return',
    'static',
    'templatefx',
]);

const RANGE_SECTIONS: ReadonlySet<EskieAaDbSection> = new Set<EskieAaDbSection>([
    'range',
    'return',
]);

const PREFERRED_TEMPLATE_DISTANCES: readonly string[] = ['30ft', '15ft', '60ft', '05ft', '90ft'];

const COLOR_WILDCARD = '.{{color}}';

const UNSAFE_OBJECT_KEYS: ReadonlySet<string> = new Set(['__proto__', 'constructor', 'prototype']);

function isSafeObjectKey(key: string): boolean {
    return Boolean(key) && !UNSAFE_OBJECT_KEYS.has(key);
}

function getSubPaths(path: string): string[] {
    const raw = Sequencer.Database.getPathsUnder(path);
    return Array.isArray(raw) ? raw : [];
}

const TIER_MODULES: Record<EskieAssetTier, { moduleId: string; dbNamespace: string }> = {
    free: { moduleId: 'eskie-effects-free', dbNamespace: 'eskie-free' },
    premium: { moduleId: 'eskie-effects', dbNamespace: 'eskie' },
};

const KNOWN_COLOR_LABELS: Readonly<Record<string, string>> = {
    blackgreen: 'Black Green',
    bluepurple: 'Blue Purple',
    bluewhite: 'Blue White',
    blueyellow: 'Blue Yellow',
    bronze: 'Bronze',
    colorless: 'Colorless',
    darkpurple: 'Dark Purple',
    gold: 'Gold',
    greenblack: 'Green Black',
    greenpink: 'Green Pink',
    iron: 'Iron',
    lightpurple: 'Light Purple',
    orangeyellow: 'Orange Yellow',
    purpleblack: 'Purple Black',
    purpleyellow: 'Purple Yellow',
    redblack: 'Red Black',
    redorange: 'Red Orange',
    redyellow: 'Red Yellow',
    rose_gold: 'Rose Gold',
    silver: 'Silver',
    tan: 'Tan',
    whiteyellow: 'White Yellow',
    yellowwhite: 'Yellow White',
};

interface ResolvedSequencerData {
    files: string[];
    rangeFiles: Record<string, string[]> | null;
    template: number[] | null;
    markers: Record<string, unknown> | null;
}

export interface EskieAaRegistrationResult {
    registered: number;
    skippedByVersion: number;
    skippedMissing: number;
    skippedByPremium: number;
    pendingNamespaces: string[];
    refreshed: boolean;
    warning?: string;
}

type AaTranslationBucket = 'menuTypes' | 'animations' | 'variants' | 'colors';

let cachedAaDatabase: Record<string, any> | null = null;
let warnedOutdatedAa = false;

/**
 * Safely retrieves the active Automated Animations global API without throwing
 * if an older/mocked environment has not exposed `AutomatedAnimations`.
 */
function getAutomatedAnimationsApi(): { refreshDatabase?: () => void } | null {
    const modApi = (game.modules.get('autoanimations') as any)?.api;
    if (modApi?.refreshDatabase) return modApi;
    return typeof AutomatedAnimations !== 'undefined' ? AutomatedAnimations : null;
}

/**
 * Resets internal registration state (primarily for unit tests).
 */
export function resetEskieAaIntegrationState(): void {
    cachedAaDatabase = null;
    warnedOutdatedAa = false;
}

/**
 * Converts a display label into a clean, Sequencer-safe lowercase identifier
 * containing only alphanumeric characters and underscores (no dots).
 */
export function toAaKey(label: string, namespacePrefix = ''): string {
    const slug = label
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');

    if (!namespacePrefix) return slug;
    const prefix = `${namespacePrefix}_`;
    return slug.startsWith(prefix) ? slug : `${prefix}${slug}`;
}

/**
 * Formats an identifier key into a readable title-cased display label.
 */
function humanizeKey(key: string, bucket: AaTranslationBucket): string {
    if (bucket === 'colors' && KNOWN_COLOR_LABELS[key]) {
        return KNOWN_COLOR_LABELS[key];
    }
    return key
        .split(/[_-]+/)
        .filter(Boolean)
        .map((segment) => `${segment.charAt(0).toUpperCase()}${segment.slice(1)}`)
        .join(' ');
}

/**
 * Registers a fallback display label under `game.i18n.translations.autoanimations.<bucket>.<key>`
 * only when Automated Animations does not already provide a localization for that key.
 */
function ensureAaTranslation(bucket: AaTranslationBucket, key: string, label: string): void {
    if (!isSafeObjectKey(key)) return;
    const fullKey = `autoanimations.${bucket}.${key}`;
    if (game.i18n.has(fullKey)) return;

    const translations = (game.i18n as any).translations;
    if (!translations) return;

    translations.autoanimations ??= {};
    translations.autoanimations[bucket] ??= {};
    if (!translations.autoanimations[bucket][key]) {
        translations.autoanimations[bucket][key] = label;
    }
}

/**
 * Checks whether a value is a non-default Sequencer template tuple `[gridSize, start, end]`.
 */
function isNonDefaultTemplate(template: unknown): template is number[] {
    if (!Array.isArray(template) || template.length < 3) return false;
    return !(template[0] === 100 && template[1] === 0 && template[2] === 0);
}

/**
 * Registers a Sequencer template tuple into `aaDatabase._templates` and returns its key.
 */
function registerAaTemplate(aaDatabase: Record<string, any>, template: number[]): string {
    const templateKey = `eskie_tpl_${template.join('_')}`;
    aaDatabase._templates ??= {};
    aaDatabase._templates[templateKey] = [...template];
    return templateKey;
}

/**
 * Normalizes a file string or string array to a non-empty array of file paths.
 */
function normalizeFileList(raw: unknown): string[] {
    if (!raw) return [];
    if (Array.isArray(raw)) {
        return raw.filter((item): item is string => Boolean(item) && typeof item === 'string');
    }
    return typeof raw === 'string' ? [raw] : [];
}

/**
 * Extracts concrete file paths, optional distance map, template, and markers from
 * a `Sequencer.Database.getEntry(...)` result.
 */
function extractSequencerEntry(path: string, isRangeSection: boolean): ResolvedSequencerData | null {
    const raw = Sequencer.Database.getEntry(path, { softFail: true });
    if (!raw) return null;

    if (typeof raw === 'string') {
        return { files: [raw], rangeFiles: null, template: null, markers: null };
    }

    // Multiple SequencerFile entries under a branch (e.g. attack variations 01/02/03)
    if (Array.isArray(raw)) {
        const files: string[] = [];
        let template: number[] | null = null;
        let markers: Record<string, unknown> | null = null;

        for (const item of raw) {
            if (!item) continue;
            if (typeof item === 'string') {
                files.push(item);
                continue;
            }
            if (item.rangeFind && item.file) {
                const picked = pickPreferredDistanceFile(item.file);
                if (picked.length) files.push(...picked);
            } else {
                files.push(...normalizeFileList(item.file));
            }
            if (!template) {
                const candidate = item.template ?? item.originalMetadata?.template;
                if (isNonDefaultTemplate(candidate)) template = [...candidate];
            }
            if (!markers) {
                const candidateMarkers = item.markers ?? item.originalMetadata?.markers;
                if (candidateMarkers) markers = foundryPlatform.deepClone(candidateMarkers);
            }
        }

        if (!files.length) return null;
        return { files, rangeFiles: null, template, markers };
    }

    const templateCandidate = raw.template ?? raw.originalMetadata?.template;
    const template = isNonDefaultTemplate(templateCandidate) ? [...templateCandidate] : null;
    const rawMarkers = raw.markers ?? raw.originalMetadata?.markers;
    const markers = rawMarkers ? foundryPlatform.deepClone(rawMarkers) : null;

    if (raw.rangeFind && raw.file) {
        if (isRangeSection) {
            const rangeFiles: Record<string, string[]> = {};
            for (const [distKey, distVal] of Object.entries(raw.file)) {
                const list = normalizeFileList(distVal);
                if (list.length) rangeFiles[distKey] = list;
            }
            if (!Object.keys(rangeFiles).length) return null;
            return { files: [], rangeFiles, template, markers };
        }

        const picked = pickPreferredDistanceFile(raw.file);
        if (!picked.length) return null;
        return { files: picked, rangeFiles: null, template, markers };
    }

    const files = normalizeFileList(raw.file);
    if (!files.length) return null;
    return { files, rangeFiles: null, template, markers };
}

/**
 * Selects a representative distance file list from a range-find map when inserting
 * into non-range sections (such as `templatefx` cones/rays).
 */
function pickPreferredDistanceFile(rangeMap: Record<string, unknown>): string[] {
    for (const key of PREFERRED_TEMPLATE_DISTANCES) {
        const list = normalizeFileList(rangeMap[key]);
        if (list.length) return list;
    }
    for (const val of Object.values(rangeMap)) {
        const list = normalizeFileList(val);
        if (list.length) return list;
    }
    return [];
}

/**
 * Resolves all available color entries from Sequencer for a single map entry.
 * Supports:
 * 1. Mid-path `{{color}}` wildcard (e.g. `eskie-free.poison.01.{{color}}.full`)
 * 2. Color-parent path (e.g. `eskie-free.fire.01` -> auto-discovers child color keys)
 * 3. Direct leaf path (e.g. `eskie-free.emote.angry.01` -> uses `spec.color ?? 'regular'`)
 */
function resolveEntryColors(
    assetPath: string,
    spec: EskieMenuAssetSpec,
    isRangeSection: boolean
): Map<string, ResolvedSequencerData> {
    const colorMap = new Map<string, ResolvedSequencerData>();

    if (assetPath.includes(COLOR_WILDCARD)) {
        const [parentPath, suffix = ''] = assetPath.split(COLOR_WILDCARD);
        if (!parentPath || !Sequencer.Database.entryExists(parentPath)) return colorMap;

        const colorKeys = getSubPaths(parentPath);
        for (const colorKey of colorKeys) {
            if (!isSafeObjectKey(colorKey) || colorKey.startsWith('_')) continue;
            const concretePath = `${parentPath}.${colorKey}${suffix}`;
            if (!Sequencer.Database.entryExists(concretePath)) continue;
            const extracted = extractSequencerEntry(concretePath, isRangeSection);
            if (extracted) colorMap.set(colorKey, extracted);
        }
        return colorMap;
    }

    if (!Sequencer.Database.entryExists(assetPath)) return colorMap;

    const childKeys = getSubPaths(assetPath);
    if (childKeys.length > 0) {
        for (const colorKey of childKeys) {
            if (!isSafeObjectKey(colorKey) || colorKey.startsWith('_')) continue;
            const concretePath = `${assetPath}.${colorKey}`;
            if (!Sequencer.Database.entryExists(concretePath)) continue;
            const extracted = extractSequencerEntry(concretePath, isRangeSection);
            if (extracted) colorMap.set(colorKey, extracted);
        }
        return colorMap;
    }

    const leafData = extractSequencerEntry(assetPath, isRangeSection);
    const leafColor = spec.color ?? 'regular';
    if (leafData && isSafeObjectKey(leafColor)) {
        colorMap.set(leafColor, leafData);
    }
    return colorMap;
}

/**
 * Inserts resolved colors and metadata into an AA variant node, guaranteeing that
 * color keys always precede `_markers` / `_template` so AA's `build-filepath.js`
 * `Object.keys(variant)[0]` never selects a metadata key.
 */
function writeVariantColors(
    aaDatabase: Record<string, any>,
    variantNode: Record<string, any>,
    colorMap: Map<string, ResolvedSequencerData>,
    section: EskieAaDbSection
): void {
    const isRangeSection = RANGE_SECTIONS.has(section);
    const isTemplateSection = section === 'templatefx';
    const existingMarkers = variantNode._markers;
    const existingTemplate = variantNode._template;
    delete variantNode._markers;
    delete variantNode._template;

    let sharedMarkers: Record<string, unknown> | null = existingMarkers ?? null;
    let sharedTemplate: string | null = existingTemplate ?? null;

    for (const [colorKey, data] of colorMap.entries()) {
        ensureAaTranslation('colors', colorKey, humanizeKey(colorKey, 'colors'));

        if (isRangeSection && data.rangeFiles) {
            const colorEntry: Record<string, any> = { ...data.rangeFiles };
            if (data.template) {
                colorEntry._template = registerAaTemplate(aaDatabase, data.template);
            }
            if (data.markers) {
                colorEntry._markers = foundryPlatform.deepClone(data.markers);
            }
            variantNode[colorKey] = colorEntry;
        } else {
            variantNode[colorKey] = [...data.files];
            if (data.markers && !sharedMarkers) {
                sharedMarkers = foundryPlatform.deepClone(data.markers);
            }
            if (!isTemplateSection && data.template && !sharedTemplate) {
                sharedTemplate = registerAaTemplate(aaDatabase, data.template);
            }
        }
    }

    if (!isRangeSection) {
        if (!isTemplateSection && sharedTemplate) variantNode._template = sharedTemplate;
        if (sharedMarkers) variantNode._markers = sharedMarkers;
    }
}

/**
 * Parses a `<dbSection>.<menuType>` category string into validated components.
 */
function parseCategory(category: string): { section: EskieAaDbSection; menuType: string } | null {
    const dotIndex = category.indexOf('.');
    if (dotIndex <= 0) return null;

    const section = category.slice(0, dotIndex);
    const menuType = category.slice(dotIndex + 1);
    if (!VALID_AA_DB_SECTIONS.has(section) || !isSafeObjectKey(menuType) || menuType.includes('.')) return null;

    return { section: section as EskieAaDbSection, menuType };
}

/**
 * Returns the active Eskie Effects tiers (`premium` prioritized ahead of `free`).
 */
function getActiveEskieTiers(): EskieAssetTier[] {
    const tiers: EskieAssetTier[] = [];
    if (game.modules.get(TIER_MODULES.premium.moduleId)?.active) tiers.push('premium');
    if (game.modules.get(TIER_MODULES.free.moduleId)?.active) tiers.push('free');
    return tiers;
}

/**
 * Options controlling how a tier table is applied when both premium and free
 * Eskie Effects modules are active simultaneously.
 */
interface TierApplyOptions {
    /** Records `${section}.${menuType}.${animKey}` for every title registered by this pass. */
    recordRegisteredTitles?: Set<string>;
    /** Records `${section}.${menuType}.${animKey}.${variantKey}` for every variant registered by this pass. */
    recordRegisteredVariants?: Set<string>;
    /**
     * When applying the `free` table alongside an active `premium` module, provides the
     * installed premium version and keys already handled by premium so free only acts as
     * a fallback for versions newer than premium (`minVersion > premiumVersion`) or titles
     * that premium did not register.
     */
    premiumContext?: {
        version: string;
        pending: boolean;
        registeredTitles: ReadonlySet<string>;
        registeredVariants: ReadonlySet<string>;
    };
}

/**
 * Applies a single tier's menu update map into `aaDatabase`.
 */
function applyTierTable(
    aaDatabase: Record<string, any>,
    table: EskieMenuUpdateMap,
    installedVersion: string,
    options: TierApplyOptions = {}
): { registered: number; skippedByVersion: number; skippedMissing: number; skippedByPremium: number } {
    let registered = 0;
    let skippedByVersion = 0;
    let skippedMissing = 0;
    let skippedByPremium = 0;
    const { recordRegisteredTitles, recordRegisteredVariants, premiumContext } = options;

    for (const [category, titleMap] of Object.entries(table)) {
        if (!titleMap) continue;
        const parsed = parseCategory(category);
        if (!parsed) {
            log.warn(`EMP + AA | Ignoring invalid Eskie menu category "${category}"`);
            continue;
        }

        const { section, menuType } = parsed;
        const isRangeSection = RANGE_SECTIONS.has(section);

        for (const [title, assetEntries] of Object.entries(titleMap)) {
            const animKey = toAaKey(title, 'eskie');
            const titleId = `${section}.${menuType}.${animKey}`;
            let animInserted = false;

            for (const [assetPath, spec] of Object.entries(assetEntries)) {
                if (spec.minVersion && foundryPlatform.isNewerVersion(spec.minVersion, installedVersion)) {
                    skippedByVersion++;
                    log.debug(`EMP + AA | Skipping "${assetPath}" (requires v${spec.minVersion}, installed v${installedVersion})`);
                    continue;
                }

                const variantKey = toAaKey(spec.variant);
                if (!isSafeObjectKey(animKey) || !isSafeObjectKey(variantKey)) continue;
                const variantId = `${titleId}.${variantKey}`;

                if (premiumContext) {
                    const isCoveredByPremiumVersion = !spec.minVersion
                        || !foundryPlatform.isNewerVersion(spec.minVersion, premiumContext.version);
                    if (premiumContext.registeredVariants.has(variantId)) {
                        skippedByPremium++;
                        continue;
                    }
                    if (isCoveredByPremiumVersion && (premiumContext.pending || premiumContext.registeredTitles.has(titleId))) {
                        skippedByPremium++;
                        continue;
                    }
                }

                const colorMap = resolveEntryColors(assetPath, spec, isRangeSection);
                if (colorMap.size === 0) {
                    skippedMissing++;
                    log.debug(`EMP + AA | Skipping "${assetPath}" (not found in Sequencer database)`);
                    continue;
                }

                aaDatabase[section] ??= {};
                aaDatabase[section][menuType] ??= {};
                aaDatabase[section][menuType][animKey] ??= {};
                aaDatabase[section][menuType][animKey][variantKey] ??= {};

                writeVariantColors(
                    aaDatabase,
                    aaDatabase[section][menuType][animKey][variantKey],
                    colorMap,
                    section
                );

                ensureAaTranslation('menuTypes', menuType, humanizeKey(menuType, 'menuTypes'));
                ensureAaTranslation('animations', animKey, title);
                ensureAaTranslation('variants', variantKey, spec.variant);

                recordRegisteredTitles?.add(titleId);
                recordRegisteredVariants?.add(variantId);
                animInserted = true;
                registered++;
            }

            if (animInserted) {
                log.debug(`EMP + AA | Registered "${title}" into ${section}.${menuType}`);
            }
        }
    }

    return { registered, skippedByVersion, skippedMissing, skippedByPremium };
}

/**
 * Registers active Eskie Effects Free and/or Premium assets into Automated Animations'
 * animation selection dropdown menus (`aaDatabase`) and refreshes AA's menu options.
 *
 * Requires Automated Animations `>= 8.0.8` (`AutomatedAnimations.refreshDatabase`).
 * When an older version of Automated Animations is active alongside an Eskie Effects
 * module on Foundry VTT v14+, logs a console warning once without throwing or showing
 * a UI notification.
 *
 * @param {Record<string, any> | null} [aaDatabase] The `aaDatabase` object supplied by the `aa.ready` hook.
 * @param {EskieMenuUpdateTables} [tables=ESKIE_AA_MENU_UPDATES] Declarative menu map tables.
 * @returns {EskieAaRegistrationResult} Summary of registered, skipped, and pending entries.
 */
export function registerEskieAssetsInAutoAnimations(
    aaDatabase: Record<string, any> | null = cachedAaDatabase,
    tables: EskieMenuUpdateTables = ESKIE_AA_MENU_UPDATES
): EskieAaRegistrationResult {
    if (aaDatabase) {
        cachedAaDatabase = aaDatabase;
    }

    const result: EskieAaRegistrationResult = {
        registered: 0,
        skippedByVersion: 0,
        skippedMissing: 0,
        skippedByPremium: 0,
        pendingNamespaces: [],
        refreshed: false,
    };

    const aaModule = game.modules.get('autoanimations');
    if (!aaModule?.active) {
        log.debug('EMP + AA | Automated Animations is not active; skipping Eskie dropdown registration.');
        return result;
    }

    const activeTiers = getActiveEskieTiers();
    if (activeTiers.length === 0) {
        log.debug('EMP + AA | Neither Eskie Effects nor Eskie Effects Free is active; skipping AA dropdown registration.');
        return result;
    }

    const hasRequiredVersion = dependency.isActivated({
        id: 'autoanimations',
        min: MIN_AA_DATABASE_VERSION,
        ref: 'Automated Animations',
    });
    const aaApi = getAutomatedAnimationsApi();
    const hasRefreshApi = Boolean(aaApi?.refreshDatabase);

    if (!hasRequiredVersion || !hasRefreshApi) {
        if (foundryPlatform.generation >= MIN_AA_WARNING_FOUNDRY_GENERATION) {
            const currentVersion = aaModule.version ?? 'unknown';
            const warning = format(
                'EMP.autoanimations.eskieMenuVersionWarning',
                { minVersion: MIN_AA_DATABASE_VERSION, currentVersion },
                `Eskie Macro Pack: Automated Animations v${MIN_AA_DATABASE_VERSION}+ is required to register Eskie Effects assets into Automated Animations dropdown menus (found v${currentVersion}).`
            );
            result.warning = warning;
            if (!warnedOutdatedAa) {
                warnedOutdatedAa = true;
                log.warn(warning);
            }
        }
        return result;
    }

    if (!cachedAaDatabase) {
        log.debug('EMP + AA | aaDatabase is not ready yet; deferring Eskie dropdown registration.');
        return result;
    }

    const premiumTitles = new Set<string>();
    const premiumVariants = new Set<string>();
    const isPremiumActive = activeTiers.includes('premium');
    const premiumVersion = game.modules.get(TIER_MODULES.premium.moduleId)?.version ?? '0.0.0';
    let premiumPending = false;

    for (const tier of activeTiers) {
        const { moduleId, dbNamespace } = TIER_MODULES[tier];
        if (!Sequencer.Database.entryExists(dbNamespace)) {
            result.pendingNamespaces.push(dbNamespace);
            if (tier === 'premium') premiumPending = true;
            log.debug(`EMP + AA | Sequencer namespace "${dbNamespace}" not yet registered; awaiting registerSequencerDatabaseEntries.`);
            continue;
        }

        const installedVersion = game.modules.get(moduleId)?.version ?? '0.0.0';
        const tierOptions: TierApplyOptions = tier === 'premium'
            ? { recordRegisteredTitles: premiumTitles, recordRegisteredVariants: premiumVariants }
            : isPremiumActive
                ? {
                    premiumContext: {
                        version: premiumVersion,
                        pending: premiumPending,
                        registeredTitles: premiumTitles,
                        registeredVariants: premiumVariants,
                    },
                }
                : {};

        const tierStats = applyTierTable(cachedAaDatabase, tables[tier], installedVersion, tierOptions);
        result.registered += tierStats.registered;
        result.skippedByVersion += tierStats.skippedByVersion;
        result.skippedMissing += tierStats.skippedMissing;
        result.skippedByPremium += tierStats.skippedByPremium;
    }

    if (result.registered > 0) {
        aaApi?.refreshDatabase?.();
        result.refreshed = true;
        log.info(`EMP + AA | Registered ${result.registered} Eskie Effects entries into Automated Animations dropdown menus.`);
    }

    return result;
}

/**
 * Handles late Sequencer database registration for `eskie` / `eskie-free` when
 * `aa.ready` fired before Eskie Effects finished calling `Sequencer.Database.registerEntries`.
 */
export function handleLateEskieDatabaseRegistration(
    moduleName: string,
    tables: EskieMenuUpdateTables = ESKIE_AA_MENU_UPDATES
): EskieAaRegistrationResult | null {
    if (moduleName !== TIER_MODULES.free.dbNamespace && moduleName !== TIER_MODULES.premium.dbNamespace) {
        return null;
    }
    if (!cachedAaDatabase) return null;
    return registerEskieAssetsInAutoAnimations(cachedAaDatabase, tables);
}
