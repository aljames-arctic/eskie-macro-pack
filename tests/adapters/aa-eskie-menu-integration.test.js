import '../setup.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
    ESKIE_AA_MENU_UPDATES,
    ESKIE_FREE_MENU_UPDATES,
    ESKIE_PREMIUM_MENU_UPDATES,
} from '../../src/adapters/modules/autoanimations/eskieMenuUpdates.js';
import {
    MIN_AA_DATABASE_VERSION,
    toAaKey,
    registerEskieAssetsInAutoAnimations,
    handleLateEskieDatabaseRegistration,
    resetEskieAaIntegrationState,
} from '../../src/adapters/modules/autoanimations/eskieDatabaseIntegration.js';
import { AutoanimationsModuleAdapter } from '../../src/adapters/modules/autoanimations/autoanimations-module-adapter.js';

const FEET_REGEX = /\.[0-9]+ft\.*/g;

/**
 * Builds an in-memory Sequencer.Database mock mirroring Sequencer's real
 * entryExists / getPathsUnder / getEntry semantics (including rangeFind and multi-entry branches).
 */
function createSequencerDbMock(entries) {
    const entriesByPath = new Map();
    const allLeafPaths = [];

    for (const [path, def] of Object.entries(entries)) {
        if (def.rangeFind) {
            entriesByPath.set(path, {
                dbPath: path,
                rangeFind: true,
                file: def.file,
                template: def.template ?? [100, 0, 0],
                markers: def.markers,
            });
            for (const dist of Object.keys(def.file)) {
                allLeafPaths.push(`${path}.${dist}`);
            }
        } else {
            entriesByPath.set(path, {
                dbPath: path,
                rangeFind: false,
                file: def.file,
                template: def.template ?? [100, 0, 0],
                markers: def.markers,
            });
            allLeafPaths.push(path);
        }
    }

    return {
        entryExists(query) {
            return allLeafPaths.some((leaf) => leaf === query || leaf.startsWith(`${query}.`));
        },
        getPathsUnder(query) {
            const matching = allLeafPaths.filter((leaf) => leaf.startsWith(`${query}.`));
            return [
                ...new Set(
                    matching
                        .map((leaf) => leaf.split(FEET_REGEX)[0].slice(query.length + 1).split('.')[0])
                        .filter(Boolean)
                ),
            ];
        },
        getEntry(query) {
            if (entriesByPath.has(query)) return entriesByPath.get(query);
            const prefixed = [...entriesByPath.entries()]
                .filter(([key]) => key.startsWith(`${query}.`))
                .map(([, value]) => value);
            if (prefixed.length === 1) return prefixed[0];
            if (prefixed.length > 1) return prefixed;
            return false;
        },
    };
}

function createEmptyAaDb() {
    return {
        _templates: { ranged: [200, 200, 200] },
        melee: {},
        range: { _template: 'ranged' },
        return: { _template: 'ranged' },
        static: {},
        templatefx: {},
    };
}

