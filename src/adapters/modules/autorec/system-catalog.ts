import { MODULE_ID } from '../../../lib/constants.js';

/**
 * Supported auto-recognition game system categories.
 */
export type AutorecSystemCategory = 'dnd5e' | 'pf2e' | 'cyberpunk' | 'daggerheart' | 'misc';

/**
 * Canonical display order for game system categories in UI menus.
 */
export const AUTOREC_SYSTEM_CATEGORIES: readonly AutorecSystemCategory[] = Object.freeze([
    'dnd5e',
    'pf2e',
    'cyberpunk',
    'daggerheart',
    'misc',
]);

/**
 * Default world setting for auto-recognition system filtering.
 * All systems default to disabled so no sync prompt appears on world load until configured.
 */
export const DEFAULT_AUTOREC_SYSTEMS: Readonly<Record<AutorecSystemCategory, boolean>> = Object.freeze({
    dnd5e: false,
    pf2e: false,
    cyberpunk: false,
    daggerheart: false,
    misc: false,
});

/**
 * Metadata describing a selectable system filter category.
 */
export interface AutorecSystemDefinition {
    id: AutorecSystemCategory;
    labelKey: string;
    fallbackLabel: string;
    descriptionKey: string;
    fallbackDescription: string;
    icon: string;
    foundrySystemIds: readonly string[];
}

/**
 * UI and Foundry system-ID definitions for each auto-recognition category.
 */
export const AUTOREC_SYSTEM_DEFINITIONS: readonly AutorecSystemDefinition[] = Object.freeze([
    {
        id: 'dnd5e',
        labelKey: 'EMP.configureAutorec.systems.dnd5e.name',
        fallbackLabel: 'D&D 5e',
        descriptionKey: 'EMP.configureAutorec.systems.dnd5e.description',
        fallbackDescription: 'Spells, class features, maneuvers, and conditions for Dungeons & Dragons 5th Edition.',
        icon: 'fa-solid fa-dice-d20',
        foundrySystemIds: ['dnd5e'],
    },
    {
        id: 'pf2e',
        labelKey: 'EMP.configureAutorec.systems.pf2e.name',
        fallbackLabel: 'Pathfinder',
        descriptionKey: 'EMP.configureAutorec.systems.pf2e.description',
        fallbackDescription: 'Spells, Gunslinger feats, Oracle focus spells, and shared abilities for Pathfinder.',
        icon: 'fa-solid fa-compass',
        foundrySystemIds: ['pf2e', 'pf1'],
    },
    {
        id: 'cyberpunk',
        labelKey: 'EMP.configureAutorec.systems.cyberpunk.name',
        fallbackLabel: 'Cyberpunk Red',
        descriptionKey: 'EMP.configureAutorec.systems.cyberpunk.description',
        fallbackDescription: 'Cyberware and futuristic effects for Cyberpunk Red.',
        icon: 'fa-solid fa-microchip',
        foundrySystemIds: ['cyberpunk-red-core'],
    },
    {
        id: 'daggerheart',
        labelKey: 'EMP.configureAutorec.systems.daggerheart.name',
        fallbackLabel: 'Daggerheart',
        descriptionKey: 'EMP.configureAutorec.systems.daggerheart.description',
        fallbackDescription: 'Domain spells, class features, and conditions aligned for Daggerheart.',
        icon: 'fa-solid fa-heart',
        foundrySystemIds: ['daggerheart'],
    },
    {
        id: 'misc',
        labelKey: 'EMP.configureAutorec.systems.misc.name',
        fallbackLabel: 'Misc',
        descriptionKey: 'EMP.configureAutorec.systems.misc.description',
        fallbackDescription: 'System-agnostic emotes, generic summons, utilities, and standalone animations.',
        icon: 'fa-solid fa-shapes',
        foundrySystemIds: [],
    },
]);

/**
 * Resolved categorization and cross-system naming metadata for a registered animation.
 */
export interface AnimationSystemMetadata {
    /** Native system dictated by the animation's `eskie.effect.*` / `eskie.summon.*` path (first entry in `systems` unless overridden). */
    native: AutorecSystemCategory;
    /** All system categories that include this animation. */
    systems: readonly AutorecSystemCategory[];
    /**
     * System-specific canonical names when a game system uses a different title
     * for the same underlying animation (e.g. PF2e Remaster or Daggerheart names).
     */
    names?: Partial<Record<AutorecSystemCategory, string>>;
}

/**
 * System metadata options passed directly on `adapter.autorec.register(..., options)`.
 */
