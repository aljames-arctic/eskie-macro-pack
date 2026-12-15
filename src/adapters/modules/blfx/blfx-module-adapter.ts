import { BaseModuleAdapter } from "../base-module-adapter.js";
import { BaseFoundryAdapter } from "../../foundry/index.js";
import { MODULE_ID } from "../../../lib/constants.js";
import { log } from '../../../lib/logger.js';
import { localize } from "../../../lib/utils.js";
import {
    BlfxAutorecUpdateFormApplication,
    generateBlfxAutorecUpdate,
    countEmpBlfxEntries,
    uninstallEmpFromBlfx,
} from "../../../ui/blfx/updateMenu.js";

const foundryPlatform = new BaseFoundryAdapter();

/**
 * Checks whether the current Foundry environment is generation 13 or newer.
 * @returns {boolean}
 */
export function isFoundryV13Plus() {
    if (!game?.release && !game?.version) return false;
    const generation = game.release?.generation ?? parseInt(String(game.version ?? "0").split('.')[0], 10);
    return Boolean(generation >= 13);
}

/**
 * Checks whether Boss Loot FX Custom Auto-Recognition is supported and available.
 * Requires Foundry v13+ AND the Patreon module ('boss-loot-assets-premium') to be active.
 * Free module ('boss-loot-assets-free') does not support Custom Auto-Recognition.
 * @returns {boolean}
 */
export function isBlfxAutorecAvailable() {
    return isFoundryV13Plus() && Boolean(
        game?.modules?.get('boss-loot-assets-premium')?.active ||
        game?.modules?.get('blfx-animation-editor-premium')?.active
    );
}

/**
 * Checks whether Boss Loot FX has enabled external custom auto-recognition updates in game settings.
 * Setting: boss-loot-assets-premium.blfxCustomAutoRecUpdates
 * @returns {boolean}
 */
export function isBlfxCustomAutoRecUpdatesEnabled(): boolean {
    for (const modId of ['boss-loot-assets-premium', 'blfx-animation-editor-premium', 'blfx']) {
        const fullKey = `${modId}.blfxCustomAutoRecUpdates`;
        if ((game?.settings?.settings as any)?.has?.(fullKey)) {
            try {
                return Boolean((game?.settings as any)?.get(modId, 'blfxCustomAutoRecUpdates'));
            } catch {
                // Continue checking fallback namespaces
            }
        }
    }
    try {
        const directVal = (game?.settings as any)?.get?.('boss-loot-assets-premium', 'blfxCustomAutoRecUpdates');
        if (typeof directVal === 'boolean') return directVal;
    } catch {}
    return false;
}

/**
 * Modern ApplicationV2 dialog instructing the user to enable custom auto-recognition updates in BLFX settings.
 */
export class BlfxEnableUpdatesDialog extends (foundryPlatform.HandlebarsApplicationMixin(foundryPlatform.ApplicationV2) as any) {
    static DEFAULT_OPTIONS = {
        id: "empBlfxEnableUpdatesDialog",
        classes: ["eskie-world-scripts-form", "eskie-dialog-v2", "eskie-blfx-prompt"],
        tag: "div",
        window: {
            title: "EMP.blfxPrompt.enableUpdatesTitle",
            icon: "fa-solid fa-dragon"
        },
        position: {
            width: 500,
            height: "auto"
        }
    };

    static get PARTS() {
        return {
            content: {
                template: `modules/${MODULE_ID}/src/ui/blfx/enableUpdatesPrompt.html`
            }
        };
    }

    _onRender(context: any, options: any): void {
        super._onRender?.(context, options);

        this.element?.querySelector('button[name="openSettings"]')?.addEventListener("click", (event: any) => {
            event.preventDefault();
            if (game.settings?.sheet) {
                game.settings.sheet.render(true);
            }
            this.close();
        });

        this.element?.querySelector('button[name="dismiss"]')?.addEventListener("click", (event: any) => {
            event.preventDefault();
            this.close();
        });
    }
}

/**
 * Prompts the user with an instructional ApplicationV2 dialog to enable custom auto-recognition updates in BLFX settings.
 * @returns {Promise<BlfxEnableUpdatesDialog>}
 */
export async function promptEnableBlfxUpdates() {
    const dialog = new BlfxEnableUpdatesDialog();
    return dialog.render(true);
}