function setupTestEnv({ modules = [], sequencerEntries = {}, existingAaTranslations = {}, isGM = true, hasRefresh = true, foundryGeneration = 14 } = {}) {
    const saved = {
        modules: game.modules,
        user: game.user,
        release: game.release,
        version: game.version,
        i18nHas: game.i18n.has,
        i18nTranslations: game.i18n.translations,
        warn: ui.notifications.warn,
        consoleWarn: console.warn,
        seqDb: Sequencer.Database,
        aaGlobal: globalThis.AutomatedAnimations,
    };

    const notifications = [];
    const consoleWarnings = [];
    let refreshCalls = 0;

    game.modules = new Map(modules.map((m) => [m.id, m]));
    game.user = { ...game.user, isGM };
    game.release = { ...game.release, generation: foundryGeneration };
    game.version = `${foundryGeneration}.0`;
    game.i18n.translations = {
        autoanimations: {
            menuTypes: { ...(existingAaTranslations.menuTypes ?? {}) },
            animations: { ...(existingAaTranslations.animations ?? {}) },
            variants: { ...(existingAaTranslations.variants ?? {}) },
            colors: { ...(existingAaTranslations.colors ?? {}) },
        },
    };
    game.i18n.has = (key) => {
        const parts = key.split('.');
        let cursor = game.i18n.translations;
        for (const part of parts) {
            if (!cursor || !(part in cursor)) return false;
            cursor = cursor[part];
        }
        return Boolean(cursor);
    };
    ui.notifications.warn = (msg) => notifications.push(msg);
    console.warn = (...args) => consoleWarnings.push(args.join(' '));
    Sequencer.Database = createSequencerDbMock(sequencerEntries);
    globalThis.AutomatedAnimations = hasRefresh
        ? { refreshDatabase: () => { refreshCalls++; } }
        : {};

    resetEskieAaIntegrationState();

    return {
        notifications,
        consoleWarnings,
        getRefreshCalls: () => refreshCalls,
        restore() {
            game.modules = saved.modules;
            game.user = saved.user;
            game.release = saved.release;
            game.version = saved.version;
            game.i18n.has = saved.i18nHas;
            game.i18n.translations = saved.i18nTranslations;
            ui.notifications.warn = saved.warn;
            console.warn = saved.consoleWarn;
            Sequencer.Database = saved.seqDb;
            globalThis.AutomatedAnimations = saved.aaGlobal;
            resetEskieAaIntegrationState();
        },
    };
}

test('ESKIE_AA_MENU_UPDATES tables enforce strict schema, tier namespaces, and AA template categories', () => {
    const validSections = new Set(['melee', 'range', 'return', 'static', 'templatefx']);
    const validTemplateTypes = new Set(['circle', 'cone', 'ray', 'square']);
    const semverPattern = /^\d+\.\d+\.\d+$/;

    assert.equal(ESKIE_AA_MENU_UPDATES.free, ESKIE_FREE_MENU_UPDATES);
    assert.equal(ESKIE_AA_MENU_UPDATES.premium, ESKIE_PREMIUM_MENU_UPDATES);

    for (const [tier, expectedPrefix] of [['free', 'eskie-free.'], ['premium', 'eskie.']]) {
        const table = ESKIE_AA_MENU_UPDATES[tier];
        const categories = Object.keys(table);
        assert.ok(categories.length > 0, `${tier} table should have categories`);

        for (const [category, titleMap] of Object.entries(table)) {
            const [section, menuType, extra] = category.split('.');
            assert.ok(validSections.has(section), `Invalid AA section in "${category}"`);
            assert.ok(menuType && !extra, `Category "${category}" must be "<section>.<menuType>"`);
            assert.notEqual(category, 'static.shieldfx', 'Must not target AA special-cased shieldfx menuType');
            if (section === 'templatefx') {
                assert.ok(validTemplateTypes.has(menuType), `Invalid templatefx menuType "${menuType}"`);
            }

            for (const [title, assetMap] of Object.entries(titleMap)) {
                assert.ok(title.trim().length > 0, `Empty title in ${tier}.${category}`);
                const seenVariantKeys = new Set();
                for (const [assetPath, spec] of Object.entries(assetMap)) {
                    assert.ok(
                        assetPath.startsWith(expectedPrefix),
                        `${tier} entry "${assetPath}" must start with "${expectedPrefix}"`
                    );
                    assert.ok(spec.variant && spec.variant.trim().length > 0, `Missing variant on "${assetPath}"`);
                    const variantKey = toAaKey(spec.variant);
                    assert.ok(
                        !seenVariantKeys.has(variantKey),
                        `Duplicate variant key "${variantKey}" (${spec.variant}) in ${tier}.${category}["${title}"]`
                    );
                    seenVariantKeys.add(variantKey);
                    assert.ok(
                        semverPattern.test(spec.minVersion),
                        `Invalid minVersion "${spec.minVersion}" on "${assetPath}"`
                    );
                }
            }
        }
    }

    // Every free category/title must exist in premium so dual-module installs cleanly supersede free without orphaned titles,
    // and each free asset's minVersion must match its corresponding premium asset's minVersion (except the two 01: aura paths
    // fixed in premium 1.1.0).
    const premiumMinVersionByPath = new Map();
    for (const titleMap of Object.values(ESKIE_PREMIUM_MENU_UPDATES)) {
        for (const assetMap of Object.values(titleMap)) {
            for (const [assetPath, spec] of Object.entries(assetMap)) {
                premiumMinVersionByPath.set(assetPath, spec.minVersion);
            }
        }
    }
    const colonTypoAuraPaths = new Set([
        'eskie-free.aura.fire.01:',
        'eskie-free.aura.water.01:',
    ]);

    for (const [category, titleMap] of Object.entries(ESKIE_FREE_MENU_UPDATES)) {
        for (const [title, assetMap] of Object.entries(titleMap)) {
            assert.ok(
                ESKIE_PREMIUM_MENU_UPDATES[category]?.[title],
                `Free entry ${category}["${title}"] is missing a corresponding premium title`
            );
            for (const [freePath, freeSpec] of Object.entries(assetMap)) {
                const premPath = freePath.replace(/^eskie-free\./, 'eskie.').replace(/\.01:$/, '.01');
                const premMinVersion = premiumMinVersionByPath.get(premPath);
                assert.ok(premMinVersion, `Free path "${freePath}" has no corresponding premium path "${premPath}"`);
                if (colonTypoAuraPaths.has(freePath)) {
                    assert.equal(freeSpec.minVersion, '1.0.0');
                    assert.equal(premMinVersion, '1.1.0');
                } else {
                    assert.equal(
                        freeSpec.minVersion,
                        premMinVersion,
                        `Free "${freePath}" minVersion (${freeSpec.minVersion}) must match premium "${premPath}" (${premMinVersion})`
                    );
                }
            }
        }
    }
});

