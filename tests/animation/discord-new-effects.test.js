import '../setup.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

import { effect } from '../../src/animation/effects/index.js';
import { adapter } from '../../src/adapters/index.js';
import { setSocketlibInstance } from '../../src/adapters/modules/socketlib/instance.js';
import { socketlibAdapter } from '../../src/adapters/modules/socketlib/socketlib-module-adapter.js';
import { FoundryV13Adapter } from '../../src/adapters/foundry/foundry-v13-adapter.js';
import { FoundryV14Adapter } from '../../src/adapters/foundry/foundry-v14-adapter.js';
import { MODULE_ID } from '../../src/lib/constants.js';
import { KNOWN_STANDALONE_MACROS } from '../../src/lib/standalone-macros.js';
import { installRecordingSequence, makeToken } from '../helpers/motion-contract.js';
import { runStandaloneMacro } from '../helpers/standalone-runner.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

const TEST_DB_PATHS = [
    'jb2a.extras.tmfx.border.circle.outpulse.01.normal',
    'eskie.aura.twilight.03.black',
    'eskie.damage.cold.01.darkpurple',
    'eskie.aura.token.twilight.04.black',
    'eskie.casting.divine.02.side.one_shot.white',
    'eskie.environment.lighting.god_ray.01.purple',
    'eskie.environment.lighting.god_ray.02.blue',
    'eskie.casting.divine.01.side.one_shot.white',
    'eskie.twilight.ranged.01.black',
    'eskie.star.02.white',
];

function withAssetModules() {
    const origModules = game.modules;
    const origGetPathsUnder = Sequencer.Database.getPathsUnder;
    game.modules = new Map([
        ['jb2a_patreon', { id: 'jb2a_patreon', active: true }],
        ['eskie-effects', { id: 'eskie-effects', active: true }],
    ]);
    Sequencer.Database.getPathsUnder = (prefix) => {
        const parts = prefix.split('.');
        const nextSet = new Set();
        for (const full of TEST_DB_PATHS) {
            const fp = full.split('.');
            if (fp.length > parts.length && parts.every((seg, i) => fp[i] === seg)) {
                nextSet.add(fp[parts.length]);
            }
        }
        return Array.from(nextSet);
    };
    return () => {
        game.modules = origModules;
        Sequencer.Database.getPathsUnder = origGetPathsUnder;
    };
}

test('discord-new effects export standard contracts, autorec entries, and valid standalone macros', () => {
    const expected = [
        { key: 'interstellarVoid', menu: 'aefx', label: 'Interstellar Void', macro: 'interstellar-void.js' },
        { key: 'moonlightBridge', menu: 'templatefx', label: 'Moonlight Bridge', macro: 'moonlight-bridge.js' },
        { key: 'sprayOfStars', menu: 'templatefx', label: 'Spray of Stars', macro: 'spray-of-stars.js' },
    ];

    const standaloneDir = path.join(rootDir, 'src/standalone-macros');

    for (const item of expected) {
        const mod = effect[item.key];
        assert.ok(mod, `effect.${item.key} must exist`);
        assert.equal(typeof mod.create, 'function');
        assert.equal(typeof mod.play, 'function');
        assert.equal(typeof mod.stop, 'function');
        assert.ok(mod.default_config, `effect.${item.key}.default_config must exist`);
        assert.ok(mod.default_config.sound, `effect.${item.key}.default_config.sound must exist`);
        assert.equal(typeof mod.default_config.sound.enable, 'boolean');

        const menuEntries = adapter.autorec.aa.menu[item.menu] ?? [];
        const entry = menuEntries.find((e) => e.label === item.label);
        assert.ok(entry, `${item.label} must be registered in AA menu '${item.menu}'`);
        assert.equal(entry.metaData.version, '0.0.1');

        assert.ok(KNOWN_STANDALONE_MACROS.includes(item.macro), `${item.macro} must be in KNOWN_STANDALONE_MACROS`);
        const filePath = path.join(standaloneDir, item.macro);
        assert.ok(fs.existsSync(filePath), `${item.macro} must exist`);
        const source = fs.readFileSync(filePath, 'utf8');
        assert.doesNotThrow(() => {
            new vm.Script(`(async () => {\n${source}\n})()`, { filename: item.macro });
        }, `Syntax error in ${item.macro}`);
        assert.equal(source.includes('CALLBACKS'), false, `${item.macro} must not embed manual crosshair callbacks`);
    }
});