/**
 * Internal registry storing Boss Loot FX auto-recognition entries grouped by system -> item -> activity -> trigger.
 */
export const EMP_BLFX_Registry = {};

/**
 * Standard trigger key mapping for BLFX Custom Auto-Recognition.
 */
export const BLFX_TRIGGER_MAP: Record<string, string> = {
    melee: "afterAttack",
    "melee-target": "afterAttack",
    range: "afterAttack",
    "ranged-target": "afterAttack",
    attack: "afterAttack",
    afterattack: "afterAttack",
    damage: "afterDamage",
    afterdamage: "afterDamage",
    template: "createTemplate",
    templatefx: "createTemplate",
    createtemplate: "createTemplate",
    summon: "afterSummon",
    aftersummon: "afterSummon",
    effect: "afterActiveEffects",
    aefx: "afterActiveEffects",
    "active-effect": "afterActiveEffects",
    ae: "afterActiveEffects",
    afteractiveeffects: "afterActiveEffects",
    token: "afterItemUse",
    ontoken: "afterItemUse",
    aura: "afterItemUse",
    preset: "afterItemUse",
    afteritemuse: "afterItemUse"
};

/**
 * Standard display names for BLFX trigger categories.
 */
export const BLFX_TRIGGER_NAMES: Record<string, string> = {
    afterItemUse: "After Activity Use (Default)",
    afterAttack: "After Attack Roll",
    afterDamage: "After Damage Roll",
    afterActiveEffects: "After Active Effects",
    afterSummon: "After Summon",
    createTemplate: "After Template Create"
};

/**
 * Standardize trigger mode for BLFX.
 * Supported BLFX trigger modes: 'afterItemUse', 'afterAttack', 'afterDamage', 'afterActiveEffects', 'createTemplate', 'afterSummon'.
 * @param {string} trigger AA-style trigger name
 * @param {string} [customTrigger] Optional explicit BLFX trigger override
 * @returns {string} Standardized BLFX trigger name
 */
export function standardizeBlfxTrigger(trigger: string, customTrigger?: string): string {
    if (customTrigger) return customTrigger;
    const cleanTrigger = (trigger ?? '').toLowerCase();
    return BLFX_TRIGGER_MAP[cleanTrigger] ?? "afterItemUse";
}

/**
 * Canonical macroType values understood natively by Boss Loot FX (BLFX).
 * Guaranteed to contain zero generic or internal fallback strings.
 */
export const VALID_BLFX_MACRO_TYPES = Object.freeze([
    "On Target or Token",
    "On Target or Token (AE)",
    "Teleport Source Token",
    "Teleport Target Token(s)",
    "Attack Melee",
    "Attack Ranged",
    "Summon",
    "Template Circle",
    "Template Cone",
    "Template Line",
    "Template Square"
]);

/**
 * Resolves an explicit macroType strictly understood by BLFX.
 * Eliminates generic fallbacks like "Macro" or "Template".
 * @param {string} triggerMode BLFX trigger mode
 * @param {string} trigger Original trigger identifier
 * @param {string} [key=""] Item/effect key
 * @param {object} [options={}] Additional configuration overrides
 * @returns {string} One of the VALID_BLFX_MACRO_TYPES
 */
export function resolveBlfxMacroType(triggerMode: string, trigger: string, key: string = "", options: any = {}): string {
    if (options.macroType && VALID_BLFX_MACRO_TYPES.includes(options.macroType)) {
        return options.macroType;
    }

    switch (triggerMode) {
        case "afterActiveEffects":
            return "On Target or Token (AE)";

        case "afterSummon":
            return "Summon";

        case "createTemplate": {
            const shape = (options.templateType ?? options.shape ?? '').toLowerCase();
            const cleanKey = String(key ?? '').toLowerCase();
            if (shape === 'cone' || cleanKey.includes('cone')) return "Template Cone";
            if (shape === 'line' || shape === 'ray' || cleanKey.includes('line') || cleanKey.includes('ray')) return "Template Line";
            if (shape === 'square' || shape === 'rect' || cleanKey.includes('square')) return "Template Square";
            return "Template Circle";
        }

        case "afterAttack":
        case "afterDamage": {
            if (['melee', 'melee-target'].includes(trigger)) return "Attack Melee";
            if (['token', 'ontoken'].includes(trigger)) return "On Target or Token";
            return "Attack Ranged";
        }

        case "afterItemUse":
        default: {
            const cleanKey = String(key ?? '').toLowerCase();
            if (cleanKey.includes('teleport')) {
                return (cleanKey.includes('target') || trigger.includes('target'))
                    ? "Teleport Target Token(s)"
                    : "Teleport Source Token";
            }
            return "On Target or Token";
        }
    }
}