test('toAaKey produces clean Sequencer-safe keys without double eskie prefixes', () => {
    assert.equal(toAaKey('Eskie: Fire', 'eskie'), 'eskie_fire');
    assert.equal(toAaKey('Fire', 'eskie'), 'eskie_fire');
    assert.equal(toAaKey('One Shot (20ft)'), 'one_shot_20ft');
    assert.equal(toAaKey('01'), '01');
    assert.equal(toAaKey('Eskie: Air Ray', 'eskie'), 'eskie_air_ray');
});

test('skips silently when Automated Animations or Eskie Effects modules are inactive', () => {
    const envNoAa = setupTestEnv({
        modules: [{ id: 'eskie-effects-free', active: true, version: '1.13.0' }],
    });
    try {
        const res = registerEskieAssetsInAutoAnimations(createEmptyAaDb());
        assert.equal(res.registered, 0);
        assert.equal(res.refreshed, false);
        assert.equal(res.warning, undefined);
        assert.equal(envNoAa.notifications.length, 0);
    } finally {
        envNoAa.restore();
    }

    const envNoEskie = setupTestEnv({
        modules: [{ id: 'autoanimations', active: true, version: MIN_AA_DATABASE_VERSION }],
    });
    try {
        const res = registerEskieAssetsInAutoAnimations(createEmptyAaDb());
        assert.equal(res.registered, 0);
        assert.equal(res.refreshed, false);
        assert.equal(res.warning, undefined);
        assert.equal(envNoEskie.notifications.length, 0);
    } finally {
        envNoEskie.restore();
    }
});

