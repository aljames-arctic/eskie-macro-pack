import { MODULE_ID } from '../../../lib/constants.js';
import { log } from '../../../lib/logger.js';
import { localize, format } from '../../../lib/utils.js';
import { autoanimationsAdapter, AutoanimationsMenu } from '../autoanimations/autoanimations-module-adapter.js';
import { defaultMenuSettings } from '../autoanimations/defaultMenuSettings.js';
import { blfxAdapter, BlfxModuleAdapter, isBlfxAutorecAvailable } from '../blfx/blfx-module-adapter.js';
import { ManageAutorecApp } from '../../../ui/autorec/manageAutorecMenu.js';
import {
    AutorecSystemCategory,
    AnimationSystemMetadata,
    AUTOREC_SYSTEM_CATEGORIES,
    getActiveSystemCategory,
    getConfiguredAutorecSystems,
    getSelectedAutorecSystems,
    hasSelectedAutorecSystems,
    resolveAlignedBaseName,
    resolveAnimationSystemMetadata,
} from './system-catalog.js';

type AutorecDecoratorType = 'concentrating' | 'melee' | 'ranged';

interface DecoratedKeyMeta {
    decorator: AutorecDecoratorType;
    key: string;
    fallback: string;
}

export interface AutorecRegistrationRecord {
    key: any;
    trigger: string;
    stdTrigger: string;
    animation: string;
    config: any;
    version: string;
    fallback: any;
    options: Record<string, any>;
    decoratedMeta: DecoratedKeyMeta | null;
}

export interface ResolvedAutorecRegistration extends AutorecRegistrationRecord {
    metadata: AnimationSystemMetadata;
    resolvedLabel: string;
}

export interface AutorecFilterOptions {
    selectedSystems?: Partial<Record<AutorecSystemCategory, boolean>> | null;
    activeSystemId?: string | null;
}

function applyDecoratorPrefix(decorator: AutorecDecoratorType, label: string): string {
    switch (decorator) {
        case 'concentrating':
            return format('EMP.effects.concentratingPrefix', { name: label }, `Concentrating: ${label}`);
        case 'melee':
            return format('EMP.effects.meleePrefix', { name: label }, `(Melee) ${label}`);
        case 'ranged':
            return format('EMP.effects.rangedPrefix', { name: label }, `(Ranged) ${label}`);
    }
}

/**
 * Unified Auto-Recognition (Autorec) Manager for Eskie Macro Pack.
 * Coordinates automatic animation recognition registration across Automated Animations (AA)
 * and Boss Loot FX (BLFX), enforcing user system filters, cross-system name alignment,
 * and destination preferences.
 */
export class AutorecManager {
    aa: any;
    blfx: any;
    private triggersByPath: Map<string, string> = new Map();
    private triggersByConfig: WeakMap<object, string> = new WeakMap();
    private registrations: AutorecRegistrationRecord[] = [];
    private decoratedKeys: Map<string, DecoratedKeyMeta> = new Map();

    constructor(aa: any = autoanimationsAdapter, blfx: any = blfxAdapter) {
        this.aa = aa;
        this.blfx = blfx;
    }

    /**
     * Registers an animation entry simultaneously into Automated Animations and Boss Loot FX.
     * @param {string} key Unique identifier key or localized name
     * @param {string} trigger Trigger category ('token', 'template', 'melee-target', 'ranged-target', 'aura', 'effect')
     * @param {string} animation Global function path (e.g. "eskie.effect.armsOfHadar")
     * @param {object} config Configuration object passed to the effect
     * @param {string} [version="0.0.0"] Entry version
     * @param {string} [fallback=key] Human-readable fallback name
     * @param {object} [options={}] Additional integration-specific configuration
     */
    register(key: any, trigger: any, animation: any, config: any, version: string = '0.0.0', fallback: any = key, options: any = {}): void {
        if (animation && trigger && !this.triggersByPath.has(animation)) {
            this.triggersByPath.set(animation, trigger);
        }
        if (config && trigger && !this.triggersByConfig.has(config)) {
            this.triggersByConfig.set(config, trigger);
        }

        const stdTrigger = this.aa.standardizeTrigger(trigger);
        const decoratedMeta = typeof key === 'string' ? (this.decoratedKeys.get(key) ?? null) : null;
        const record: AutorecRegistrationRecord = {
            key,
            trigger,
            stdTrigger,
            animation,
            config,
            version,
            fallback,
            options: options ?? {},
            decoratedMeta,
        };

        const existingIdx = this.registrations.findIndex(
            (r) => r.key === record.key && r.stdTrigger === record.stdTrigger && r.animation === record.animation
        );
        if (existingIdx >= 0) {
            this.registrations[existingIdx] = record;
        } else {
            this.registrations.push(record);
        }

        this.aa.register(key, trigger, animation, config, version, fallback, options);
        this.blfx.register(key, trigger, animation, config, version, fallback, options);
    }