/**
 * Creates a JavaScript macro command string for BLFX to invoke an Eskie Macro Pack effect.
 * @param {string} animation Global function path (e.g. "eskie.effect.armsOfHadar")
 * @param {string} trigger Trigger type
 * @param {object} config Configuration object passed to the effect
 * @returns {string} Generated JavaScript snippet
 */
export function buildBlfxMacroCommand(animation: any, trigger: any, config: any) {
    const standardized = standardizeBlfxTrigger(trigger);
    const serializedConfig = JSON.stringify(config ?? {}, null, 4);

    if (standardized === 'afterActiveEffects') {
        return `// Eskie Macro Pack Autorec (On Target or Token - AE)
const config = ${serializedConfig};

const source = (typeof sourceToken !== 'undefined' && sourceToken) || null;
const target = (typeof targetTokens !== 'undefined' && (targetTokens[0] ?? targetTokens.first?.())) || null;
const token = target || source || (typeof workflow !== 'undefined' && workflow?.token) || canvas?.tokens?.controlled?.[0] || null;
if (typeof effect !== 'undefined' && effect) {
    config.activeEffect = effect;
}
const adapter = game.modules.get('${MODULE_ID}')?.api?.adapter ?? foundry.utils;
const effectFn = adapter.getProperty(globalThis, '${animation}');
if (effectFn?.play) {
    if (source && target && source.id !== target.id) {
        await effectFn.play(source, target, config);
    } else if (token) {
        await effectFn.play(token, config);
    }
}`;
    }

    if (standardized === 'createTemplate') {
        return `// Eskie Macro Pack Autorec (Template)
const config = ${serializedConfig};

const resolvedToken = (typeof sourceToken !== 'undefined' && sourceToken) || (typeof workflow !== 'undefined' && workflow?.token) || canvas?.tokens?.controlled?.[0] || null;
const resolvedTemplate = (typeof templateDocument !== 'undefined' && templateDocument) || (typeof template !== 'undefined' && template) || (typeof templateDoc !== 'undefined' && templateDoc) || (typeof regionDocument !== 'undefined' && regionDocument) || (typeof region !== 'undefined' && region) || (typeof workflow !== 'undefined' && workflow?.template) || null;
const resolvedTargets = (typeof targetTokens !== 'undefined' && targetTokens) || (typeof targets !== 'undefined' && targets) || (typeof workflow !== 'undefined' && (workflow?.targets?.first?.() ? Array.from(workflow.targets) : [])) || [];
const resolvedItem = (typeof item !== 'undefined' && item) || (typeof workflow !== 'undefined' && workflow?.item) || null;
const resolvedActivity = (typeof activity !== 'undefined' && activity) || (typeof workflow !== 'undefined' && workflow?.activity) || null;
if (resolvedTemplate) config.template = resolvedTemplate;
if (resolvedTargets?.length) config.targets = resolvedTargets;
if (resolvedItem) config.item = resolvedItem;
if (resolvedActivity) config.activity = resolvedActivity;
const adapter = game.modules.get('${MODULE_ID}')?.api?.adapter ?? foundry.utils;
const effect = adapter.getProperty(globalThis, '${animation}');
if (effect?.play) {
    await effect.play(resolvedToken, config);
}`;
    }

    if (standardized === 'afterSummon') {
        return `// Eskie Macro Pack Autorec (Summon)
const config = ${serializedConfig};

const token = (typeof sourceToken !== 'undefined' && sourceToken) || (typeof workflow !== 'undefined' && workflow?.token) || canvas?.tokens?.controlled?.[0] || null;
const targets = (typeof targetTokens !== 'undefined' && targetTokens?.length) ? targetTokens : [];
if (targets.length) config.targets = targets;
const adapter = game.modules.get('${MODULE_ID}')?.api?.adapter ?? foundry.utils;
const effect = adapter.getProperty(globalThis, '${animation}');
if (effect?.play && token) {
    await effect.play(token, config);
}`;
    }

    if (standardized === 'afterAttack' || standardized === 'afterDamage') {
        return `// Eskie Macro Pack Autorec (Targeted)
const config = ${serializedConfig};

const token = (typeof sourceToken !== 'undefined' && sourceToken) || (typeof workflow !== 'undefined' && workflow?.token) || canvas?.tokens?.controlled?.[0] || null;
const target = (typeof targetTokens !== 'undefined' && (targetTokens?.first?.() ?? Array.from(targetTokens ?? [])[0])) || (typeof workflow !== 'undefined' && (workflow?.targets?.first?.() ?? Array.from(workflow?.targets ?? [])[0])) || Array.from(game.user?.targets ?? [])[0] || null;
const adapter = game.modules.get('${MODULE_ID}')?.api?.adapter ?? foundry.utils;
const effect = adapter.getProperty(globalThis, '${animation}');
if (effect?.play) {
    if (target) {
        await effect.play(token, target, config);
    } else if (token) {
        await effect.play(token, config);
    }
}`;
    }

    return `// Eskie Macro Pack Autorec
const config = ${serializedConfig};

const resolvedToken = (typeof sourceToken !== 'undefined' && sourceToken) || (typeof workflow !== 'undefined' && workflow?.token) || canvas?.tokens?.controlled?.[0] || null;
const resolvedTemplate = (typeof templateDocument !== 'undefined' && templateDocument) || (typeof template !== 'undefined' && template) || (typeof templateDoc !== 'undefined' && templateDoc) || (typeof regionDocument !== 'undefined' && regionDocument) || (typeof region !== 'undefined' && region) || (typeof workflow !== 'undefined' && workflow?.template) || null;
const resolvedItem = (typeof item !== 'undefined' && item) || (typeof workflow !== 'undefined' && workflow?.item) || null;
const resolvedActivity = (typeof activity !== 'undefined' && activity) || (typeof workflow !== 'undefined' && workflow?.activity) || null;
if (resolvedTemplate) config.template = resolvedTemplate;
if (resolvedItem) config.item = resolvedItem;
if (resolvedActivity) config.activity = resolvedActivity;
const adapter = game.modules.get('${MODULE_ID}')?.api?.adapter ?? foundry.utils;
const effect = adapter.getProperty(globalThis, '${animation}');
if (effect?.play && resolvedToken) {
    await effect.play(resolvedToken, config);
}`;
}

