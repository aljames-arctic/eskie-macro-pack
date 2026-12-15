import { BaseModuleAdapter } from "../base-module-adapter.js";
import { BaseFoundryAdapter } from "../../foundry/index.js";
import { MODULE_ID } from "../../../lib/constants.js";
import { dependency } from "../../../lib/dependency.js";
import { defaultMenuSettings } from "./defaultMenuSettings.js";
import {
    autorecUpdateFormApplication,
    generateAutorecUpdate,
    countEmpAutoanimationsEntries,
    uninstallEmpFromAutoAnimations,
} from "../../../ui/autoanimations/updateMenu.js";
import { blfxAdapter } from "../blfx/blfx-module-adapter.js";
import { log } from '../../../lib/logger.js';
import { localize, format } from "../../../lib/utils.js";
import {
    registerEskieAssetsInAutoAnimations,
    handleLateEskieDatabaseRegistration,
    MIN_AA_DATABASE_VERSION,
    EskieAaRegistrationResult,
} from "./eskieDatabaseIntegration.js";
import {
    ESKIE_AA_MENU_UPDATES,
    ESKIE_FREE_MENU_UPDATES,
    ESKIE_PREMIUM_MENU_UPDATES,
    EskieMenuUpdateTables,
} from "./eskieMenuUpdates.js";

const foundryPlatform = new BaseFoundryAdapter();

export const AA_ACTION_MENUS = ['melee', 'range', 'ontoken', 'templatefx', 'aura', 'preset'] as const;
export const AA_ALL_MENUS = [...AA_ACTION_MENUS, 'aefx'] as const;

/**
 * Normalizes an Automated Animations autorec label the same way AA matches names
 * (case-insensitive and whitespace-insensitive).
 * @param {string} label Raw autorec label
 * @returns {string} Canonical comparison key
 */
export function normalizeAutorecLabel(label: string | null | undefined): string {
    return String(label ?? '').trim().toLowerCase().replace(/\s+/g, '');
}

export interface AutoanimationsMenu {
    melee: any[];
    range: any[];
    ontoken: any[];
    templatefx: any[];
    preset: any[];
    aura: any[];
    aefx: any[];
    version: number;
    [key: string]: any;
}

/**
 * Inserts or replaces an Automated Animations autorec entry while enforcing Global Autorec
 * label uniqueness across all colliding action menus (`melee`, `range`, `ontoken`, `templatefx`,
 * `aura`, `preset`) and within `aefx` (case- and space-insensitive).
 * @param {AutoanimationsMenu} menu Target AA menu object
 * @param {string} stdTrigger Standardized AA trigger key
 * @param {any} entry Autorec entry to insert
 */
export function upsertAutoanimationsMenuEntry(menu: AutoanimationsMenu, stdTrigger: string, entry: any): void {
    const normalizedLabel = normalizeAutorecLabel(entry.label);
    const targetMenus = stdTrigger === 'aefx' ? ['aefx'] : [...AA_ACTION_MENUS];

    for (const menuKey of targetMenus) {
        if (menuKey === stdTrigger) continue;
        const otherList = menu[menuKey];
        if (!Array.isArray(otherList)) continue;
        const crossIdx = otherList.findIndex((e: any) => normalizeAutorecLabel(e.label) === normalizedLabel);
        if (crossIdx >= 0) {
            log.warn(`EMP + AA | Duplicate Global Autorec label "${entry.label}" detected across "${menuKey}" and "${stdTrigger}". Replacing earlier "${menuKey}" entry to avoid Automated Animations collisions.`);
            otherList.splice(crossIdx, 1);
        }
    }

    const existingIdx = menu[stdTrigger].findIndex((e: any) => normalizeAutorecLabel(e.label) === normalizedLabel);
    if (existingIdx >= 0) {
        menu[stdTrigger][existingIdx] = entry;
    } else {
        menu[stdTrigger].push(entry);
    }
}