test('getTilePlacementOrigin adapts between V13 top-left and V14 centered tile origins', () => {
    const v13 = new FoundryV13Adapter();
    const v14 = new FoundryV14Adapter();
    const center = { x: 1000, y: 800 };

    assert.deepEqual(v13.getTilePlacementOrigin(center, 2500, 400), { x: -250, y: 600 });
    assert.deepEqual(v14.getTilePlacementOrigin(center, 2500, 400), { x: 1000, y: 800 });
});

test('interstellarVoid creates all 5 layers with sprite counter-rotation and cleans up in stop()', async () => {
    const restoreAssets = withAssetModules();
    const rec = installRecordingSequence();
    const origEndEffects = Sequencer.EffectManager.endEffects;
    const origEndMotions = Sequencer.MotionManager.endMotions;
    const endedEffects = [];
    const endedMotions = [];
    Sequencer.EffectManager.endEffects = async (opts) => endedEffects.push(opts);
    Sequencer.MotionManager.endMotions = (target, opts) => {
        endedMotions.push({ target, opts });
        return 0;
    };

    try {
        const target = makeToken('tok-void', 200, 200, 45);
        const seq = await effect.interstellarVoid.create(target);
        assert.ok(seq, 'interstellarVoid.create must return a Sequence');

        const effectSections = seq.sections.filter((s) => s.type === 'effect');
        assert.equal(effectSections.length, 5);

        const files = effectSections
            .map((s) => s.calls.find((c) => c.method === 'file')?.args[0])
            .filter(Boolean);
        assert.deepEqual(files, [
            'jb2a.extras.tmfx.border.circle.outpulse.01.normal',
            'eskie.aura.twilight.03.black',
            'eskie.damage.cold.01.darkpurple',
            'eskie.aura.token.twilight.04.black',
        ]);

        const copySec = effectSections.find((s) => s.calls.some((c) => c.method === 'copySprite'));
        assert.ok(copySec, 'must keep translucent ghost copySprite layer');
        const rotCall = copySec.calls.find((c) => c.method === 'spriteRotation');
        assert.equal(rotCall?.args[0], -45, 'copySprite must counter-rotate by -target rotation');

        const persistSec = effectSections.find((s) => s.calls.some((c) => c.method === 'persist'));
        assert.equal(persistSec?.calls.find((c) => c.method === 'name')?.args[0], 'interstellarVoid - tok-void');
        assert.equal(endedEffects.length, 0, 'create() must never prematurely end persistent effects');

        await effect.interstellarVoid.stop(target);
        assert.equal(endedEffects.length, 1);
        assert.equal(endedEffects[0].name, 'interstellarVoid - tok-void');
        assert.equal(endedEffects[0].object, target);
        assert.equal(endedMotions.length, 1);
    } finally {
        Sequencer.EffectManager.endEffects = origEndEffects;
        Sequencer.MotionManager.endMotions = origEndMotions;
        rec.restore();
        restoreAssets();
    }
});

test('interstellar-void standalone macro plays when inactive and toggles off when active', async () => {
    const target = makeToken('tok-iv-macro', 300, 100, 30);

    const playRun = await runStandaloneMacro('interstellar-void.js', { targets: [target] });
    assert.equal(playRun.effectEnds.length, 0);
    assert.equal(playRun.sequences.length, 1);
    const copySec = playRun.sequences[0].sections.find((s) => s.calls.some((c) => c.method === 'copySprite'));
    assert.equal(copySec?.calls.find((c) => c.method === 'spriteRotation')?.args[0], -30);

    const stopRun = await runStandaloneMacro('interstellar-void.js', {
        targets: [target],
        activeEffects: [{ name: 'interstellarVoid - tok-iv-macro' }],
    });
    assert.equal(stopRun.effectEnds.length, 1);
    assert.equal(stopRun.effectEnds[0].name, 'interstellarVoid - tok-iv-macro');
    assert.equal(stopRun.sequences.length, 0);
});