/**
 * Builds the complete nested BLFX resources payload.
 * @param {object} [registry=EMP_BLFX_Registry] Internal registry
 * @returns {object} Resources object matching BLFX format
 */
export function buildBlfxPayload(registry = EMP_BLFX_Registry) {
    return {
        name: "BLFX Custom Auto-Rec",
        flags: {
            "boss-loot-assets-premium": {
                customAutoRecognition: true
            },
            "boss-loot-assets-free": {
                customAutoRecognition: true
            },
            "blfx": {
                customAutoRecognition: true
            }
        },
        customAutoRecognition: foundryPlatform.duplicate(registry)
    };
}

/**
 * Safely merges EMP BLFX entries into the existing BLFX custom auto-recognition tree.
 * Preserves user-created custom animations while adding new EMP effects and updating existing EMP effects.
 * @param {object} existingData Existing BLFX customAutoRecognition settings data
 * @param {object} empRegistry EMP's internal BLFX registry
 * @returns {object} Merged payload ready for the blfx.register.CustomAutoRec hook
 */
export function mergeBlfxCustomAutoRec(existingData: any, empRegistry = EMP_BLFX_Registry) {
    let baseCustomTree = {};
    if (typeof existingData === 'string') {
        try { existingData = JSON.parse(existingData); } catch {}
    }
    if (existingData?.customAutoRecognition && typeof existingData.customAutoRecognition === 'object' && !Array.isArray(existingData.customAutoRecognition)) {
        baseCustomTree = foundryPlatform.duplicate(existingData.customAutoRecognition);
    } else if (existingData?.flags?.['boss-loot-assets-premium']?.customAutoRecognition && typeof existingData.flags['boss-loot-assets-premium'].customAutoRecognition === 'object') {
        baseCustomTree = foundryPlatform.duplicate(existingData.flags['boss-loot-assets-premium'].customAutoRecognition);
    } else if (existingData && typeof existingData === 'object' && !Array.isArray(existingData) && !existingData.flags) {
        baseCustomTree = foundryPlatform.duplicate(existingData);
    }
    if (typeof baseCustomTree !== 'object' || baseCustomTree === null || Array.isArray(baseCustomTree)) {
        baseCustomTree = {};
    }

    const mergedTree = foundryPlatform.duplicate(baseCustomTree);

    for (const [systemId, items] of Object.entries(empRegistry ?? {})) {
        if (!items || typeof items !== 'object') continue;
        if (!mergedTree[systemId] || typeof mergedTree[systemId] !== 'object') {
            mergedTree[systemId] = {};
        }

        for (const [itemSlug, activities] of Object.entries(items)) {
            if (!activities || typeof activities !== 'object') continue;
            if (!mergedTree[systemId][itemSlug] || typeof mergedTree[systemId][itemSlug] !== 'object') {
                mergedTree[systemId][itemSlug] = {};
            }

            for (const [activitySlug, triggers] of Object.entries(activities)) {
                if (!triggers || typeof triggers !== 'object') continue;
                if (!mergedTree[systemId][itemSlug][activitySlug] || typeof mergedTree[systemId][itemSlug][activitySlug] !== 'object') {
                    mergedTree[systemId][itemSlug][activitySlug] = {};
                }

                for (const [triggerMode, newEntry] of Object.entries(triggers)) {
                    if (!newEntry || typeof newEntry !== 'object') continue;
                    const existingEntry = mergedTree[systemId][itemSlug][activitySlug][triggerMode];

                    if (!existingEntry || typeof existingEntry !== 'object') {
                        mergedTree[systemId][itemSlug][activitySlug][triggerMode] = newEntry;
                    } else if (typeof existingEntry.note === 'string' && existingEntry.note.includes("Eskie Macro Pack")) {
                        mergedTree[systemId][itemSlug][activitySlug][triggerMode] = newEntry;
                    } else {
                        log.debug(`Preserving user custom BLFX entry for ${itemSlug}/${activitySlug}/${triggerMode}`);
                    }
                }
            }
        }
    }

    return {
        name: "BLFX Custom Auto-Rec",
        flags: {
            "boss-loot-assets-premium": {
                customAutoRecognition: true
            },
            "boss-loot-assets-free": {
                customAutoRecognition: true
            },
            "blfx": {
                customAutoRecognition: true
            }
        },
        customAutoRecognition: mergedTree
    };
}