export const EMP_AA_Menu: AutoanimationsMenu = {
    melee: [],
    range: [],
    ontoken: [],
    templatefx: [],
    preset: [],
    aura: [],
    aefx: [],
    version: defaultMenuSettings.version,
};

/**
 * Standardizes trigger names to match AA expected values.
 * @param {string} trigger Input trigger name
 * @returns {string} Standardized trigger key
 */
export function standardizeTrigger(trigger: any) {
    const cleanTrigger = (trigger ?? "").toLowerCase();
    switch (cleanTrigger) {
        case "ontoken":
        case "token":
            return "ontoken";

        case "templatefx":
        case "template":
            return "templatefx";

        case "aura":
            return "aura";

        case "aefx":
        case "effect":
            return "aefx";

        case "melee":
        case "melee-target":
            return "melee";

        case "range":
        case "ranged-target":
            return "range";

        default:
            throw new Error(`EMP + AA | Unknown trigger type "${trigger}"`);
    }
}

// Convert object to stringified JSON and escape quotes
// For instance: { key: "value" } -> "{ "key": \"value\"}"
function JSONformatObject(obj: any, depth = 1) {
    if (obj === null) return 'null';
    if (obj === undefined) return 'undefined';
    const type = typeof obj;
    /* Special case for eskie.effect, eskie.mask, and eskie.summon functions */
    if (type === 'string' && (obj.startsWith("eskie.effect.") || obj.startsWith("eskie.mask.") || obj.startsWith("eskie.summon."))) return obj;
    /* Better looking JSON stringify */
    if (type === 'string') return '\'' + obj + '\'';
    if (type === 'boolean' || type === 'number') return obj;
    if (type === 'function') return obj.toString();
    if (Array.isArray(obj)) return JSON.stringify(obj);

    const keys = Object.keys(obj);
    if (keys.length === 0) return '{}';

    const ret: string[] = [];
    for (const prop of keys) {
        ret.push(`\n` + ' '.repeat(depth * 2) + `${prop}: ${JSONformatObject(obj[prop], depth + 1)}`);
    }
    const closeIndent = ' '.repeat((depth - 1) * 2);
    return `{${ret.join(',')}\n${closeIndent}}`;
}

/**
 * Formats a key for active concentration effects.
 * @param {string} key The effect key
 * @param {string} [fallback=key] Human-readable fallback label
 * @returns {string} Formatted concentrating name
 */
export function CONCENTRATING(key: any, fallback = key): string {
    const localizedName = (typeof key === 'string' && (key.includes(":") || key.includes(" "))) ? key : localize(`EMP.effects.${key}`, fallback);
    return format("EMP.effects.concentratingPrefix", { name: localizedName }, `Concentrating: ${localizedName}`);
}

/**
 * Automated Animations (AA) Module Adapter.
 * Encapsulates Automated Animations autorec configuration generation, internal menu storage,
 * and dialog synchronization.
 */
export class AutoanimationsModuleAdapter extends BaseModuleAdapter {
    menu: any;

    constructor(menu: any = null) {
        super("autoanimations");
        this.menu = menu ?? EMP_AA_Menu;
    }

    /**
     * Standardizes trigger names to match AA expected values.
     * @param {string} trigger Input trigger name
     * @returns {string} Standardized trigger key
     */
    standardizeTrigger(trigger: any): any {
        return standardizeTrigger(trigger);
    }