test('moonlightBridge validates tileImg, creates and syncs bridge tile, masks background and god rays, and destroys tile on stop()', async () => {
    const restoreAssets = withAssetModules();
    const rec = installRecordingSequence();
    const origScene = canvas.scene;
    const origTiles = canvas.tiles;
    const origDims = canvas.dimensions;
    const origGrid = canvas.grid;
    const origWarn = ui.notifications.warn;
    const origEndEffects = Sequencer.EffectManager.endEffects;
    const origUser = game.user;
    const origUsers = game.users;
    const origSocketInstance = socketlibAdapter.socketInstance;

    const warnings = [];
    const createdTileDocs = [];
    const deletedTileIds = [];
    const endedEffects = [];

    ui.notifications.warn = (msg) => warnings.push(msg);
    Sequencer.EffectManager.endEffects = async (opts) => endedEffects.push(opts);
    game.user = { ...origUser, id: 'gm-1', isGM: true };
    game.users = [{ id: 'gm-1', active: true }];

    const regHandlers = new Map();
    const mockSocket = {
        register(name, fn) {
            regHandlers.set(name, fn);
        },
        async executeAsGM(name, ...args) {
            return regHandlers.get(name)(...args);
        },
        async executeForUsers(name, recipients, ...args) {
            if (recipients.includes(game.user.id)) return regHandlers.get(name)(...args);
        },
        async executeForEveryone(name, ...args) {
            return regHandlers.get(name)(...args);
        },
    };
    setSocketlibInstance(mockSocket);
    for (const [k, v] of Object.entries(socketlibAdapter.tileSockets)) {
        mockSocket.register(k, v);
    }

    const tileStore = new Map();
    const mockScene = {
        width: 4000,
        height: 4000,
        grid: { size: 100, distance: 5 },
        background: { src: 'worlds/test/bridge-map.webp', offsetX: 10, offsetY: 20 },
        tiles: tileStore,
        createEmbeddedDocuments: async (type, docs) => {
            assert.equal(type, 'Tile');
            return docs.map((data, idx) => {
                const id = `bridge-tile-${idx + 1}`;
                const doc = {
                    id,
                    ...data,
                    getFlag: (scope, key) => data.flags?.[scope]?.[key],
                };
                createdTileDocs.push(doc);
                tileStore.set(id, doc);
                return doc;
            });
        },
        deleteEmbeddedDocuments: async (type, ids) => {
            assert.equal(type, 'Tile');
            deletedTileIds.push(...ids);
            for (const id of ids) tileStore.delete(id);
            return [];
        },
    };

    canvas.scene = mockScene;
    canvas.tiles = {
        get: (id) => {
            const doc = tileStore.get(id);
            return doc ? { id: doc.id, document: doc } : null;
        },
    };
    canvas.dimensions = {
        width: 4000,
        height: 4000,
        size: 100,
        distance: 5,
        sceneRect: { x: 0, y: 0, width: 4000, height: 4000 },
    };
    canvas.grid = { size: 100, distance: 5 };

    try {
        const caster = makeToken('tok-caster', 200, 200, 0, 1, 1);

        // Missing tileImg warns and aborts cleanly
        const missingSeq = await effect.moonlightBridge.create(caster);
        assert.equal(missingSeq, null);
        assert.equal(warnings.length, 1);
        assert.equal(createdTileDocs.length, 0);

        // Valid tileImg + template creates tile and builds full sequence
        const mockTemplate = {
            document: { t: 'circle', x: 1000, y: 800, distance: 2.5, direction: 90 },
        };
        const seq = await effect.moonlightBridge.create(caster, {
            tileImg: 'worlds/test/moonlight-bridge.png',
            tileWidth: 25,
            tileHeight: 4,
            template: mockTemplate,
        });
        assert.ok(seq, 'moonlightBridge.create must return a Sequence');
        assert.equal(createdTileDocs.length, 1);

        const created = createdTileDocs[0];
        assert.equal(created['texture.src'], 'worlds/test/moonlight-bridge.png');
        assert.equal(created.width, 2500);
        assert.equal(created.height, 400);
        assert.equal(created.rotation, 90);
        assert.equal(created.flags[MODULE_ID].moonlightBridge, 'moonlightBridge - tok-caster');

        const effectSections = seq.sections.filter((s) => s.type === 'effect');
        const files = effectSections.map((s) => s.calls.find((c) => c.method === 'file')?.args[0]);
        assert.deepEqual(files, [
            'eskie.casting.divine.02.side.one_shot.white',
            'eskie.environment.lighting.god_ray.01.purple',
            'worlds/test/bridge-map.webp',
            'eskie.environment.lighting.god_ray.02.blue',
            'eskie.environment.lighting.god_ray.02.blue',
            'eskie.environment.lighting.god_ray.02.blue',
        ]);

        const animSection = seq.sections.find((s) => s.type === 'animation');
        assert.ok(animSection, 'must animate tile document opacity/tint');
        assert.equal(animSection.calls.find((c) => c.method === 'tint')?.args[0], '#000000');

        // stop() destroys the created tile and ends persistent effects
        await effect.moonlightBridge.stop(caster);
        assert.deepEqual(deletedTileIds, ['bridge-tile-1']);
        assert.equal(endedEffects.length, 1);
        assert.equal(endedEffects[0].name, 'moonlightBridge - tok-caster');
    } finally {
        canvas.scene = origScene;
        canvas.tiles = origTiles;
        canvas.dimensions = origDims;
        canvas.grid = origGrid;
        ui.notifications.warn = origWarn;
        Sequencer.EffectManager.endEffects = origEndEffects;
        game.user = origUser;
        game.users = origUsers;
        setSocketlibInstance(origSocketInstance);
        rec.restore();
        restoreAssets();
    }
});