/**
 * Boss Loot FX (BLFX) Module Adapter.
 * Encapsulates Boss Loot FX and Boss Loot Assets custom auto-recognition payload generation,
 * internal registry storage, and hook submission.
 */
export class BlfxModuleAdapter extends BaseModuleAdapter {
    registry: any;

    constructor(registry: any = null) {
        super("blfx");
        this.registry = registry ?? EMP_BLFX_Registry;
    }

    /**
     * Standardize trigger mode for BLFX.
     * @param {string} trigger AA-style trigger name
     * @param {string} [customTrigger] Optional explicit override
     * @returns {string}
     */
    standardizeTrigger(trigger: any, customTrigger?: any): string {
        return standardizeBlfxTrigger(trigger, customTrigger);
    }

    /**
     * Builds macro command string for BLFX.
     */
    buildMacroCommand(animation: any, trigger: any, config: any): string {
        return buildBlfxMacroCommand(animation, trigger, config);
    }

    /**
     * Builds resources payload matching BLFX format.
     */
    buildPayload(): any {
        return buildBlfxPayload(this.registry);
    }

    /**
     * Merges internal registry into existing BLFX settings data.
     */
    mergeCustomAutoRec(existingData: any): any {
        return mergeBlfxCustomAutoRec(existingData, this.registry);
    }

    /**
     * Resolves an explicit macroType strictly understood by BLFX.
     * @param {string} triggerMode BLFX trigger mode
     * @param {string} trigger Original trigger identifier
     * @param {string} [key=""] Item/effect key
     * @param {object} [options={}] Additional configuration overrides
     * @returns {string} One of the VALID_BLFX_MACRO_TYPES
     */
    resolveMacroType(triggerMode: any, trigger: any, key: any = "", options: any = {}): string {
        return resolveBlfxMacroType(triggerMode, trigger, key, options);
    }

