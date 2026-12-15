import '../setup.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import '../../src/animation/index.js';
import { MODULE_ID } from '../../src/lib/constants.js';
import {
    AUTOREC_SYSTEM_CATEGORIES,
    DEFAULT_AUTOREC_SYSTEMS,
    getActiveSystemCategory,
    normalizeAutorecSystems,
    resolveAlignedBaseName,
    resolveAnimationSystemMetadata,
} from '../../src/adapters/modules/autorec/system-catalog.js';
import { AutorecManager, autorecManager } from '../../src/adapters/modules/autorec/autorec-module-adapter.js';
import {
    AutoanimationsModuleAdapter,
    AA_ACTION_MENUS,
    normalizeAutorecLabel,
} from '../../src/adapters/modules/autoanimations/autoanimations-module-adapter.js';
import { BlfxModuleAdapter } from '../../src/adapters/modules/blfx/blfx-module-adapter.js';
import {
    countEmpAutoanimationsEntries,
    generateAutorecUpdate,
    uninstallEmpFromAutoAnimations,
} from '../../src/ui/autoanimations/updateMenu.js';
import {
    countEmpBlfxEntries,
    uninstallEmpFromBlfx,
} from '../../src/ui/blfx/updateMenu.js';
import { ConfigureAutorecApp } from '../../src/ui/autorec/manageAutorecMenu.js';

function createEmptyAaMenu() {
    return {
        melee: [],
        range: [],
        ontoken: [],
        templatefx: [],
        preset: [],
        aura: [],
        aefx: [],
    };
}

function collectAaLabels(menu) {
    const labels = [];
    for (const key of ['melee', 'range', 'ontoken', 'templatefx', 'preset', 'aura', 'aefx']) {
        for (const entry of menu[key] ?? []) {
            labels.push({ menu: key, label: entry.label, args: entry.macro?.args ?? '' });
        }
    }
    return labels;
}

test('every registered EMP animation declares valid system metadata directly on autorec.register', () => {
    const validCategories = new Set(AUTOREC_SYSTEM_CATEGORIES);
    const registrations = autorecManager.getRegistrations();
    assert.ok(registrations.length > 100, `Expected >100 registered EMP presets, found ${registrations.length}`);

    for (const rec of registrations) {
        const declared = rec.options?.systems;
        assert.ok(
            Array.isArray(declared) && declared.length > 0,
            `Registration for "${rec.animation}" (key: "${rec.key}") must declare a non-empty options.systems array`
        );
        const meta = resolveAnimationSystemMetadata(rec.options);
        assert.ok(validCategories.has(meta.native), `Invalid native system "${meta.native}" on "${rec.animation}"`);
        assert.ok(meta.systems.includes(meta.native), `"${rec.animation}" systems must include its native system "${meta.native}"`);
        for (const sys of meta.systems) {
            assert.ok(validCategories.has(sys), `Invalid system "${sys}" on "${rec.animation}"`);
        }
        if (meta.names) {
            for (const [sys, label] of Object.entries(meta.names)) {
                assert.ok(meta.systems.includes(sys), `systemNames["${sys}"] on "${rec.animation}" must be listed in systems`);
                assert.ok(typeof label === 'string' && label.trim().length > 0, `Empty systemNames["${sys}"] on "${rec.animation}"`);
            }
        }
    }

    const counts = autorecManager.getSystemCategoryCounts();
    for (const cat of AUTOREC_SYSTEM_CATEGORIES) {
        assert.ok(counts[cat] > 0, `Category "${cat}" should contain at least one registered preset`);
    }
});

test('system helpers normalize defaults to all-false and map Foundry system IDs accurately', () => {
    assert.deepEqual(DEFAULT_AUTOREC_SYSTEMS, {
        dnd5e: false,
        pf2e: false,
        cyberpunk: false,
        daggerheart: false,
        misc: false,
    });
    assert.deepEqual(normalizeAutorecSystems(null), DEFAULT_AUTOREC_SYSTEMS);
    assert.deepEqual(normalizeAutorecSystems({ pf2e: true, misc: 1 }), {
        dnd5e: false,
        pf2e: true,
        cyberpunk: false,
        daggerheart: false,
        misc: true,
    });

    assert.equal(getActiveSystemCategory('dnd5e'), 'dnd5e');
    assert.equal(getActiveSystemCategory('pf2e'), 'pf2e');
    assert.equal(getActiveSystemCategory('pf1'), 'pf2e');
    assert.equal(getActiveSystemCategory('cyberpunk-red-core'), 'cyberpunk');
    assert.equal(getActiveSystemCategory('daggerheart'), 'daggerheart');
    assert.equal(getActiveSystemCategory('swade'), null);
    assert.equal(getActiveSystemCategory(null), null);
});