test('gates registration behind AA >= 8.0.8 and logs a console-only warning on Foundry v14+ (silent on v13)', () => {
    const envOldVersionV14 = setupTestEnv({
        modules: [
            { id: 'autoanimations', active: true, version: '8.0.6' },
            { id: 'eskie-effects-free', active: true, version: '1.13.0' },
        ],
        isGM: true,
        hasRefresh: false,
        foundryGeneration: 14,
    });
    try {
        const aaDb = createEmptyAaDb();
        const res1 = registerEskieAssetsInAutoAnimations(aaDb);
        assert.equal(res1.registered, 0);
        assert.equal(res1.refreshed, false);
        assert.ok(res1.warning?.includes(MIN_AA_DATABASE_VERSION));
        assert.equal(envOldVersionV14.notifications.length, 0);
        assert.equal(envOldVersionV14.consoleWarnings.length, 1);
        assert.ok(envOldVersionV14.consoleWarnings[0].includes(MIN_AA_DATABASE_VERSION));
        assert.equal(envOldVersionV14.getRefreshCalls(), 0);

        // Second call in same session does not spam duplicate console warnings
        registerEskieAssetsInAutoAnimations(aaDb);
        assert.equal(envOldVersionV14.notifications.length, 0);
        assert.equal(envOldVersionV14.consoleWarnings.length, 1);
    } finally {
        envOldVersionV14.restore();
    }

    const envMissingApiV14 = setupTestEnv({
        modules: [
            { id: 'autoanimations', active: true, version: '8.0.8' },
            { id: 'eskie-effects-free', active: true, version: '1.13.0' },
        ],
        isGM: false,
        hasRefresh: false,
        foundryGeneration: 14,
    });
    try {
        const res = registerEskieAssetsInAutoAnimations(createEmptyAaDb());
        assert.equal(res.refreshed, false);
        assert.ok(res.warning?.includes(MIN_AA_DATABASE_VERSION));
        assert.equal(envMissingApiV14.notifications.length, 0);
        assert.equal(envMissingApiV14.consoleWarnings.length, 1);
    } finally {
        envMissingApiV14.restore();
    }

    const envOldVersionV13 = setupTestEnv({
        modules: [
            { id: 'autoanimations', active: true, version: '7.0.22' },
            { id: 'eskie-effects-free', active: true, version: '1.13.0' },
        ],
        isGM: true,
        hasRefresh: false,
        foundryGeneration: 13,
    });
    try {
        const res = registerEskieAssetsInAutoAnimations(createEmptyAaDb());
        assert.equal(res.registered, 0);
        assert.equal(res.refreshed, false);
        assert.equal(res.warning, undefined);
        assert.equal(envOldVersionV13.notifications.length, 0);
        assert.equal(envOldVersionV13.consoleWarnings.length, 0);
        assert.equal(envOldVersionV13.getRefreshCalls(), 0);
    } finally {
        envOldVersionV13.restore();
    }
});

test('free-only users load only the free table, respect minVersion, and skip premium entries', () => {
    const customTables = {
        free: {
            'static.fire': {
                'Eskie: Fire': {
                    'eskie-free.fire.01': { variant: '01', minVersion: '1.1.0' },
                },
            },
            'static.generic': {
                'Eskie: Air': {
                    'eskie-free.air.01': { variant: '01', minVersion: '1.13.0' },
                },
            },
        },
        premium: {
            'static.fire': {
                'Eskie: Fire Dragon': {
                    'eskie.fire.fire_dragon.01': { variant: '01', minVersion: '1.1.0' },
                },
            },
        },
    };

    const env = setupTestEnv({
        modules: [
            { id: 'autoanimations', active: true, version: '8.0.8' },
            { id: 'eskie-effects-free', active: true, version: '1.10.0' },
        ],
        sequencerEntries: {
            'eskie-free.fire.01.orange': { file: 'modules/eskie-effects-free/assets/Fire_01_Orange.webm' },
            'eskie-free.air.01.white': { file: 'modules/eskie-effects-free/assets/Air_01_White.webm' },
            'eskie.fire.fire_dragon.01.orange': { file: 'modules/eskie-effects/assets/FireDragon.webm' },
        },
    });

    try {
        const aaDb = createEmptyAaDb();
        const res = registerEskieAssetsInAutoAnimations(aaDb, customTables);

        assert.equal(res.registered, 1);
        assert.equal(res.skippedByVersion, 1);
        assert.equal(res.skippedMissing, 0);
        assert.equal(res.refreshed, true);
        assert.equal(env.getRefreshCalls(), 1);

        // Free v1.1.0 entry registered
        assert.deepEqual(aaDb.static.fire.eskie_fire['01'].orange, [
            'modules/eskie-effects-free/assets/Fire_01_Orange.webm',
        ]);
        // Free v1.13.0 entry skipped (installed free version is 1.10.0)
        assert.equal(aaDb.static.generic, undefined);
        // Premium table entry completely skipped
        assert.equal(aaDb.static.fire.eskie_fire_dragon, undefined);
    } finally {
        env.restore();
    }
});