    /**
     * Register an animation entry into the internal BLFX registry.
     * @param {string} key Identifier key or localized name
     * @param {string} trigger Trigger category ('token', 'template', 'melee-target', etc.)
     * @param {string} animation Global animation handler path
     * @param {object} config Configuration object
     * @param {string} [version="0.0.0"] Entry version
     * @param {string} [fallback=key] Fallback label
     * @param {object} [options={}] Additional BLFX-specific overrides
     */
    register(key: any, trigger: any, animation: any, config: any, version: string = "0.0.0", fallback: any = key, options: any = {}): void {
        const systemId = options.systemId ?? game?.system?.id ?? 'dnd5e';
        const localizedLabel = options.resolvedLabel ?? (
            (typeof key === 'string' && (key.includes(":") || key.includes(" ")))
                ? key
                : localize(`EMP.effects.${key}`, fallback)
        );
        const itemName = options.itemName ?? localizedLabel ?? String(key ?? 'default');
        const slugName = typeof itemName === 'string' ? itemName : String(itemName);
        const rawItemSlug = options.itemSlug ?? foundryPlatform.slugify(slugName);
        const itemSlug = rawItemSlug ? rawItemSlug : 'default-item';
        const activityName = options.activityName ?? "Default";
        const slugAct = typeof activityName === 'string' ? activityName : String(activityName);
        const rawActivitySlug = options.activitySlug ?? (activityName ? foundryPlatform.slugify(slugAct) : "default");
        const activitySlug = rawActivitySlug ? rawActivitySlug : 'default';
        const triggerMode = this.standardizeTrigger(trigger, options.blfxTrigger);
        const triggerName = options.triggerName ?? BLFX_TRIGGER_NAMES[triggerMode] ?? triggerMode;
        const command = options.command ?? this.buildMacroCommand(animation, trigger, config);
        const macroType = this.resolveMacroType(triggerMode, trigger, key, options);
        const animDataOverrides = options.animationData ?? {};
        const activityType = options.activityType ?? animDataOverrides.activityType ?? (
            activityName.toLowerCase() === 'cast' || options.itemType === 'spell'
                ? 'cast'
                : 'utility'
        );
        const primaryAnimation = options.primaryAnimation ?? animDataOverrides.primaryAnimation ?? {};
        const secondaryAnimation = options.secondaryAnimation ?? animDataOverrides.secondaryAnimation ?? {};
        const thirdAnimation = options.thirdAnimation ?? animDataOverrides.thirdAnimation ?? {};

        const entry = {
            animationName: localizedLabel,
            itemName: itemName,
            activityName: activityName,
            triggerName: triggerName,
            note: `Eskie Macro Pack (${version})`,
            animationData: {
                ...animDataOverrides,
                eventType: animDataOverrides.eventType ?? triggerName,
                macroType: animDataOverrides.macroType ?? macroType,
                primaryAnimation,
                secondaryAnimation,
                thirdAnimation,
                command: animDataOverrides.command ?? command,
                autoRec: animDataOverrides.autoRec ?? {
                    enabled: true
                },
                activityName: animDataOverrides.activityName ?? activityName,
                activityType,
                version: animDataOverrides.version ?? 2
            }
        };

        if (!this.registry[systemId]) {
            this.registry[systemId] = {};
        }
        if (!this.registry[systemId][itemSlug]) {
            this.registry[systemId][itemSlug] = {};
        }
        if (!this.registry[systemId][itemSlug][activitySlug]) {
            this.registry[systemId][itemSlug][activitySlug] = {};
        }

        this.registry[systemId][itemSlug][activitySlug][triggerMode] = entry;
    }

