import '../setup.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { adapter } from '../../src/adapters/index.js';
import { setSocketlibInstance } from '../../src/adapters/modules/socketlib/instance.js';
import { socketlibAdapter } from '../../src/adapters/modules/socketlib/socketlib-module-adapter.js';
import { tokenMaskSockets } from '../../src/adapters/modules/socketlib/token-mask.js';
import { tokenMaskEffect, tokenMaskTracker, createLocal, normalizeMaskConfig } from '../../src/animation/mask/token-mask.js';
import { smokeMask } from '../../src/animation/mask/smoke-mask.js';
import { burnMask } from '../../src/animation/mask/burn-mask.js';
import { shatterMask } from '../../src/animation/mask/shatter-mask.js';
import { tearMask } from '../../src/animation/mask/tear-mask.js';
import { log } from '../../src/lib/logger.js';

function createMaskHarness({
    activeModules = ['monks-active-tiles', 'token-attacher', 'eskie-effects', 'socketlib'],
    attachImpl = async () => {},
    detachImpl = async () => {},
    createTileImpl = null,
    broadcastImpl = null,
    syncImpl = null,
} = {}) {
    const tilesMap = new Map();
    const deletedBatches = [];
    const detachCalls = [];
    let tileCounter = 0;

    const origModules = game.modules;
    const origUser = game.user;
    const origUsers = game.users;
    const origTime = game.time;
    const origScene = canvas.scene;
    const origTokens = canvas.tokens;
    const origTiles = canvas.tiles;
    const origSequence = globalThis.Sequence;
    const origTokenAttacher = globalThis.tokenAttacher;
    const origMassEdit = globalThis.MassEdit;
    const origSocketlib = globalThis.socketlib;

    const modules = new Map();
    for (const id of activeModules) {
        modules.set(id, { id, active: true, socket: true });
    }
    modules.set('eskie-macros', { id: 'eskie-macros', active: true, socket: true });
    game.modules = modules;
    game.user = { id: 'gm-1', name: 'GM', isGM: true };
    game.userId = 'gm-1';
    game.users = [{ id: 'gm-1', active: true, viewedScene: 'scene-1' }];
    game.time = { get serverTime() { return Date.now(); } };

    const regHandlers = new Map();
    const mockSocket = {
        register(name, fn) {
            regHandlers.set(name, fn);
        },
        async executeAsGM(name, ...args) {
            return regHandlers.get(name)(...args);
        },
        async executeForUsers(name, recipients, ...args) {
            if (recipients.includes(game.user.id)) {
                return regHandlers.get(name)(...args);
            }
        },
        async executeForEveryone(name, ...args) {
            if (name === 'verifyTileReceivedLocal' && syncImpl) {
                return syncImpl(...args);
            }
            if (name === 'playTokenMaskLocal' && broadcastImpl) {
                return broadcastImpl(...args);
            }
            return regHandlers.get(name)(...args);
        }
    };
    globalThis.socketlib = {
        registerModule: () => mockSocket
    };
    setSocketlibInstance(mockSocket);
    Object.values({
        doorSockets: socketlibAdapter.doorSockets,
        tileSockets: socketlibAdapter.tileSockets,
        tokenSockets: socketlibAdapter.tokenSockets,
        tokenMaskSockets: socketlibAdapter.tokenMaskSockets
    }).forEach(group => {
        Object.entries(group).forEach(([k, fn]) => mockSocket.register(k, fn));
    });

    globalThis.tokenAttacher = {
        attachElementsToToken: async (els, tok, sup) => attachImpl(els, tok, sup),
        detachElementsFromToken: async (els, tok, sup) => {
            detachCalls.push({ kind: 'token-attacher', els, tok });
            return detachImpl(els, tok, sup);
        }
    };
    globalThis.MassEdit = {
        linker: {
            link: async ([el, tok]) => attachImpl([el], tok),
            removeLinks: async ([el, tok]) => {
                detachCalls.push({ kind: 'mass-edit', el, tok });
                return detachImpl([el], tok);
            }
        }
    };

    const tokenDoc = {
        id: 'tok-mask-1',
        documentName: 'Token',
        width: 1,
        height: 1,
        rotation: 0,
        texture: { src: 'token.png', scaleX: 1, scaleY: 1 },
        flags: {},
        async setFlag(ns, k, v) { this.flags[`${ns}.${k}`] = v; },
        async unsetFlag(ns, k) { delete this.flags[`${ns}.${k}`]; },
        getFlag(ns, k) { return this.flags[`${ns}.${k}`]; },
        async delete() { token.deleted = true; }
    };
    const token = {
        id: 'tok-mask-1',
        x: 100,
        y: 100,
        w: 100,
        h: 100,
        visible: true,
        deleted: false,
        center: { x: 150, y: 150 },
        document: tokenDoc
    };

    canvas.scene = {
        id: 'scene-1',
        width: 2000,
        height: 2000,
        background: { src: 'bg.webp', offsetX: 0, offsetY: 0 },
        tiles: tilesMap,
        async createEmbeddedDocuments(type, docs) {
            if (createTileImpl) return createTileImpl(type, docs, tilesMap);
            return docs.map(d => {
                const id = `tile-${++tileCounter}`;
                const tdoc = {
                    id,
                    documentName: 'Tile',
                    ...d,
                    flags: {},
                    object: { sourceElement: { currentTime: 0 }, mesh: {}, visible: true },
                    async update(u) { Object.assign(this, u); }
                };
                tilesMap.set(id, tdoc);
                return tdoc;
            });
        },
        async deleteEmbeddedDocuments(type, ids) {
            deletedBatches.push([...ids]);
            for (const id of ids) tilesMap.delete(id);
            return ids;
        }
    };
    canvas.tokens = new Map([[token.id, token]]);
    canvas.tiles = new Map();

    // Sequence mock that actually executes thenDo callbacks
    globalThis.Sequence = class ExecutableSequence {
        constructor() {
            this._steps = [];
            const self = this;
            const proxy = new Proxy(this, {
                get(target, prop) {
                    if (prop === 'then') return undefined;
                    if (prop === 'thenDo') {
                        return (fn) => {
                            self._steps.push(fn);
                            return proxy;
                        };
                    }
                    if (prop === 'play') {
                        return async () => {
                            for (const fn of self._steps) {
                                await fn();
                            }
                            return proxy;
                        };
                    }
                    return () => proxy;
                }
            });
            return proxy;
        }
    };

    const origGetEffects = Sequencer.EffectManager.getEffects;
    Sequencer.EffectManager.getEffects = () => [];

    return {
        token,
        tilesMap,
        deletedBatches,
        detachCalls,
        restore: async () => {
            tokenMaskTracker.clear();
            Sequencer.EffectManager.getEffects = origGetEffects;
            game.modules = origModules;
            game.user = origUser;
            game.users = origUsers;
            game.time = origTime;
            canvas.scene = origScene;
            canvas.tokens = origTokens;
            canvas.tiles = origTiles;
            globalThis.Sequence = origSequence;
            globalThis.tokenAttacher = origTokenAttacher;
            globalThis.MassEdit = origMassEdit;
            globalThis.socketlib = origSocketlib;
            setSocketlibInstance(null);
            await adapter.init();
        }
    };
}