    /**
     * Returns all raw registrations stored in this AutorecManager.
     */
    getRegistrations(): readonly AutorecRegistrationRecord[] {
        return this.registrations;
    }

    /**
     * Resolves the aligned display label for a registration record given the active world system.
     */
    resolveRegistrationLabel(
        record: AutorecRegistrationRecord,
        metadata: AnimationSystemMetadata,
        activeCategory: AutorecSystemCategory | null
    ): string {
        if (record.decoratedMeta) {
            const { decorator, key, fallback } = record.decoratedMeta;
            const nativeBase = (typeof key === 'string' && (key.includes(':') || key.includes(' ')))
                ? key
                : localize(`EMP.effects.${key}`, fallback);
            const alignedBase = resolveAlignedBaseName(nativeBase, metadata, activeCategory);
            return applyDecoratorPrefix(decorator, alignedBase);
        }

        const nativeLabel = (typeof record.key === 'string' && (record.key.includes(':') || record.key.includes(' ')))
            ? record.key
            : localize(`EMP.effects.${record.key}`, record.fallback);
        return resolveAlignedBaseName(nativeLabel, metadata, activeCategory);
    }

    /**
     * Returns registrations filtered by selected game systems, with labels aligned to the active
     * world system (or native representative) and cross-system duplicates collapsed to one entry
     * per `(animation, stdTrigger)`.
     */
    getFilteredRegistrations(options: AutorecFilterOptions = {}): ResolvedAutorecRegistration[] {
        const selected = getSelectedAutorecSystems(options.selectedSystems ?? getConfiguredAutorecSystems());
        if (selected.length === 0) return [];

        const selectedSet = new Set<AutorecSystemCategory>(selected);
        const activeCategory = getActiveSystemCategory(options.activeSystemId ?? game.system?.id ?? null);
        const groupedByAnimTrigger = new Map<string, ResolvedAutorecRegistration[]>();

        for (const rec of this.registrations) {
            const metadata = resolveAnimationSystemMetadata(rec.options);
            if (!metadata.systems.some((sys) => selectedSet.has(sys))) continue;

            const resolvedLabel = this.resolveRegistrationLabel(rec, metadata, activeCategory);
            const resolved: ResolvedAutorecRegistration = {
                ...rec,
                metadata,
                resolvedLabel,
            };

            const dedupeKey = `${rec.animation}::${rec.stdTrigger}`;
            const existingGroup = groupedByAnimTrigger.get(dedupeKey);
            if (!existingGroup) {
                groupedByAnimTrigger.set(dedupeKey, [resolved]);
                continue;
            }

            if (existingGroup.some((entry) => entry.resolvedLabel === resolvedLabel)) {
                continue;
            }

            const sameNative = existingGroup.every((entry) => entry.metadata.native === metadata.native);
            if (sameNative) {
                existingGroup.push(resolved);
                continue;
            }

            // Cross-system registrations for the same (animation, trigger): keep strictly one,
            // preferring the entry native to the active game system when present.
            if (activeCategory && metadata.native === activeCategory) {
                groupedByAnimTrigger.set(dedupeKey, [resolved]);
            }
        }

        const output: ResolvedAutorecRegistration[] = [];
        for (const group of groupedByAnimTrigger.values()) {
            output.push(...group);
        }
        return output;
    }

    /**
     * Builds an Automated Animations menu containing only animations matching the selected
     * game systems, with labels aligned to the active world system or native representative.
     */
    buildFilteredAutoanimationsMenu(options: AutorecFilterOptions = {}): AutoanimationsMenu {
        const menu: AutoanimationsMenu = {
            melee: [],
            range: [],
            ontoken: [],
            templatefx: [],
            preset: [],
            aura: [],
            aefx: [],
            version: defaultMenuSettings.version,
        };

        const filtered = this.getFilteredRegistrations(options);
        for (const rec of filtered) {
            const entry = this.aa.createAutorecEntry(
                rec.key,
                rec.stdTrigger,
                rec.animation,
                rec.config,
                rec.version,
                rec.fallback,
                { ...rec.options, resolvedLabel: rec.resolvedLabel }
            );
            if (!entry) continue;

            const bucket = menu[rec.stdTrigger];
            const existingIdx = bucket.findIndex((e: any) => e.label === entry.label);
            if (existingIdx >= 0) {
                bucket[existingIdx] = entry;
            } else {
                bucket.push(entry);
            }
        }

        return menu;
    }