test('AutorecManager.submit skips world-load prompts when no game systems are selected and submits filtered presets once selected', async () => {
    const savedSettingsGet = game.settings.get;
    const savedModules = game.modules;
    const savedUser = game.user;

    let aaSubmittedMenu = null;
    let blfxSubmittedRegistry = null;

    const customAA = new AutoanimationsModuleAdapter(createEmptyAaMenu());
    customAA.submit = async (menuOverride) => {
        aaSubmittedMenu = menuOverride;
    };
    const customBLFX = new BlfxModuleAdapter({});
    customBLFX.submit = async (_force, registryOverride) => {
        blfxSubmittedRegistry = registryOverride;
    };

    const manager = new AutorecManager(customAA, customBLFX);
    manager.register('fireball', 'template', 'eskie.effect.fireball', {}, '1.0.0', 'Fireball', { systems: ['dnd5e', 'pf2e', 'daggerheart'] });
    manager.register('sandevistan', 'effect', 'eskie.effect.sandevistan', {}, '1.0.0', 'Sandevistan', { systems: ['cyberpunk'] });
    manager.register('interstellarVoid', 'effect', 'eskie.effect.interstellarVoid', {}, '1.0.0', 'Interstellar Void', { systems: ['pf2e'] });

    try {
        game.user = { ...game.user, isGM: true };
        game.modules = new Map([
            ['autoanimations', { id: 'autoanimations', active: true }],
        ]);

        // 1. Default unconfigured (all false) -> does NOT trigger AA or BLFX sync on world load
        game.settings.get = (mod, key) => {
            if (mod === MODULE_ID && key === 'autorecTarget') return 'autoanimations';
            if (mod === MODULE_ID && key === 'autorecSystems') return { ...DEFAULT_AUTOREC_SYSTEMS };
            return {};
        };
        await manager.submit();
        assert.equal(aaSubmittedMenu, null, 'World load should skip AA sync when no systems are selected');
        assert.equal(blfxSubmittedRegistry, null);

        // 2. Only Cyberpunk Red selected -> submits only Sandevistan
        game.settings.get = (mod, key) => {
            if (mod === MODULE_ID && key === 'autorecTarget') return 'autoanimations';
            if (mod === MODULE_ID && key === 'autorecSystems') return { cyberpunk: true };
            return {};
        };
        await manager.submit({ activeSystemId: 'cyberpunk-red-core' });
        assert.ok(aaSubmittedMenu, 'AA submit should run when a system is selected');
        const entries = collectAaLabels(aaSubmittedMenu);
        assert.deepEqual(entries.map((e) => e.label), ['Sandevistan']);

        // 3. BLFX target with PF2e selected -> submits only Fireball + Interstellar Void
        game.release = { generation: 14 };
        game.modules = new Map([
            ['boss-loot-assets-premium', { id: 'boss-loot-assets-premium', active: true }],
        ]);
        game.settings.get = (mod, key) => {
            if (mod === MODULE_ID && key === 'autorecTarget') return 'blfx';
            if (mod === MODULE_ID && key === 'autorecSystems') return { pf2e: true };
            return {};
        };
        await manager.submit({ activeSystemId: 'pf2e' });
        assert.ok(blfxSubmittedRegistry?.pf2e, 'BLFX submit should receive filtered registry for active system');
        assert.deepEqual(Object.keys(blfxSubmittedRegistry.pf2e).sort(), ['fireball', 'interstellar-void']);
    } finally {
        game.settings.get = savedSettingsGet;
        game.modules = savedModules;
        game.user = savedUser;
    }
});