test('tokenMaskEffect.create rejects upfront when neither Token Attacher nor Mass Edit is active without creating tiles', async () => {
    const h = createMaskHarness({
        activeModules: ['monks-active-tiles', 'eskie-effects', 'socketlib']
    });
    try {
        await adapter.init();
        await assert.rejects(
            () => smokeMask.play(h.token, { deleteObject: true }),
            /token-attacher|multi-token-edit/i
        );
        assert.equal(h.tilesMap.size, 0, 'No tiles should be created when attachment dependencies are missing');
    } finally {
        await h.restore();
    }
});

test('tokenMaskEffect.create rejects upfront for Tile target when Mass Edit is inactive without creating tiles', async () => {
    const h = createMaskHarness({
        activeModules: ['monks-active-tiles', 'token-attacher', 'eskie-effects', 'socketlib']
    });
    try {
        await adapter.init();
        const tileTarget = {
            id: 'tile-target-1',
            x: 100,
            y: 100,
            document: {
                id: 'tile-target-1',
                documentName: 'Tile',
                width: 100,
                height: 100,
                rotation: 0,
                texture: { src: 'tile.png', scaleX: 1, scaleY: 1 }
            }
        };
        await assert.rejects(
            () => smokeMask.play(tileTarget, { deleteObject: true }),
            /multi-token-edit/i
        );
        assert.equal(h.tilesMap.size, 0, 'No tiles should be created for Tile target when Mass Edit is missing');
    } finally {
        await h.restore();
    }
});