    /**
     * Builds a Boss Loot FX registry containing only animations matching the selected
     * game systems, with item/effect labels aligned to the active world system or native representative.
     */
    buildFilteredBlfxRegistry(options: AutorecFilterOptions = {}): Record<string, any> {
        const tempRegistry: Record<string, any> = {};
        const tempAdapter = new BlfxModuleAdapter(tempRegistry);
        const systemId = options.activeSystemId ?? game?.system?.id ?? 'dnd5e';
        const filtered = this.getFilteredRegistrations(options);

        for (const rec of filtered) {
            tempAdapter.register(
                rec.key,
                rec.trigger,
                rec.animation,
                rec.config,
                rec.version,
                rec.fallback,
                {
                    ...rec.options,
                    systemId: rec.options?.systemId ?? systemId,
                    resolvedLabel: rec.resolvedLabel,
                }
            );
        }

        return tempRegistry;
    }

    /**
     * Counts how many registered presets belong to each system category.
     */
    getSystemCategoryCounts(): Record<AutorecSystemCategory, number> {
        const counts: Record<AutorecSystemCategory, number> = {
            dnd5e: 0,
            pf2e: 0,
            cyberpunk: 0,
            daggerheart: 0,
            misc: 0,
        };

        for (const category of AUTOREC_SYSTEM_CATEGORIES) {
            const seen = new Set<string>();
            for (const rec of this.registrations) {
                const metadata = resolveAnimationSystemMetadata(rec.options);
                if (!metadata.systems.includes(category)) continue;
                seen.add(`${rec.animation}::${rec.stdTrigger}::${rec.key}`);
            }
            counts[category] = seen.size;
        }

        return counts;
    }

    /**
     * Look up the primary autorec trigger category registered for an animation path or default_config reference.
     * @param {string} [animationPath] Global animation path (e.g. "eskie.effect.silence")
     * @param {object} [defaultConfig] Effect module's DEFAULT_CONFIG reference
     * @returns {string|null} Trigger category ('template', 'effect', 'aura', 'token', 'melee-target', 'ranged-target') or null
     */
    getTrigger(animationPath?: string, defaultConfig?: object | null): string | null {
        if (animationPath && this.triggersByPath.has(animationPath)) {
            return this.triggersByPath.get(animationPath) ?? null;
        }
        if (defaultConfig && this.triggersByConfig.has(defaultConfig)) {
            return this.triggersByConfig.get(defaultConfig) ?? null;
        }
        return null;
    }

    /**
     * Formats a key for active concentration effects.
     * @param {string} key The effect key
     * @param {string} [fallback=key] Human-readable fallback label
     * @returns {string} Formatted concentrating name
     */
    CONCENTRATING(key: any, fallback: any = key): string {
        const localizedName = (typeof key === 'string' && (key.includes(':') || key.includes(' '))) ? key : localize(`EMP.effects.${key}`, fallback);
        const formatted = applyDecoratorPrefix('concentrating', localizedName);
        if (typeof key === 'string') {
            this.decoratedKeys.set(formatted, { decorator: 'concentrating', key, fallback: String(fallback ?? key) });
        }
        return formatted;
    }

    /**
     * Formats a key/name for melee attack variants.
     * @param {string} key The effect key or item name
     * @param {string} [fallback=key] Human-readable fallback label
     * @returns {string} Formatted label with (Melee) prefix
     */
    MELEE(key: any, fallback: any = key): string {
        const localizedName = (typeof key === 'string' && (key.includes(':') || key.includes(' '))) ? key : localize(`EMP.effects.${key}`, fallback);
        const formatted = applyDecoratorPrefix('melee', localizedName);
        if (typeof key === 'string') {
            this.decoratedKeys.set(formatted, { decorator: 'melee', key, fallback: String(fallback ?? key) });
        }
        return formatted;
    }

    /**
     * Formats a key/name for ranged attack variants.
     * @param {string} key The effect key or item name
     * @param {string} [fallback=key] Human-readable fallback label
     * @returns {string} Formatted label with (Ranged) prefix
     */
    RANGED(key: any, fallback: any = key): string {
        const localizedName = (typeof key === 'string' && (key.includes(':') || key.includes(' '))) ? key : localize(`EMP.effects.${key}`, fallback);
        const formatted = applyDecoratorPrefix('ranged', localizedName);
        if (typeof key === 'string') {
            this.decoratedKeys.set(formatted, { decorator: 'ranged', key, fallback: String(fallback ?? key) });
        }
        return formatted;
    }