test('cross-system animations emit strictly one AA entry aligned to active game system or native path', () => {
    const allSelected = {
        dnd5e: true,
        pf2e: true,
        cyberpunk: true,
        daggerheart: true,
        misc: true,
    };

    // 1. Pathfinder 2e world with ALL systems checked -> PF2e names win for shared effects; native for non-PF2e effects
    const pf2eMenu = autorecManager.buildFilteredAutoanimationsMenu({
        selectedSystems: allSelected,
        activeSystemId: 'pf2e',
    });
    const pf2eEntries = collectAaLabels(pf2eMenu);
    const pf2eByAnim = (path, menu) => pf2eEntries.filter((e) => e.menu === menu && e.args.includes(path));

    assert.deepEqual(pf2eByAnim('eskie.effect.burningHands', 'templatefx').map((e) => e.label), ['Breathe Fire']);
    assert.deepEqual(pf2eByAnim('eskie.effect.magicMissile', 'range').map((e) => e.label), ['Force Barrage']);
    assert.deepEqual(pf2eByAnim('eskie.effect.dimensionDoor', 'templatefx').map((e) => e.label), ['Translocate']);
    assert.deepEqual(pf2eByAnim('eskie.effect.tashasHideousLaughter', 'range').map((e) => e.label), ['Laughing Fit']);
    assert.deepEqual(pf2eByAnim('eskie.effect.tashasHideousLaughter.effect', 'aefx').map((e) => e.label), ['Laughing Fit']);
    assert.deepEqual(pf2eByAnim('eskie.effect.hide', 'aefx').map((e) => e.label), ['Hidden']);
    assert.deepEqual(pf2eByAnim('eskie.effect.enlargeReduce.enlarge', 'aefx').map((e) => e.label), ['Enlarge']);
    assert.deepEqual(pf2eByAnim('eskie.effect.enlargeReduce.reduce', 'aefx').map((e) => e.label), ['Shrink']);
    assert.deepEqual(pf2eByAnim('eskie.effect.wallOfFire', 'templatefx').map((e) => e.label), ['Wall of Fire']);
    assert.deepEqual(pf2eByAnim('eskie.effect.interstellarVoid', 'aefx').map((e) => e.label), ['Interstellar Void']);
    assert.deepEqual(pf2eByAnim('eskie.effect.sandevistan', 'aefx').map((e) => e.label), ['Sandevistan']);

    // 2. Daggerheart world with ALL systems checked -> Daggerheart names for DH effects, native for non-DH effects
    const dhMenu = autorecManager.buildFilteredAutoanimationsMenu({
        selectedSystems: allSelected,
        activeSystemId: 'daggerheart',
    });
    const dhEntries = collectAaLabels(dhMenu);
    const dhByAnim = (path, menu) => dhEntries.filter((e) => e.menu === menu && e.args.includes(path));

    assert.deepEqual(dhByAnim('eskie.effect.wallOfFire', 'templatefx').map((e) => e.label), ['Wall of Flame']);
    assert.deepEqual(dhByAnim('eskie.effect.banishment', 'aefx').map((e) => e.label), ['Banish']);
    assert.deepEqual(dhByAnim('eskie.effect.hide', 'aefx').map((e) => e.label), ['Cloaked']);
    assert.deepEqual(dhByAnim('eskie.effect.rage', 'aefx').map((e) => e.label), ['Unstoppable']);
    assert.deepEqual(dhByAnim('eskie.effect.sneakAttack.melee', 'melee').map((e) => e.label), ['(Melee) Sneak Attack']);
    assert.deepEqual(dhByAnim('eskie.effect.sneakAttack.ranged', 'range').map((e) => e.label), ['(Ranged) Sneak Attack']);
    // Burning Hands is not in Daggerheart -> aligns to native representative ('Burning Hands'), NOT 'Breathe Fire'
    assert.deepEqual(dhByAnim('eskie.effect.burningHands', 'templatefx').map((e) => e.label), ['Burning Hands']);

    // 3. Only Pathfinder selected in a D&D 5e world -> excludes 5e-only effects, includes PF2e-native + shared (aligned to active 5e)
    const pf2eOnlyIn5e = autorecManager.buildFilteredAutoanimationsMenu({
        selectedSystems: { pf2e: true },
        activeSystemId: 'dnd5e',
    });
    const pf2eOnlyLabels = new Set(collectAaLabels(pf2eOnlyIn5e).map((e) => e.label));
    assert.ok(pf2eOnlyLabels.has('Interstellar Void'));
    assert.ok(pf2eOnlyLabels.has('Ricochet Shot'));
    assert.ok(pf2eOnlyLabels.has('Burning Hands'), 'Shared spell aligns to active dnd5e system name');
    assert.equal(pf2eOnlyLabels.has('Breathe Fire'), false);
    assert.equal(pf2eOnlyLabels.has('Arms of Hadar'), false, 'D&D 5e-only spell must be excluded');
    assert.equal(pf2eOnlyLabels.has('Sandevistan'), false, 'Cyberpunk-only effect must be excluded');

    // 4. Only Cyberpunk Red selected -> includes only Cyberpunk Red entries
    const cprMenu = autorecManager.buildFilteredAutoanimationsMenu({
        selectedSystems: { cyberpunk: true },
        activeSystemId: 'cyberpunk-red-core',
    });
    const cprLabels = collectAaLabels(cprMenu).map((e) => e.label).sort();
    assert.deepEqual(cprLabels, ['Sandevistan', 'Summon Futuristic']);

    // 5. All December D&D 5e additions are included under dnd5e and excluded when only non-5e systems are selected
    const dnd5eOnlyMenu = autorecManager.buildFilteredAutoanimationsMenu({
        selectedSystems: { dnd5e: true },
        activeSystemId: 'dnd5e',
    });
    const dnd5eLabels = new Set(collectAaLabels(dnd5eOnlyMenu).map((e) => e.label));
    const december5eLabels = [
        'Arms of Hadar',
        'Hexed',
        'Hex (Damage)',
        'Eldritch Blast',
        'Hellish Rebuke',
        'Gravity Fissure',
        'Gravity Sinkhole',
        'Ravenous Void',
        'Concentrating: Ravenous Void',
        'Fey Step',
        'Fey Step (Autumn)',
        'Fey Step (Spring)',
        'Fey Step (Summer)',
        'Fey Step (Winter)',
        'Tokens of the Departed (Summon)',
    ];
    for (const label of december5eLabels) {
        assert.ok(dnd5eLabels.has(label), `Expected "${label}" in dnd5e filtered AA menu`);
        assert.equal(pf2eOnlyLabels.has(label), false, `Expected D&D 5e-only "${label}" to be excluded from pf2e-only menu`);
    }

    // 6. Global AA uniqueness invariant holds across EVERY active system alignment
    for (const activeSystemId of ['dnd5e', 'pf2e', 'cyberpunk-red-core', 'daggerheart', 'swade']) {
        const menu = autorecManager.buildFilteredAutoanimationsMenu({
            selectedSystems: allSelected,
            activeSystemId,
        });
        const seenAction = new Map();
        for (const menuKey of AA_ACTION_MENUS) {
            for (const entry of (menu[menuKey] ?? [])) {
                const norm = normalizeAutorecLabel(entry.label);
                assert.equal(
                    seenAction.has(norm),
                    false,
                    `Duplicate AA action-menu label "${entry.label}" in "${menuKey}" under "${activeSystemId}" (collides with "${seenAction.get(norm)}")`
                );
                seenAction.set(norm, `${menuKey}:${entry.label}`);
            }
        }
        const seenAefx = new Set();
        for (const entry of (menu.aefx ?? [])) {
            const norm = normalizeAutorecLabel(entry.label);
            assert.equal(
                seenAefx.has(norm),
                false,
                `Duplicate AA aefx label "${entry.label}" under "${activeSystemId}"`
            );
            seenAefx.add(norm);
        }
    }
});