test('playSocketed cleans up all created tiles if attachPlaceableElements throws', async () => {
    const h = createMaskHarness({
        attachImpl: async () => {
            throw new Error('Attachment boom');
        }
    });
    try {
        await adapter.init();
        await assert.rejects(
            () => smokeMask.play(h.token, { deleteObject: true }),
            /Attachment boom/
        );
        assert.equal(h.tilesMap.size, 0, 'All 3 created tiles must be destroyed on attachment failure');
        assert.equal(h.deletedBatches.flat().length, 3, 'Exactly 3 temporary tiles should have been deleted');
        assert.equal(tokenMaskTracker.size, 0, 'No dangling tracker entries should remain');
        assert.equal(h.token.deleted, false, 'Target token must not be deleted on setup failure');
    } finally {
        await h.restore();
    }
});

test('createMaskTiles cleans up partially created tiles if one tile creation fails', async () => {
    let callCount = 0;
    const h = createMaskHarness({
        createTileImpl: async (_type, docs, tilesMap) => {
            callCount += 1;
            if (callCount === 3) {
                throw new Error('DB write failed on 3rd tile');
            }
            const id = `partial-tile-${callCount}`;
            const tdoc = { id, documentName: 'Tile', ...docs[0] };
            tilesMap.set(id, tdoc);
            return [tdoc];
        }
    });
    try {
        await adapter.init();
        await assert.rejects(
            () => tokenMaskEffect.play(h.token, {
                tokenOverlay: 'eskie.smoke.token_mask.01.blue',
                revealOverlay: 'eskie.texture_mask.tile_base.smoke.01'
            }),
            /DB write failed on 3rd tile/
        );
        assert.equal(h.tilesMap.size, 0, 'Partially created tiles must be rolled back');
        assert.deepEqual(h.deletedBatches.flat().sort(), ['partial-tile-1', 'partial-tile-2']);
    } finally {
        await h.restore();
    }
});

test('createMaskTiles cleans up all created tiles if tile sync fails', async () => {
    const h = createMaskHarness({
        syncImpl: async () => {
            throw new Error('Socket sync boom');
        }
    });
    try {
        await adapter.init();
        await assert.rejects(
            () => smokeMask.play(h.token, { deleteObject: true }),
            /Socket sync boom/
        );
        assert.equal(h.tilesMap.size, 0, 'All created tiles must be destroyed when sync fails');
        assert.equal(h.deletedBatches.flat().length, 3);
    } finally {
        await h.restore();
    }
});

test('playSocketed detaches, destroys tiles, and clears tracker if broadcast fails after attach', async () => {
    const h = createMaskHarness({
        broadcastImpl: async () => {
            throw new Error('Broadcast boom');
        }
    });
    try {
        await adapter.init();
        await assert.rejects(
            () => smokeMask.play(h.token, { deleteObject: true }),
            /Broadcast boom/
        );
        assert.equal(h.detachCalls.length, 1, 'Attached tiles must be detached before deletion on broadcast failure');
        assert.equal(h.tilesMap.size, 0, 'All created tiles must be destroyed on broadcast failure');
        assert.equal(tokenMaskTracker.size, 0, 'Tracker entry must be cleared on broadcast failure');
    } finally {
        await h.restore();
    }
});

test('cleanUpTokenMask explicitly detaches Mass Edit links using the concrete target object before batched tile deletion', async () => {
    const events = [];
    const h = createMaskHarness({
        activeModules: ['monks-active-tiles', 'multi-token-edit', 'eskie-effects', 'socketlib'],
        detachImpl: async ([el], tok) => {
            events.push(`detach:${el.id}:${tok?.id}`);
        }
    });
    const origDelete = canvas.scene.deleteEmbeddedDocuments.bind(canvas.scene);
    canvas.scene.deleteEmbeddedDocuments = async (type, ids) => {
        events.push(`delete:${ids.join(',')}`);
        return origDelete(type, ids);
    };
    try {
        await adapter.init();
        // Seed 3 tiles WITHOUT a multi-token-edit.parent flag (simulating Mass Edit Linker storage)
        for (const id of ['m-tile-1', 'm-tile-2', 'm-tile-3']) {
            h.tilesMap.set(id, { id, documentName: 'Tile', flags: {} });
        }

        await tokenMaskSockets.cleanUpTokenMask(h.token.id, 'anim-me-1', ['m-tile-1', 'm-tile-2', 'm-tile-3'], false);

        assert.equal(h.detachCalls.length, 3, 'Mass Edit removeLinks must be called for every temporary tile');
        for (const call of h.detachCalls) {
            assert.equal(call.kind, 'mass-edit');
            assert.equal(call.tok, h.token, 'Concrete target placeable must be passed to Mass Edit removeLinks');
        }
        assert.deepEqual(h.deletedBatches, [['m-tile-1', 'm-tile-2', 'm-tile-3']], 'Temporary tiles should be deleted in a single batch');
        assert.equal(events[events.length - 1], 'delete:m-tile-1,m-tile-2,m-tile-3', 'Tile deletion must happen strictly after detach');
        assert.equal(h.token.deleted, false, 'Target token must remain intact when deleteObject is false');
    } finally {
        await h.restore();
    }
});