    /**
     * Creates a template for an Automated Animations autorec entry formatted for Eskie Macro Pack use case.
     * @param {string} key Identifier key
     * @param {string} trigger Trigger category
     * @param {string} animation Global animation handler path
     * @param {object} config Configuration object
     * @param {string} [version="0.0.0"] Version string
     * @param {string} [fallback=key] Fallback label
     * @returns {object} The autorec entry
     */
    createAutorecEntry(key: any, trigger: any, animation: any, config: any, version = "0.0.0", fallback = key, options: any = {}) {
        const stdTrigger = this.standardizeTrigger(trigger);
        const defaultMenu = (defaultMenuSettings as Record<string, any>)[stdTrigger];
        const defaultEntry = foundryPlatform.deepClone(defaultMenu[0]);
        const compendium = `Compendium.${MODULE_ID}.eskie-aa-integration`;

        const localizedLabel = options?.resolvedLabel ?? (
            (typeof key === 'string' && (key.includes(":") || key.includes(" ")))
                ? key
                : localize(`EMP.effects.${key}`, fallback)
        );

        let name = "UNSPECIFIED MACRO";
        switch (stdTrigger) {
            case "ontoken":
                name = `${compendium}.AA | Token`;
                break;
            case "melee":
            case "range":
                name = `${compendium}.AA | Target`;
                break;
            case "aefx":
                name = `${compendium}.AA | Effect`;
                break;
            case "aura":
            case "templatefx":
                name = `${compendium}.AA | Template`;
                break;
            case "preset" as any:
                break;
            default:
                throw new Error(`EMP + AA | Unknown trigger type "${stdTrigger}" for effect "${name}".`);
        }
        const effectConfig = { ...(config ?? {}), animation };

        const entry = {
            id: foundryPlatform.randomID(),
            label: localizedLabel,
            macro: {
                enable: true,
                name: name,
                args: JSONformatObject(effectConfig),
                playWhen: "2"
            },
            metaData: {
                label: localizedLabel,
                menu: stdTrigger,
                name: "Eskie Macro Pack",
                version: version
            }
        };

        return foundryPlatform.mergeObject(defaultEntry, entry, { inplace: false });
    }

    /**
     * Registers an animation entry internally into Automated Animations menu and Boss Loot FX registry.
     * @param {string} key Identifier key
     * @param {string} trigger Trigger category ('token', 'template', 'melee-target', etc.)
     * @param {string} animation Global animation handler path
     * @param {object} config Configuration object
     * @param {string} [version="0.0.0"] Version string
     * @param {string} [fallback=key] Fallback label
     * @param {object} [options={}] Additional options
     */
    async register(key: any, trigger: any, animation: any, config: any, version: string = "0.0.0", fallback: any = key, options: any = {}): Promise<void> {
        const stdTrigger = this.standardizeTrigger(trigger);
        const entry = this.createAutorecEntry(key, stdTrigger, animation, config, version, fallback, options);
        if (entry) {
            upsertAutoanimationsMenuEntry(this.menu, stdTrigger, entry);
        }
        blfxAdapter.register(key, trigger, animation, config, version, fallback, options);
    }

    /**
     * Submits registered animations to Automated Animations.
     * @param {object} [menuOverride] Optional pre-filtered AA menu to submit instead of `this.menu`
     * @returns {Promise<void>}
     */
    async submit(menuOverride?: any) {
        if (!game?.user?.isGM) return;
        const developmentVersion = "#{VERSION}#";
        const moduleVersion = game?.modules?.get(MODULE_ID)?.version ?? "1.0.0";
        const lastUpdate = game?.settings?.get(MODULE_ID, "autorecVersion") ?? "0.0.0";
        const shouldUpdate = moduleVersion === developmentVersion || foundryPlatform.isNewerVersion(moduleVersion, lastUpdate);
        if (!shouldUpdate) return;

        if (!dependency.isActivated({ id: "autoanimations", min: "6.5.1" }, localize("EMP.autoanimations.skipped", "Automated Animations integration skipped."))) {
            return;
        }

        const targetMenu = menuOverride ?? this.menu;
        const { missingEntriesList, updatedEntriesList, customEntriesList } = await generateAutorecUpdate(targetMenu);
        if (missingEntriesList.length || updatedEntriesList.length || customEntriesList.length) {
            new autorecUpdateFormApplication(targetMenu).render(true);
        } else {
            log.info(localize("EMP.updateMenu.nothing", "All Eskie Macro Pack animations are up to date!"));
        }

        if (moduleVersion !== developmentVersion && game.settings) {
            await game.settings.set(MODULE_ID, "autorecVersion", moduleVersion);
        }
    }