test('decorators preserve prefixes across system renames and cross-system duplicates collapse to one entry', () => {
    const customAA = new AutoanimationsModuleAdapter(createEmptyAaMenu());
    const customBLFX = new BlfxModuleAdapter({});
    const manager = new AutorecManager(customAA, customBLFX);

    manager.register(
        manager.CONCENTRATING('testSpell', 'Test Spell'),
        'effect',
        'eskie.effect.customDecorated',
        {},
        '1.0.0',
        'Test Spell',
        { nativeSystem: 'dnd5e', systems: ['dnd5e', 'pf2e'], systemNames: { pf2e: 'PF2e Renamed Spell' } }
    );
    manager.register(
        manager.MELEE('testStrike', 'Test Strike'),
        'melee-target',
        'eskie.effect.customStrike',
        {},
        '1.0.0',
        'Test Strike',
        { nativeSystem: 'dnd5e', systems: ['dnd5e', 'pf2e'], systemNames: { pf2e: 'PF2e Strike' } }
    );

    // Two separate cross-system registrations pointing to the same (animation, trigger)
    manager.register('nativeBlast', 'template', 'eskie.effect.sharedBlast', {}, '1.0.0', 'Native Blast', {
        nativeSystem: 'dnd5e',
        systems: ['dnd5e'],
    });
    manager.register('pfBlast', 'template', 'eskie.effect.sharedBlast', {}, '1.0.0', 'PF Blast', {
        nativeSystem: 'pf2e',
        systems: ['pf2e'],
    });

    const pf2eMenu = manager.buildFilteredAutoanimationsMenu({
        selectedSystems: { dnd5e: true, pf2e: true },
        activeSystemId: 'pf2e',
    });
    assert.deepEqual(pf2eMenu.aefx.map((e) => e.label), ['Concentrating: PF2e Renamed Spell']);
    assert.deepEqual(pf2eMenu.melee.map((e) => e.label), ['(Melee) PF2e Strike']);
    assert.deepEqual(pf2eMenu.templatefx.map((e) => e.label), ['PF Blast']);

    const unmappedWorldMenu = manager.buildFilteredAutoanimationsMenu({
        selectedSystems: { dnd5e: true, pf2e: true },
        activeSystemId: 'swade',
    });
    assert.deepEqual(unmappedWorldMenu.aefx.map((e) => e.label), ['Concentrating: Test Spell']);
    assert.deepEqual(unmappedWorldMenu.templatefx.map((e) => e.label), ['Native Blast']);

    // Direct helper check
    const meta = resolveAnimationSystemMetadata({ systems: ['dnd5e', 'pf2e'], systemNames: { pf2e: 'Breathe Fire' } });
    assert.equal(resolveAlignedBaseName('Burning Hands', meta, 'pf2e'), 'Breathe Fire');
    assert.equal(resolveAlignedBaseName('Burning Hands', meta, 'dnd5e'), 'Burning Hands');
    assert.equal(resolveAlignedBaseName('Burning Hands', meta, null), 'Burning Hands');

    // Cross-action-menu label collision (case- & space-insensitive) must be deduplicated in buildFilteredAutoanimationsMenu
    const collisionAA = new AutoanimationsModuleAdapter(createEmptyAaMenu());
    const collisionBLFX = new BlfxModuleAdapter({});
    const collisionMgr = new AutorecManager(collisionAA, collisionBLFX);
    collisionMgr.register('dupRange', 'ranged-target', 'eskie.effect.dupOne', {}, '0.0.1', 'Shared Strike', { systems: ['dnd5e'] });
    collisionMgr.register('dupToken', 'token', 'eskie.effect.dupTwo', {}, '0.0.2', 'sharedstrike', { systems: ['dnd5e'] });
    const dedupedMenu = collisionMgr.buildFilteredAutoanimationsMenu({
        selectedSystems: { dnd5e: true },
        activeSystemId: 'dnd5e',
    });
    assert.equal(dedupedMenu.range.length, 0);
    assert.equal(dedupedMenu.ontoken.length, 1);
    assert.equal(dedupedMenu.ontoken[0].metaData.version, '0.0.2');
});