export interface AnimationSystemOptions {
    /** System categories this animation belongs to; the first entry is the native system unless `nativeSystem` is specified. */
    systems?: readonly AutorecSystemCategory[];
    /** Explicit native system override if different from `systems[0]`. */
    nativeSystem?: AutorecSystemCategory;
    /** Optional per-system display name overrides (e.g. `{ pf2e: 'Breathe Fire' }`). */
    systemNames?: Partial<Record<AutorecSystemCategory, string>>;
}

const FOUNDRY_SYSTEM_TO_CATEGORY: Readonly<Record<string, AutorecSystemCategory>> = Object.freeze(
    AUTOREC_SYSTEM_DEFINITIONS.reduce<Record<string, AutorecSystemCategory>>((acc, def) => {
        for (const sysId of def.foundrySystemIds) {
            acc[sysId] = def.id;
        }
        return acc;
    }, {})
);

/**
 * Normalizes a partial/raw system selection object into a complete canonical map
 * containing explicit boolean values for every supported category.
 */
export function normalizeAutorecSystems(
    raw?: Partial<Record<string, unknown>> | null
): Record<AutorecSystemCategory, boolean> {
    const source = raw ?? {};
    return {
        dnd5e: Boolean(source.dnd5e),
        pf2e: Boolean(source.pf2e),
        cyberpunk: Boolean(source.cyberpunk),
        daggerheart: Boolean(source.daggerheart),
        misc: Boolean(source.misc),
    };
}

/**
 * Reads the configured world setting (`eskie-macros.autorecSystems`), returning
 * all-false defaults when unconfigured or not yet registered.
 */
export function getConfiguredAutorecSystems(): Record<AutorecSystemCategory, boolean> {
    try {
        const stored = game.settings?.get(MODULE_ID, 'autorecSystems') as Partial<Record<string, unknown>> | undefined;
        return normalizeAutorecSystems(stored);
    } catch {
        return { ...DEFAULT_AUTOREC_SYSTEMS };
    }
}

/**
 * Returns the ordered list of enabled system categories from a selection map.
 */
export function getSelectedAutorecSystems(
    selection?: Partial<Record<string, unknown>> | null
): AutorecSystemCategory[] {
    const normalized = selection ? normalizeAutorecSystems(selection) : getConfiguredAutorecSystems();
    return AUTOREC_SYSTEM_CATEGORIES.filter((cat) => normalized[cat]);
}

/**
 * Returns true if at least one game system category is enabled for auto-recognition sync.
 */
export function hasSelectedAutorecSystems(
    selection?: Partial<Record<string, unknown>> | null
): boolean {
    return getSelectedAutorecSystems(selection).length > 0;
}

/**
 * Maps a Foundry `game.system.id` to its matching EMP auto-recognition category,
 * or `null` when the active world uses an unmapped system.
 */
export function getActiveSystemCategory(systemId: string | null = game.system?.id ?? null): AutorecSystemCategory | null {
    if (!systemId) return null;
    const cleaned = systemId.toLowerCase();
    return FOUNDRY_SYSTEM_TO_CATEGORY[cleaned] ?? null;
}

/**
 * Resolves the authoritative system categorization metadata declared on an
 * `adapter.autorec.register(..., options)` call.
 * Uses `options.nativeSystem ?? options.systems?.[0] ?? 'misc'` as the native system.
 */
export function resolveAnimationSystemMetadata(
    options?: AnimationSystemOptions
): AnimationSystemMetadata {
    const declaredSystems = options?.systems?.length ? [...options.systems] : null;
    const native: AutorecSystemCategory = options?.nativeSystem ?? declaredSystems?.[0] ?? 'misc';
    const rawSystems = declaredSystems ?? [native];
    const systems = rawSystems.includes(native) ? rawSystems : [native, ...rawSystems];
    const names = options?.systemNames ? { ...options.systemNames } : undefined;

    return names ? { native, systems, names } : { native, systems };
}

/**
 * Resolves the aligned display name for an animation entry:
 * 1. If the active world's game system includes this animation, align to the active system's name.
 * 2. Otherwise, align to the animation's native representative (dictated by `eskie.effect.*` / `eskie.summon.*`).
 */
export function resolveAlignedBaseName(
    nativeLabel: string,
    metadata: AnimationSystemMetadata,
    activeCategory: AutorecSystemCategory | null
): string {
    if (activeCategory && metadata.systems.includes(activeCategory)) {
        return metadata.names?.[activeCategory] ?? nativeLabel;
    }
    return metadata.names?.[metadata.native] ?? nativeLabel;
}