test('when both modules are active, uses premium for <= premiumVersion without clashes and falls back to free for newer or missing entries', () => {
    const customTables = {
        free: {
            'static.fire': {
                'Eskie: Fire': {
                    'eskie-free.fire.01': { variant: '01', minVersion: '1.1.0' },
                },
            },
            'melee.generic': {
                'Eskie: Slice': {
                    'eskie-free.slice.01.white': { variant: 'Legacy Free Variant', minVersion: '1.1.0' },
                },
            },
            'static.generic': {
                'Eskie: Air': {
                    'eskie-free.air.01': { variant: '01', minVersion: '1.13.0' },
                },
            },
            'static.aura': {
                'Eskie: Fire Aura': {
                    'eskie-free.aura.fire.01:': { variant: '01', minVersion: '1.1.0' },
                },
            },
        },
        premium: {
            'static.fire': {
                'Eskie: Fire': {
                    'eskie.fire.01': { variant: '01', minVersion: '1.1.0' },
                },
                'Eskie: Fire Dragon': {
                    'eskie.fire.fire_dragon.01': { variant: '01', minVersion: '1.5.0' },
                },
                'Eskie: Future Flame': {
                    'eskie.fire.future.01': { variant: '01', minVersion: '2.0.0' },
                },
            },
            'melee.generic': {
                'Eskie: Slice': {
                    'eskie.slice.01.white': { variant: 'White', minVersion: '1.1.0' },
                },
            },
            'static.generic': {
                'Eskie: Air': {
                    'eskie.air.01': { variant: '01', minVersion: '1.13.0' },
                },
            },
            'static.aura': {
                'Eskie: Fire Aura': {
                    'eskie.aura.fire.01': { variant: '01', minVersion: '1.1.0' },
                },
            },
        },
    };

    const env = setupTestEnv({
        modules: [
            { id: 'autoanimations', active: true, version: '8.0.8' },
            { id: 'eskie-effects-free', active: true, version: '1.13.0' },
            { id: 'eskie-effects', active: true, version: '1.8.0' },
        ],
        sequencerEntries: {
            // Free has a stale color ("stale_free_color") and mismatched variant that must NOT leak into premium
            'eskie-free.fire.01.stale_free_color': { file: 'modules/eskie-effects-free/assets/Fire_Stale.webm' },
            'eskie-free.slice.01.white.blue': { file: 'modules/eskie-effects-free/assets/Slice_Free.webm' },
            // Free v1.13.0 asset newer than premium v1.8.0 -> should fall back to free
            'eskie-free.air.01.white': { file: 'modules/eskie-effects-free/assets/Air_Free.webm' },
            // Free fallback when premium path is absent from Sequencer DB
            'eskie-free.aura.fire.01:.orange': { file: 'modules/eskie-effects-free/assets/Aura_Fire_Free.webm' },
            // Premium assets
            'eskie.fire.01.orange': { file: 'modules/eskie-effects/assets/Fire_01_Orange.webm' },
            'eskie.fire.01.blue': { file: 'modules/eskie-effects/assets/Fire_01_Blue.webm' },
            'eskie.fire.fire_dragon.01.red': { file: 'modules/eskie-effects/assets/FireDragon_Red.webm' },
            'eskie.fire.future.01.gold': { file: 'modules/eskie-effects/assets/Future_Gold.webm' },
            'eskie.slice.01.white.colorless': { file: 'modules/eskie-effects/assets/Slice_Premium.webm' },
        },
    });

    try {
        const aaDb = createEmptyAaDb();
        const res = registerEskieAssetsInAutoAnimations(aaDb, customTables);

        // 3 premium (Fire, Fire Dragon, Slice) + 2 free fallbacks (Air v1.13.0 > 1.8.0, Fire Aura missing in premium)
        assert.equal(res.registered, 5);
        assert.equal(res.skippedByPremium, 2); // Free Fire and Free Slice skipped cleanly
        assert.equal(res.skippedByVersion, 2); // Premium Air v1.13.0 & Future Flame v2.0.0 skipped
        assert.equal(res.skippedMissing, 1); // Premium Fire Aura missing -> fell back to free
        assert.equal(res.refreshed, true);

        // Premium Fire used exclusively — stale free color does NOT leak in
        assert.deepEqual(Object.keys(aaDb.static.fire.eskie_fire['01']), ['orange', 'blue']);
        assert.deepEqual(aaDb.static.fire.eskie_fire['01'].orange, [
            'modules/eskie-effects/assets/Fire_01_Orange.webm',
        ]);

        // Premium Slice used exclusively — mismatched free variant does NOT create a duplicate
        assert.deepEqual(Object.keys(aaDb.melee.generic.eskie_slice), ['white']);
        assert.deepEqual(aaDb.melee.generic.eskie_slice.white.colorless, [
            'modules/eskie-effects/assets/Slice_Premium.webm',
        ]);

        // Newer free asset (1.13.0 > premium 1.8.0) falls back cleanly to free
        assert.deepEqual(aaDb.static.generic.eskie_air['01'].white, [
            'modules/eskie-effects-free/assets/Air_Free.webm',
        ]);

        // Missing-in-premium asset falls back cleanly to free
        assert.deepEqual(aaDb.static.aura.eskie_fire_aura['01'].orange, [
            'modules/eskie-effects-free/assets/Aura_Fire_Free.webm',
        ]);

        // Premium-only asset <= 1.8.0 registered; > 1.8.0 skipped
        assert.deepEqual(aaDb.static.fire.eskie_fire_dragon['01'].red, [
            'modules/eskie-effects/assets/FireDragon_Red.webm',
        ]);
        assert.equal(aaDb.static.fire.eskie_future_flame, undefined);
    } finally {
        env.restore();
    }
});