    /**
     * Executes the submission process according to the world's configured autorecTarget
     * and selected game systems. When no game systems are selected in Configure Auto-Recognition,
     * world-load prompting is skipped cleanly.
     * @param {object} [options={}]
     * @param {boolean} [options.force=false] Force submission regardless of version
     * @param {Partial<Record<AutorecSystemCategory, boolean>>} [options.selectedSystems] Optional system selection override
     * @param {string|null} [options.activeSystemId] Optional active Foundry system ID override
     * @returns {Promise<void>}
     */
    async submit(options: any = {}): Promise<void> {
        if (!game?.user?.isGM) return;

        const filterOptions: AutorecFilterOptions = {
            selectedSystems: options.selectedSystems ?? getConfiguredAutorecSystems(),
            activeSystemId: options.activeSystemId ?? game.system?.id ?? null,
        };

        if (!hasSelectedAutorecSystems(filterOptions.selectedSystems)) {
            log.debug('Autorec sync skipped on world load: no animation systems selected in Configure Auto-Recognition.');
            return;
        }

        const target = game.settings?.get(MODULE_ID, 'autorecTarget') ?? 'ask';
        log.debug(`AutorecManager.submit called with configured target: "${target}"`);

        switch (target) {
            case 'autoanimations': {
                const filteredMenu = this.buildFilteredAutoanimationsMenu(filterOptions);
                await this.aa.submit(filteredMenu);
                break;
            }

            case 'blfx':
                if (isBlfxAutorecAvailable()) {
                    const filteredRegistry = this.buildFilteredBlfxRegistry(filterOptions);
                    await this.blfx.submit(options.force ?? false, filteredRegistry);
                } else {
                    log.debug('BLFX autorec target configured but requires Foundry v13+ and Patreon module (boss-loot-assets-premium).');
                }
                break;

            case 'none':
                log.debug('Autorec integration disabled in settings.');
                break;

            case 'ask':
            default: {
                const isAaActive = Boolean(game.modules?.get('autoanimations')?.active);
                const isBlfxActive = isBlfxAutorecAvailable();

                if (!isAaActive && !isBlfxActive) {
                    log.debug('Neither Automated Animations nor Boss Loot FX (v13+ Patreon) is active. Skipping autorec destination prompt.');
                    return;
                }

                if (isAaActive && !isBlfxActive) {
                    const filteredMenu = this.buildFilteredAutoanimationsMenu(filterOptions);
                    await this.aa.submit(filteredMenu);
                    return;
                }

                if (isBlfxActive && !isAaActive) {
                    const filteredRegistry = this.buildFilteredBlfxRegistry(filterOptions);
                    await this.blfx.submit(options.force ?? false, filteredRegistry);
                    return;
                }

                new ManageAutorecApp().render(true);
                break;
            }
        }
    }

    /**
     * Opens the manage auto-recognition dialog manually.
     */
    promptDestinationDialog() {
        new ManageAutorecApp().render(true);
    }
}

export const autorecManager = new AutorecManager();

export function register(key: any, trigger: any, animation: any, config: any, version = '0.0.0', fallback = key, options: any = {}) {
    return autorecManager.register(key, trigger, animation, config, version, fallback, options);
}

export function CONCENTRATING(key: any, fallback = key) {
    return autorecManager.CONCENTRATING(key, fallback);
}

export function MELEE(key: any, fallback = key) {
    return autorecManager.MELEE(key, fallback);
}

export function RANGED(key: any, fallback = key) {
    return autorecManager.RANGED(key, fallback);
}

export async function submit(options: any = {}) {
    return autorecManager.submit(options);
}

export function promptDestinationDialog() {
    return autorecManager.promptDestinationDialog();
}

export function getTrigger(animationPath?: string, defaultConfig?: object | null): string | null {
    return autorecManager.getTrigger(animationPath, defaultConfig);
}

export const autorec = {
    register,
    getTrigger,
    submit,
    promptDestinationDialog,
    CONCENTRATING,
    MELEE,
    RANGED,
    getFilteredRegistrations: (options?: AutorecFilterOptions) => autorecManager.getFilteredRegistrations(options),
    buildFilteredAutoanimationsMenu: (options?: AutorecFilterOptions) => autorecManager.buildFilteredAutoanimationsMenu(options),
    buildFilteredBlfxRegistry: (options?: AutorecFilterOptions) => autorecManager.buildFilteredBlfxRegistry(options),
    getSystemCategoryCounts: () => autorecManager.getSystemCategoryCounts(),
    autoanimations: autoanimationsAdapter,
    blfx: blfxAdapter,
};

export * from './system-catalog.js';