test('filtered AA sync preserves existing EMP entries from other systems, and Uninstall removes only EMP entries', async () => {
    const savedSettingsGet = game.settings.get;
    const savedSettingsMap = game.settings.settings;
    const savedAA = globalThis.AutomatedAnimations;

    const aaStore = {
        'aaAutorec-melee': [
            { id: 'default-sword', label: 'Longsword', metaData: { default: true } },
            { id: 'emp-smite', label: 'Divine Smite', metaData: { name: 'Eskie Macro Pack', version: '0.0.1' } },
        ],
        'aaAutorec-range': [
            { id: 'user-bow', label: 'Custom Bow' },
        ],
        'aaAutorec-ontoken': [],
        'aaAutorec-templatefx': [
            { id: 'emp-fireball', label: 'Fireball', metaData: { name: 'Eskie Macro Pack', version: '0.0.1' } },
        ],
        'aaAutorec-preset': [],
        'aaAutorec-aura': [],
        'aaAutorec-aefx': [],
        aaAutorec: { version: 5 },
    };

    let overwrittenPayload = null;
    try {
        game.settings.settings = new Map(Object.keys(aaStore).map((k) => [`autoanimations.${k}`, {}]));
        game.settings.get = (mod, key) => {
            if (mod === 'autoanimations') return aaStore[key];
            return {};
        };
        globalThis.AutomatedAnimations = {
            AutorecManager: {
                overwriteMenus: async (jsonStr) => {
                    overwrittenPayload = JSON.parse(jsonStr);
                },
            },
        };

        // 1. Filtered sync with ONLY Cyberpunk (Sandevistan) must preserve existing EMP Fireball & Divine Smite
        const cprOnlyMenu = autorecManager.buildFilteredAutoanimationsMenu({
            selectedSystems: { cyberpunk: true },
            activeSystemId: 'cyberpunk-red-core',
        });
        const diff = await generateAutorecUpdate(cprOnlyMenu);
        assert.ok(diff.missingEntriesList.some((e) => e.label === 'Sandevistan'));
        assert.ok(diff.newSettings.templatefx.some((e) => e.label === 'Fireball'), 'Previously synced EMP entry should be preserved');
        assert.ok(diff.newSettings.melee.some((e) => e.label === 'Divine Smite'));
        assert.ok(diff.newSettings.melee.some((e) => e.label === 'Longsword'));

        // 2. Count installed EMP entries
        const counts = await countEmpAutoanimationsEntries();
        assert.equal(counts.total, 2);
        assert.equal(counts.byMenu.melee, 1);
        assert.equal(counts.byMenu.templatefx, 1);

        // 3. Uninstall removes ONLY EMP entries and keeps AA defaults + user custom entries
        const uninstalled = await uninstallEmpFromAutoAnimations();
        assert.equal(uninstalled.removedCount, 2);
        assert.ok(overwrittenPayload);
        assert.deepEqual(overwrittenPayload.melee.map((e) => e.label), ['Longsword']);
        assert.deepEqual(overwrittenPayload.range.map((e) => e.label), ['Custom Bow']);
        assert.deepEqual(overwrittenPayload.templatefx, []);
        assert.equal(overwrittenPayload.version, 5);
    } finally {
        game.settings.get = savedSettingsGet;
        game.settings.settings = savedSettingsMap;
        globalThis.AutomatedAnimations = savedAA;
    }
});