test('does not leak free entries <= premiumVersion while premium Sequencer namespace is still pending', () => {
    const customTables = {
        free: {
            'static.fire': {
                'Eskie: Fire': {
                    'eskie-free.fire.01': { variant: '01', minVersion: '1.1.0' },
                },
            },
            'static.generic': {
                'Eskie: Air': {
                    'eskie-free.air.01': { variant: '01', minVersion: '1.13.0' },
                },
            },
        },
        premium: {
            'static.fire': {
                'Eskie: Fire': {
                    'eskie.fire.01': { variant: '01', minVersion: '1.1.0' },
                },
            },
        },
    };

    const env = setupTestEnv({
        modules: [
            { id: 'autoanimations', active: true, version: '8.0.8' },
            { id: 'eskie-effects-free', active: true, version: '1.13.0' },
            { id: 'eskie-effects', active: true, version: '1.12.0' },
        ],
        sequencerEntries: {
            // Only eskie-free registered so far; eskie (premium) is still pending
            'eskie-free.fire.01.stale_free_color': { file: 'modules/eskie-effects-free/assets/Fire_Free.webm' },
            'eskie-free.air.01.white': { file: 'modules/eskie-effects-free/assets/Air_Free.webm' },
        },
    });

    try {
        const aaDb = createEmptyAaDb();
        const first = registerEskieAssetsInAutoAnimations(aaDb, customTables);

        assert.deepEqual(first.pendingNamespaces, ['eskie']);
        // Only Air (1.13.0 > premium 1.12.0) registers from free; Fire (1.1.0 <= 1.12.0) waits for premium
        assert.equal(first.registered, 1);
        assert.equal(first.skippedByPremium, 1);
        assert.equal(aaDb.static.fire, undefined);
        assert.deepEqual(aaDb.static.generic.eskie_air['01'].white, [
            'modules/eskie-effects-free/assets/Air_Free.webm',
        ]);

        // Premium finishes registering in Sequencer -> populates Fire cleanly with zero stale free colors
        Sequencer.Database = createSequencerDbMock({
            'eskie-free.fire.01.stale_free_color': { file: 'modules/eskie-effects-free/assets/Fire_Free.webm' },
            'eskie-free.air.01.white': { file: 'modules/eskie-effects-free/assets/Air_Free.webm' },
            'eskie.fire.01.orange': { file: 'modules/eskie-effects/assets/Fire_Premium.webm' },
        });
        const late = handleLateEskieDatabaseRegistration('eskie', customTables);
        assert.ok(late);
        assert.deepEqual(Object.keys(aaDb.static.fire.eskie_fire['01']), ['orange']);
    } finally {
        env.restore();
    }
});