test('createLocal hides concrete placeable via object.visible when deleteObject is true and keeps visible when false', async () => {
    const h = createMaskHarness();
    try {
        await adapter.init();
        const tileIds = ['vis-1', 'vis-2', 'vis-3'];
        for (const id of tileIds) {
            h.tilesMap.set(id, {
                id,
                documentName: 'Tile',
                object: { sourceElement: { currentTime: 0 }, mesh: {}, visible: true },
                async update(u) { Object.assign(this, u); }
            });
        }

        // deleteObject: false keeps object.visible === true
        h.token.visible = true;
        const seqKeep = await createLocal(h.token, tileIds, 'anim-keep', {
            tokenOverlayPath: '/assets/smoke.webm',
            deleteObject: false,
            initiatorUserId: 'gm-1'
        });
        await seqKeep.play();
        assert.equal(h.token.visible, true, 'Placeable must remain visible when deleteObject is false');

        // deleteObject: true sets object.visible = false directly on the placeable
        h.token.visible = true;
        const seqDel = await createLocal(h.token, tileIds, 'anim-del', {
            tokenOverlayPath: '/assets/smoke.webm',
            deleteObject: true,
            initiatorUserId: 'gm-1'
        });
        await seqDel.play();
        assert.equal(h.token.visible, false, 'Placeable must be hidden locally via object.visible when deleteObject is true');
    } finally {
        await h.restore();
    }
});

test('normalizeMaskConfig maps deprecated deleteToken to deleteObject with a warning and respects explicit deleteObject', () => {
    const warnings = [];
    const origWarn = log.warn;
    log.warn = (...args) => warnings.push(args.join(' '));
    try {
        // Canonical deleteObject passes through silently
        const canonical = { deleteObject: true, color: 'red' };
        assert.strictEqual(normalizeMaskConfig(canonical, 'eskie.mask.smoke'), canonical);
        assert.equal(warnings.length, 0);

        // Deprecated deleteToken maps cleanly without mutating caller input
        const legacy = { deleteToken: true, color: 'blue' };
        const normalized = normalizeMaskConfig(legacy, 'eskie.mask.smoke');
        assert.deepEqual(normalized, { deleteObject: true, color: 'blue' });
        assert.equal('deleteToken' in normalized, false, 'Legacy deleteToken key must be stripped');
        assert.equal(legacy.deleteToken, true, 'Caller input object must not be mutated');
        assert.equal(warnings.length, 1);
        assert.match(warnings[0], /deleteToken.*deprecated.*deleteObject/i);

        // Explicit deleteObject takes precedence when both keys are provided
        warnings.length = 0;
        const both = normalizeMaskConfig({ deleteObject: false, deleteToken: true }, 'eskie.mask.smoke');
        assert.deepEqual(both, { deleteObject: false });
        assert.equal(warnings.length, 1);
    } finally {
        log.warn = origWarn;
    }
});

test('mask effects delete the token and warn exactly once when called with deprecated deleteToken: true', async () => {
    for (const [name, maskModule] of [
        ['smoke', smokeMask],
        ['burn', burnMask],
        ['shatter', shatterMask],
        ['tear', tearMask]
    ]) {
        const warnings = [];
        const origWarn = log.warn;
        log.warn = (...args) => warnings.push(args.join(' '));
        const h = createMaskHarness();
        try {
            await adapter.init();
            await maskModule.play(h.token, { deleteToken: true });
            const deprecationWarnings = warnings.filter(msg => /deleteToken.*deprecated/i.test(msg));
            assert.equal(deprecationWarnings.length, 1, `${name} mask should emit exactly one deleteToken deprecation warning`);
            assert.equal(h.tilesMap.size, 0, `${name} mask should clean up all temporary tiles`);
            assert.equal(h.token.deleted, true, `${name} mask should delete target token when deleteToken: true is passed`);
        } finally {
            log.warn = origWarn;
            await h.restore();
        }
    }
});