test('moonlight-bridge standalone macro warns without tileImg and toggles off active effects cleanly', async () => {
    const caster = makeToken('tok-mb-macro', 200, 200, 0, 1, 1);

    const warnRun = await runStandaloneMacro('moonlight-bridge.js', {
        controlled: [caster],
    });
    assert.equal(warnRun.notifications.length, 1);
    assert.equal(warnRun.sequences.length, 0);

    const stopRun = await runStandaloneMacro('moonlight-bridge.js', {
        controlled: [caster],
        activeEffects: [{ name: 'moonlightBridge - tok-mb-macro' }],
    });
    assert.equal(stopRun.effectEnds.length, 1);
    assert.equal(stopRun.effectEnds[0].name, 'moonlightBridge - tok-mb-macro');
    assert.equal(stopRun.sequences.length, 0);
});

test('sprayOfStars computes 5 cone volley points and fires 5 concurrent twilight star sub-sequences', async () => {
    const restoreAssets = withAssetModules();
    const rec = installRecordingSequence();

    try {
        const caster = makeToken('tok-star', 100, 100, 0, 1, 1);
        // 15ft cone pointing East (direction 0) from caster center (150, 150) -> tip at (450, 150)
        const mockTemplate = {
            document: { t: 'cone', x: 150, y: 150, distance: 15, direction: 0, angle: 90 },
        };

        const seq = await effect.sprayOfStars.create(caster, { template: mockTemplate });
        assert.ok(seq, 'sprayOfStars.create must return a Sequence');

        // 1 cast + 5 * (1 twilight streak + 1 impact star) = 11 effect sections flattened into seq
        const effectSections = seq.sections.filter((s) => s.type === 'effect');
        assert.equal(effectSections.length, 11);

        assert.equal(
            effectSections[0].calls.find((c) => c.method === 'file')?.args[0],
            'eskie.casting.divine.01.side.one_shot.white'
        );

        const impactPoints = effectSections
            .filter((s) => s.calls.find((c) => c.method === 'file')?.args[0] === 'eskie.star.02.white')
            .map((s) => s.calls.find((c) => c.method === 'atLocation')?.args[0]);

        assert.equal(impactPoints.length, 5);
        const expectedPoints = [
            { x: 450, y: 150 },
            { x: 400, y: 300 },
            { x: 400, y: 0 },
            { x: 425, y: 225 },
            { x: 425, y: 75 },
        ];
        for (let i = 0; i < expectedPoints.length; i++) {
            assert.ok(Math.abs(impactPoints[i].x - expectedPoints[i].x) < 1e-6, `point ${i} x mismatch`);
            assert.ok(Math.abs(impactPoints[i].y - expectedPoints[i].y) < 1e-6, `point ${i} y mismatch`);
        }

        // Cancelled crosshair returns null cleanly
        const origCrosshair = Sequencer.Crosshair;
        Sequencer.Crosshair = { show: async () => ({ cancelled: true }) };
        try {
            const cancelled = await effect.sprayOfStars.create(caster);
            assert.equal(cancelled, null);
        } finally {
            Sequencer.Crosshair = origCrosshair;
        }
    } finally {
        rec.restore();
        restoreAssets();
    }
});

test('spray-of-stars standalone macro fires cast + 5 concurrent star volleys cleanly', async () => {
    const caster = makeToken('tok-sos-macro', 100, 100, 0, 1, 1);
    const run = await runStandaloneMacro('spray-of-stars.js', {
        controlled: [caster],
        crosshairResult: {
            x: 150,
            y: 150,
            direction: 0,
            cachedPosition: { target: { x: 450, y: 150 } },
        },
    });
    assert.equal(run.notifications.length, 0);
    assert.ok(run.sequences.length >= 1);
    const mainSeq = run.sequences[0];
    const effectSections = mainSeq.sections.filter((s) => s.type === 'effect');
    assert.equal(effectSections.length, 11);
});