test('resolves wildcards, range templates/markers, templatefx flattening, colorless leaves, and localization', () => {
    const customTables = {
        free: {
            'melee.generic': {
                'Eskie: Slashing': {
                    'eskie-free.attack.melee.generic.01.slashing.medium.{{color}}.normal': { variant: 'Medium', minVersion: '1.1.0' },
                },
            },
            'range.spell': {
                'Eskie: Void': {
                    'eskie-free.void.ranged.02': { variant: '02', minVersion: '1.9.0' },
                },
            },
            'templatefx.ray': {
                'Eskie: Lightning Bolt': {
                    'eskie-free.lightning.lightning_bolt': { variant: '01', minVersion: '1.1.0' },
                },
            },
            'static.emote': {
                'Eskie: Angry': {
                    'eskie-free.emote.angry.01': { variant: '01', minVersion: '1.1.0', color: 'regular' },
                },
            },
            'static.aura': {
                'Eskie: Twilight Aura': {
                    'eskie-free.aura.twilight.01': { variant: '01', minVersion: '1.8.0' },
                },
            },
            'static.missing': {
                'Eskie: Missing': {
                    'eskie-free.does.not.exist': { variant: '01', minVersion: '1.1.0' },
                },
            },
        },
        premium: {},
    };

    const env = setupTestEnv({
        modules: [
            { id: 'autoanimations', active: true, version: '8.0.8' },
            { id: 'eskie-effects-free', active: true, version: '1.13.0' },
        ],
        existingAaTranslations: {
            menuTypes: { generic: 'Generic' },
            colors: { blue: 'Blue', regular: 'Regular' },
        },
        sequencerEntries: {
            'eskie-free.attack.melee.generic.01.slashing.medium.blue.normal.01': { file: 'modules/eskie-effects-free/assets/Slash_01.webm' },
            'eskie-free.attack.melee.generic.01.slashing.medium.blue.normal.02': { file: 'modules/eskie-effects-free/assets/Slash_02.webm' },
            'eskie-free.void.ranged.02.lightpurple': {
                rangeFind: true,
                template: [200, 100, 200],
                markers: { loop: { start: 500, end: 1500 } },
                file: {
                    '05ft': 'modules/eskie-effects-free/assets/Void_05ft.webm',
                    '15ft': 'modules/eskie-effects-free/assets/Void_15ft.webm',
                    '30ft': 'modules/eskie-effects-free/assets/Void_30ft.webm',
                },
            },
            'eskie-free.lightning.lightning_bolt.blue': {
                rangeFind: true,
                template: [200, 200, 200],
                file: {
                    '15ft': 'modules/eskie-effects-free/assets/Bolt_15ft.webm',
                    '30ft': 'modules/eskie-effects-free/assets/Bolt_30ft.webm',
                    '60ft': 'modules/eskie-effects-free/assets/Bolt_60ft.webm',
                },
            },
            'eskie-free.emote.angry.01': { file: 'modules/eskie-effects-free/assets/Emote_Angry.webm' },
            'eskie-free.aura.twilight.01.blue': {
                file: 'modules/eskie-effects-free/assets/Twilight.webm',
                markers: { loop: { start: 1000, end: 3000 } },
            },
            'eskie-free.aura.twilight.01.blackgreen': {
                file: 'modules/eskie-effects-free/assets/Twilight_BG.webm',
            },
        },
    });

    try {
        const aaDb = createEmptyAaDb();
        const res = registerEskieAssetsInAutoAnimations(aaDb, customTables);

        assert.equal(res.registered, 5);
        assert.equal(res.skippedMissing, 1);
        assert.equal(res.refreshed, true);

        // Multi-variation wildcard collected into a single array
        assert.deepEqual(aaDb.melee.generic.eskie_slashing.medium.blue, [
            'modules/eskie-effects-free/assets/Slash_01.webm',
            'modules/eskie-effects-free/assets/Slash_02.webm',
        ]);

        // Range entry preserves distances, custom _template, and _markers
        assert.deepEqual(aaDb._templates.eskie_tpl_200_100_200, [200, 100, 200]);
        assert.deepEqual(aaDb.range.spell.eskie_void['02'].lightpurple['15ft'], [
            'modules/eskie-effects-free/assets/Void_15ft.webm',
        ]);
        assert.equal(aaDb.range.spell.eskie_void['02'].lightpurple._template, 'eskie_tpl_200_100_200');
        assert.deepEqual(aaDb.range.spell.eskie_void['02'].lightpurple._markers, { loop: { start: 500, end: 1500 } });

        // TemplateFX ray flattened to representative 30ft file array without range _template
        assert.deepEqual(aaDb.templatefx.ray.eskie_lightning_bolt['01'].blue, [
            'modules/eskie-effects-free/assets/Bolt_30ft.webm',
        ]);
        assert.equal(aaDb.templatefx.ray.eskie_lightning_bolt['01']._template, undefined);

        // Colorless leaf uses explicit color ('regular')
        assert.deepEqual(aaDb.static.emote.eskie_angry['01'].regular, [
            'modules/eskie-effects-free/assets/Emote_Angry.webm',
        ]);

        // Color keys ALWAYS precede _markers on static variant nodes
        const auraKeys = Object.keys(aaDb.static.aura.eskie_twilight_aura['01']);
        assert.deepEqual(auraKeys, ['blue', 'blackgreen', '_markers']);
        assert.equal(aaDb.static.aura.eskie_twilight_aura['01'][auraKeys[0]][0], 'modules/eskie-effects-free/assets/Twilight.webm');

        // Missing entry did not create an empty menuType or animation node
        assert.equal(aaDb.static.missing, undefined);

        // Localization preserves existing AA strings and populates missing Eskie labels
        const aaI18n = game.i18n.translations.autoanimations;
        assert.equal(aaI18n.menuTypes.generic, 'Generic');
        assert.equal(aaI18n.menuTypes.emote, 'Emote');
        assert.equal(aaI18n.menuTypes.aura, 'Aura');
        assert.equal(aaI18n.animations.eskie_slashing, 'Eskie: Slashing');
        assert.equal(aaI18n.variants.medium, 'Medium');
        assert.equal(aaI18n.colors.blue, 'Blue');
        assert.equal(aaI18n.colors.lightpurple, 'Light Purple');
        assert.equal(aaI18n.colors.blackgreen, 'Black Green');
    } finally {
        env.restore();
    }
});