test('BLFX Uninstall removes only EMP entries while preserving custom user entries', async () => {
    const savedSettingsGet = game.settings.get;
    const savedSettingsSet = game.settings.set;
    const savedSettingsMap = game.settings.settings;
    const savedHooksCallAll = Hooks.callAll;

    const blfxData = {
        customAutoRecognition: {
            dnd5e: {
                fireball: {
                    default: {
                        createTemplate: { itemName: 'Fireball', note: 'Eskie Macro Pack (0.0.1)' },
                    },
                },
                'custom-slash': {
                    default: {
                        afterAttack: { itemName: 'Custom Slash', note: 'My Custom Macro' },
                    },
                },
            },
            pf2e: {
                'interstellar-void': {
                    default: {
                        afterActiveEffects: { itemName: 'Interstellar Void', note: 'Eskie Macro Pack (0.0.1)' },
                    },
                },
            },
        },
    };

    let savedPayload = null;
    let hookDispatched = false;
    try {
        game.settings.settings = new Map([['boss-loot-assets-premium.blfxCustomAutoRecognition', {}]]);
        game.settings.get = (mod, key) => {
            if (mod === 'boss-loot-assets-premium' && key === 'blfxCustomAutoRecognition') return blfxData;
            return {};
        };
        game.settings.set = async (mod, key, val) => {
            if (mod === 'boss-loot-assets-premium' && key === 'blfxCustomAutoRecognition') savedPayload = val;
            return val;
        };
        Hooks.callAll = (hookName, ...args) => {
            if (hookName === 'blfx.register.CustomAutoRec') hookDispatched = true;
            return savedHooksCallAll.call(Hooks, hookName, ...args);
        };

        const count = countEmpBlfxEntries();
        assert.equal(count.total, 2);
        assert.equal(count.bySystem.dnd5e, 1);
        assert.equal(count.bySystem.pf2e, 1);

        const res = await uninstallEmpFromBlfx();
        assert.equal(res.removedCount, 2);
        assert.equal(hookDispatched, true);
        assert.ok(savedPayload?.customAutoRecognition);
        assert.equal(savedPayload.customAutoRecognition.dnd5e.fireball, undefined);
        assert.ok(savedPayload.customAutoRecognition.dnd5e['custom-slash'].default.afterAttack);
        assert.equal(savedPayload.customAutoRecognition.pf2e, undefined, 'Empty system branch should be pruned');
    } finally {
        game.settings.get = savedSettingsGet;
        game.settings.set = savedSettingsSet;
        game.settings.settings = savedSettingsMap;
        Hooks.callAll = savedHooksCallAll;
    }
});