    /**
     * Submits registered animations to Boss Loot FX via the blfx.register.CustomAutoRec Hook.
     * @param {boolean} [force=false] Force update regardless of version check
     * @param {object} [registryOverride] Optional pre-filtered BLFX registry to submit instead of `this.registry`
     * @returns {Promise<void>}
     */
    async submit(force: boolean = false, registryOverride?: any): Promise<void> {
        if (!game?.user?.isGM) return;

        const rawVersion = game?.modules?.get(MODULE_ID)?.version ?? "1.0.0";
        const isDevelopment = rawVersion === "#{VERSION}#";
        const effectiveVersion = isDevelopment ? this._getDevelopmentVersion() : rawVersion;

        let lastUpdate = "0.0.0";
        try {
            lastUpdate = game?.settings?.get?.(MODULE_ID, "blfxAutorecVersion") ?? "0.0.0";
        } catch {
            lastUpdate = "0.0.0";
        }

        const shouldUpdate = force || isDevelopment || foundryPlatform.isNewerVersion(effectiveVersion, lastUpdate);
        if (!shouldUpdate) return;

        if (!this.isAutorecSupported()) {
            log.debug("Boss Loot FX Custom Auto-Rec skipped: requires Foundry v13+ and the Patreon BLFX module (boss-loot-assets-premium).");
            return;
        }

        log.debug(`Checking Boss Loot FX Custom Auto-Rec (version: ${effectiveVersion})...`);

        const targetRegistry = registryOverride ?? this.registry;
        const { missingEntries, updatedEntries, customEntries } = await generateBlfxAutorecUpdate(targetRegistry);
        const hasChanges = Boolean(missingEntries.length || updatedEntries.length || customEntries.length);

        if (hasChanges) {
            if (!this.isCustomAutoRecUpdatesEnabled()) {
                log.warn("Boss Loot FX Custom Auto-Rec updates are disabled in game settings (boss-loot-assets-premium.blfxCustomAutoRecUpdates).");
                await this.promptEnableBlfxUpdates();
            } else {
                new BlfxAutorecUpdateFormApplication(targetRegistry).render(true);
            }
        } else {
            log.info(localize("EMP.blfxUpdateMenu.nothing", "All Eskie Macro Pack animations are up to date!"));
        }

        if (!isDevelopment && game.settings) {
            await game.settings.set(MODULE_ID, "blfxAutorecVersion", rawVersion);
        }
    }

    /**
     * Counts how many Eskie Macro Pack presets are currently installed in Boss Loot FX.
     */
    countInstalled(): { total: number; bySystem: Record<string, number> } {
        return countEmpBlfxEntries();
    }

    /**
     * Removes all Eskie Macro Pack presets from Boss Loot FX while preserving user and third-party entries.
     */
    async uninstall(): Promise<{ removedCount: number; bySystem: Record<string, number> }> {
        return uninstallEmpFromBlfx();
    }

    /**
     * Checks whether Boss Loot FX Custom Auto-Recognition is available in the current environment.
     * @returns {boolean}
     */
    isAutorecSupported() {
        return isBlfxAutorecAvailable();
    }

    /**
     * Checks whether Boss Loot FX has enabled external custom auto-recognition updates in game settings.
     * @returns {boolean}
     */
    isCustomAutoRecUpdatesEnabled() {
        return isBlfxCustomAutoRecUpdatesEnabled();
    }

    /**
     * Prompts the user to enable custom auto-rec updates in Boss Loot FX settings.
     * @returns {Promise<void>}
     */
    promptEnableBlfxUpdates() {
        return promptEnableBlfxUpdates();
    }

    _getDevelopmentVersion() {
        const now = new Date();
        const yy = String(now.getFullYear()).slice(-2);
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        const hh = String(now.getHours()).padStart(2, '0');
        const min = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');
        return `${yy}.${mm}.${dd}.${hh}.${min}.${ss}`;
    }
}

export const blfxAdapter = new BlfxModuleAdapter();

// Direct API alias object for backward compatibility
export const blfx = {
    register: blfxAdapter.register.bind(blfxAdapter),
    buildBlfxPayload: () => blfxAdapter.buildPayload(),
    mergeBlfxCustomAutoRec: (existingData: any, empRegistry: any) => mergeBlfxCustomAutoRec(existingData, empRegistry ?? blfxAdapter.registry),
    submit: (force = false, registryOverride?: any) => blfxAdapter.submit(force, registryOverride),
    uninstall: () => blfxAdapter.uninstall(),
    countInstalled: () => blfxAdapter.countInstalled(),
    isAutorecAvailable: isBlfxAutorecAvailable,
    isCustomAutoRecUpdatesEnabled: isBlfxCustomAutoRecUpdatesEnabled,
    promptEnableUpdates: promptEnableBlfxUpdates,
    isFoundryV13Plus,
    registry: EMP_BLFX_Registry
};