test('defers registration when aa.ready fires before eskie-free registers in Sequencer and completes on late hook', () => {
    const customTables = {
        free: {
            'static.fire': {
                'Eskie: Fire': {
                    'eskie-free.fire.01': { variant: '01', minVersion: '1.1.0' },
                },
            },
        },
        premium: {},
    };

    const env = setupTestEnv({
        modules: [
            { id: 'autoanimations', active: true, version: '8.0.8' },
            { id: 'eskie-effects-free', active: true, version: '1.13.0' },
        ],
        sequencerEntries: {}, // eskie-free not registered in Sequencer yet!
    });

    try {
        const aaAdapter = new AutoanimationsModuleAdapter();
        const aaDb = createEmptyAaDb();

        // 1. aa.ready fires before Sequencer receives eskie-free
        const initial = aaAdapter.registerEskieAssets(aaDb, customTables);
        assert.equal(initial.registered, 0);
        assert.equal(initial.refreshed, false);
        assert.deepEqual(initial.pendingNamespaces, ['eskie-free']);
        assert.equal(env.getRefreshCalls(), 0);

        // 2. Unrelated module registration is ignored
        assert.equal(aaAdapter.handleLateEskieDatabase('jb2a', customTables), null);

        // 3. eskie-free finishes registering with Sequencer -> late handler completes AA registration
        Sequencer.Database = createSequencerDbMock({
            'eskie-free.fire.01.orange': { file: 'modules/eskie-effects-free/assets/Fire_01_Orange.webm' },
        });
        const late = aaAdapter.handleLateEskieDatabase('eskie-free', customTables);
        assert.ok(late);
        assert.equal(late.registered, 1);
        assert.equal(late.refreshed, true);
        assert.equal(env.getRefreshCalls(), 1);
        assert.deepEqual(aaDb.static.fire.eskie_fire['01'].orange, [
            'modules/eskie-effects-free/assets/Fire_01_Orange.webm',
        ]);
    } finally {
        env.restore();
    }
});