test('ConfigureAutorecApp renders system filters, persists selections, and guards sync when none selected', async () => {
    const savedSettingsGet = game.settings.get;
    const savedSettingsSet = game.settings.set;
    const savedSystem = game.system;
    const savedWarn = ui.notifications.warn;
    const savedInfo = ui.notifications.info;

    const stored = {
        autorecTarget: 'autoanimations',
        autorecSystems: { ...DEFAULT_AUTOREC_SYSTEMS },
    };
    const warnings = [];
    const infos = [];

    try {
        game.system = { id: 'pf2e', title: 'Pathfinder 2e' };
        game.modules.set('autoanimations', { id: 'autoanimations', active: true });
        game.settings.get = (mod, key) => (mod === MODULE_ID ? stored[key] : []);
        game.settings.set = async (mod, key, val) => {
            if (mod === MODULE_ID) stored[key] = val;
            return val;
        };
        ui.notifications.warn = (msg) => warnings.push(msg);
        ui.notifications.info = (msg) => infos.push(msg);

        const app = new ConfigureAutorecApp();
        const ctx = await app._prepareContext({});
        assert.equal(ctx.systemFilters.length, 5);
        assert.equal(ctx.hasSelectedSystems, false);
        const pf2eFilter = ctx.systemFilters.find((s) => s.id === 'pf2e');
        assert.equal(pf2eFilter.isActiveWorldSystem, true);
        assert.equal(pf2eFilter.enabled, false);
        assert.ok(pf2eFilter.count > 0);

        // Form submission persists selected systems
        await ConfigureAutorecApp._formHandler.call(
            app,
            { submitter: { name: 'submit' } },
            null,
            {
                object: {
                    autorecSystem_pf2e: true,
                    autorecSystem_misc: true,
                    autorecTarget: 'autoanimations',
                },
            }
        );
        assert.deepEqual(stored.autorecSystems, {
            dnd5e: false,
            pf2e: true,
            cyberpunk: false,
            daggerheart: false,
            misc: true,
        });
        assert.equal(infos.length, 1);

        // Clicking Sync AA when no checkboxes are checked warns and does not open sync dialog
        let syncClickHandler = null;
        app.element = {
            querySelectorAll(sel) {
                if (sel.includes('autorecSystem_')) {
                    return AUTOREC_SYSTEM_CATEGORIES.map((id) => ({
                        name: `autorecSystem_${id}`,
                        checked: false,
                        addEventListener() {},
                    }));
                }
                return [];
            },
            querySelector(sel) {
                if (sel.includes('button[name="syncAa"]')) {
                    return {
                        addEventListener(ev, fn) {
                            if (ev === 'click') syncClickHandler = fn;
                        },
                    };
                }
                return null;
            },
        };
        app._onRender({}, {});
        assert.ok(syncClickHandler);
        await syncClickHandler({ preventDefault() {} });
        assert.equal(warnings.length, 1);
    } finally {
        game.settings.get = savedSettingsGet;
        game.settings.set = savedSettingsSet;
        game.system = savedSystem;
        ui.notifications.warn = savedWarn;
        ui.notifications.info = savedInfo;
    }
});