    /**
     * Counts how many Eskie Macro Pack presets are currently installed in Automated Animations.
     */
    async countInstalled(): Promise<{ total: number; byMenu: Record<string, number> }> {
        return countEmpAutoanimationsEntries();
    }

    /**
     * Removes all Eskie Macro Pack presets (`metaData.name === "Eskie Macro Pack"`) from
     * Automated Animations while preserving user and third-party entries.
     */
    async uninstall(): Promise<{ removedCount: number; byMenu: Record<string, number> }> {
        return uninstallEmpFromAutoAnimations();
    }

    /**
     * Registers active Eskie Effects assets into Automated Animations dropdown menus.
     * @param {Record<string, any> | null} [aaDatabase] AA database passed by `aa.ready`
     * @param {EskieMenuUpdateTables} [tables=ESKIE_AA_MENU_UPDATES] Declarative menu update tables
     * @returns {EskieAaRegistrationResult} Registration summary
     */
    registerEskieAssets(
        aaDatabase?: Record<string, any> | null,
        tables: EskieMenuUpdateTables = ESKIE_AA_MENU_UPDATES
    ): EskieAaRegistrationResult {
        return registerEskieAssetsInAutoAnimations(aaDatabase, tables);
    }

    /**
     * Completes deferred Eskie Effects dropdown registration when Sequencer registers
     * `eskie` or `eskie-free` after `aa.ready` has already fired.
     * @param {string} moduleName Sequencer database namespace just registered
     * @param {EskieMenuUpdateTables} [tables=ESKIE_AA_MENU_UPDATES] Declarative menu update tables
     * @returns {EskieAaRegistrationResult | null} Registration summary or null if unrelated
     */
    handleLateEskieDatabase(
        moduleName: string,
        tables: EskieMenuUpdateTables = ESKIE_AA_MENU_UPDATES
    ): EskieAaRegistrationResult | null {
        return handleLateEskieDatabaseRegistration(moduleName, tables);
    }
}

export const autoanimationsAdapter = new AutoanimationsModuleAdapter();

export function createAutorecEntry(key: any, trigger: any, animation: any, config: any, version = "0.0.0", fallback = key, options: any = {}) {
    return autoanimationsAdapter.createAutorecEntry(key, trigger, animation, config, version, fallback, options);
}

export function register(key: any, trigger: any, animation: any, config: any, version = "0.0.0", fallback = key, options: any = {}) {
    return autoanimationsAdapter.register(key, trigger, animation, config, version, fallback, options);
}

export function submit(menuOverride?: any) {
    return autoanimationsAdapter.submit(menuOverride);
}

// Direct API alias object for backward compatibility
export const autoanimations = {
    register,
    submit,
    uninstall: () => autoanimationsAdapter.uninstall(),
    countInstalled: () => autoanimationsAdapter.countInstalled(),
    createAutorecEntry,
    standardizeTrigger,
    registerEskieAssets: (aaDatabase?: Record<string, any> | null, tables?: EskieMenuUpdateTables) =>
        autoanimationsAdapter.registerEskieAssets(aaDatabase, tables),
    handleLateEskieDatabase: (moduleName: string, tables?: EskieMenuUpdateTables) =>
        autoanimationsAdapter.handleLateEskieDatabase(moduleName, tables),
    eskieMenuUpdates: ESKIE_AA_MENU_UPDATES,
};

export {
    ESKIE_AA_MENU_UPDATES,
    ESKIE_FREE_MENU_UPDATES,
    ESKIE_PREMIUM_MENU_UPDATES,
    MIN_AA_DATABASE_VERSION,
    registerEskieAssetsInAutoAnimations,
    handleLateEskieDatabaseRegistration,
};
