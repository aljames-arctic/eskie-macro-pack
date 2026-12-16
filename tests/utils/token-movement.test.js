import '../setup.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MODULE_ID } from '../../src/lib/constants.js';
import { KNOWN_STANDALONE_MACROS } from '../../src/lib/standalone-macros.js';
import {
    MOVEMENT_FLAG_KEY,
    initTokenMovementHooks,
    resetTokenMovementState,
    tokenMovement,
} from '../../src/animation/utils/token-movement.js';
import { sandevistan } from '../../src/animation/effects/active-effect/sandevistan.js';
import { dash } from '../../src/animation/effects/active-effect/dash.js';
import { elkAttunement } from '../../src/animation/effects/active-effect/rage/totemic-attunement/elk.js';
import { stepOfTheWindMove } from '../../src/animation/effects/active-effect/step-of-the-wind.js';
import { grapple } from '../../src/animation/effects/on-target/grapple.js';

function createTrackedToken(id, x = 100, y = 100) {
    const flags = {};
    const tokenDoc = {
        id,
        uuid: `Scene.1.Token.${id}`,
        x,
        y,
        width: 1,
        height: 1,
        rotation: 0,
        object: null,
        getFlag(scope, key) {
            return flags[`${scope}.${key}`];
        },
        async setFlag(scope, key, val) {
            flags[`${scope}.${key}`] = structuredClone(val);
            return tokenDoc;
        },
        async unsetFlag(scope, key) {
            delete flags[`${scope}.${key}`];
            return tokenDoc;
        },
        async update(updates) {
            for (const [k, v] of Object.entries(updates)) {
                const match = k.match(/^flags\.([^.]+)\.([^.]+)\.-=(.+)$/);
                if (match && v === null) {
                    const [, scope, flagKey, subKey] = match;
                    const current = flags[`${scope}.${flagKey}`];
                    if (current) delete current[subKey];
                }
            }
            return tokenDoc;
        },
    };
    const token = {
        id,
        name: `Token ${id}`,
        x,
        y,
        w: 100,
        h: 100,
        center: { x: x + 50, y: y + 50 },
        document: tokenDoc,
        movementAnimationName: `Token.${id}.animateMovement`,
        animationContexts: new Map(),
    };
    tokenDoc.object = token;
    return { token, tokenDoc, flags };
}

function captureSequences() {
    const OrigSequence = globalThis.Sequence;
    const played = [];

    globalThis.Sequence = class RecordingSequence {
        constructor() {
            const calls = [];
            const handler = {
                get(_t, prop) {
                    if (prop === 'play') {
                        return async () => {
                            played.push(calls);
                            return proxy;
                        };
                    }
                    if (prop === 'then') return undefined;
                    return (...args) => {
                        calls.push({ method: prop, args });
                        return proxy;
                    };
                },
            };
            const proxy = new Proxy(this, handler);
            return proxy;
        }
    };

    return {
        played,
        restore() {
            globalThis.Sequence = OrigSequence;
        },
    };
}

test('sandevistan triggers reliably on every short, long, and back-to-back move without MATT or Token Attacher', async () => {
    resetTokenMovementState();
    initTokenMovementHooks();

    const savedModules = new Map(globalThis.game.modules);
    const savedUser = globalThis.game.user;
    const seqCap = captureSequences();

    try {
        // Explicitly verify MATT and Token Attacher are NOT required
        globalThis.game.user = { id: 'player-1', isGM: false };
        globalThis.game.modules = new Map([
            ['eskie-macros', { id: 'eskie-macros', active: true, api: {} }],
            ['jb2a_patreon', { id: 'jb2a_patreon', active: true }],
        ]);

        const { token, tokenDoc } = createTrackedToken('tok-sandy-native', 100, 100);
        await sandevistan.play(token);

        const stored = tokenDoc.getFlag(MODULE_ID, MOVEMENT_FLAG_KEY);
        assert.ok(stored?.Sandevistan, 'sandevistan.play should persist movement registration on TokenDocument');
        assert.equal(stored.Sandevistan.handler, 'sandevistan');

        // Clear the initial activation sequence so we only count movement sequences
        seqCap.played.length = 0;

        // 1. Short 1-square move (100px at 6 squares/sec -> ~166.7ms -> ceil(166.7/50) = 4 trail clones)
        Hooks.callAll('moveToken', tokenDoc, {
            id: 'move-1',
            origin: { x: 100, y: 100, width: 1, height: 1 },
            destination: { x: 200, y: 100, width: 1, height: 1 },
            passed: { waypoints: [{ x: 100, y: 100 }, { x: 200, y: 100 }] },
        }, { animate: true }, { id: 'player-1' });

        // 2. Immediate back-to-back 1-square move back to origin (must NOT collide or timeout)
        Hooks.callAll('moveToken', tokenDoc, {
            id: 'move-2',
            origin: { x: 200, y: 100, width: 1, height: 1 },
            destination: { x: 100, y: 100, width: 1, height: 1 },
            passed: { waypoints: [{ x: 200, y: 100 }, { x: 100, y: 100 }] },
        }, { animate: true }, { id: 'player-1' });

        // 3. Multi-waypoint 6-square L-shaped move (600px -> 1000ms -> 20 trail clones)
        Hooks.callAll('moveToken', tokenDoc, {
            id: 'move-3',
            origin: { x: 100, y: 100, width: 1, height: 1 },
            destination: { x: 400, y: 400, width: 1, height: 1 },
            passed: {
                waypoints: [
                    { x: 100, y: 100 },
                    { x: 400, y: 100 },
                    { x: 400, y: 400 },
                ],
            },
        }, { animate: true }, { id: 'player-1' });

        await new Promise((r) => setTimeout(r, 10));

        assert.equal(seqCap.played.length, 3, 'Every single move must trigger a Sandevistan trail sequence');
        const clonesMove1 = seqCap.played[0].filter((c) => c.method === 'copySprite').length;
        const clonesMove2 = seqCap.played[1].filter((c) => c.method === 'copySprite').length;
        const clonesMove3 = seqCap.played[2].filter((c) => c.method === 'copySprite').length;
        assert.equal(clonesMove1, 4, '1-square move (~167ms) should produce 4 afterimages at 50ms intervals');
        assert.equal(clonesMove2, 4, 'Back-to-back return move should also produce 4 afterimages');
        assert.equal(clonesMove3, 20, '6-square L-shaped path (1000ms) should produce 20 afterimages');

        // Verify rainbow tint advances continuously across moves rather than resetting to red every move
        const firstTintMove1 = seqCap.played[0].find((c) => c.method === 'tint')?.args[0];
        const firstTintMove2 = seqCap.played[1].find((c) => c.method === 'tint')?.args[0];
        assert.notEqual(firstTintMove1, firstTintMove2, 'Hue iteration should continue smoothly across consecutive moves');

        // Stop deactivates tracking cleanly and clears flag
        await sandevistan.stop(token);
        assert.equal(tokenDoc.getFlag(MODULE_ID, MOVEMENT_FLAG_KEY), undefined);

        seqCap.played.length = 0;
        Hooks.callAll('moveToken', tokenDoc, {
            id: 'move-4',
            origin: { x: 400, y: 400, width: 1, height: 1 },
            destination: { x: 500, y: 400, width: 1, height: 1 },
            passed: { waypoints: [{ x: 400, y: 400 }, { x: 500, y: 400 }] },
        }, { animate: true }, { id: 'player-1' });
        await new Promise((r) => setTimeout(r, 10));
        assert.equal(seqCap.played.length, 0, 'Moves after sandevistan.stop must not trigger trails');
    } finally {
        seqCap.restore();
        globalThis.game.modules = savedModules;
        globalThis.game.user = savedUser;
    }
});

test('all 5 movement effects register natively, dispatch on moveToken, and grapple moves target by movement delta', async () => {
    resetTokenMovementState();
    initTokenMovementHooks();

    const savedModules = new Map(globalThis.game.modules);
    const savedUser = globalThis.game.user;
    const savedFromUuidSync = globalThis.foundry.utils.fromUuidSync;
    const seqCap = captureSequences();

    try {
        globalThis.game.user = { id: 'gm-user-1', isGM: true };
        globalThis.game.modules = new Map([
            ['eskie-macros', { id: 'eskie-macros', active: true, api: {} }],
            ['jb2a_patreon', { id: 'jb2a_patreon', active: true }],
            ['eskie-effects', { id: 'eskie-effects', active: true }],
        ]);

        const { token: dashTok, tokenDoc: dashDoc } = createTrackedToken('tok-dash', 0, 0);
        const { token: elkTok, tokenDoc: elkDoc } = createTrackedToken('tok-elk', 0, 0);
        const { token: sotwTok, tokenDoc: sotwDoc } = createTrackedToken('tok-sotw', 0, 0);
        const { token: grapplerTok, tokenDoc: grapplerDoc } = createTrackedToken('tok-grappler', 0, 0);
        const { token: targetTok, tokenDoc: targetDoc } = createTrackedToken('tok-grappled', 100, 0);

        globalThis.foundry.utils.fromUuidSync = (uuid) => (uuid === targetDoc.uuid ? targetDoc : null);

        await dash.play(dashTok);
        await elkAttunement.charge.play(elkTok);
        await stepOfTheWindMove.play(sotwTok);
        await grapple.play(grapplerTok, targetTok);

        seqCap.played.length = 0;

        const movePayload = (id) => ({
            id,
            origin: { x: 0, y: 0, width: 1, height: 1 },
            destination: { x: 300, y: 0, width: 1, height: 1 },
            passed: { waypoints: [{ x: 0, y: 0 }, { x: 300, y: 0 }] },
        });

        Hooks.callAll('moveToken', dashDoc, movePayload('m-dash'), { animate: true }, { id: 'gm-user-1' });
        Hooks.callAll('moveToken', elkDoc, movePayload('m-elk'), { animate: true }, { id: 'gm-user-1' });
        Hooks.callAll('moveToken', sotwDoc, movePayload('m-sotw'), { animate: true }, { id: 'gm-user-1' });
        Hooks.callAll('moveToken', grapplerDoc, movePayload('m-grapple'), { animate: true }, { id: 'gm-user-1' });

        await new Promise((r) => setTimeout(r, 10));

        assert.equal(seqCap.played.length, 4, 'All 4 remaining movement effects should trigger on moveToken');

        // Dash & Step of the Wind should rotate trail towards exact destination center { x: 350, y: 50 }
        const dashRotate = seqCap.played[0].find((c) => c.method === 'rotateTowards');
        assert.deepEqual(dashRotate?.args[0], { x: 350, y: 50 });
        const sotwRotate = seqCap.played[2].find((c) => c.method === 'rotateTowards');
        assert.deepEqual(sotwRotate?.args[0], { x: 350, y: 50 });

        // Grapple with follow=true should move target from (100, 0) by (+300, 0) -> (400, 0)
        const grappleMove = seqCap.played[3].find((c) => c.method === 'moveTowards');
        assert.deepEqual(grappleMove?.args[0], { x: 400, y: 0 });

        await dash.stop(dashTok);
        await elkAttunement.charge.stop(elkTok);
        await stepOfTheWindMove.stop(sotwTok);
        await grapple.stop(grapplerTok, targetTok);
    } finally {
        seqCap.restore();
        globalThis.foundry.utils.fromUuidSync = savedFromUuidSync;
        globalThis.game.modules = savedModules;
        globalThis.game.user = savedUser;
    }
});

test('tokenMovement guards non-initiating clients, teleports, duplicate movement IDs, reload flags, and coexisting effects', async () => {
    resetTokenMovementState();
    initTokenMovementHooks();

    const savedUser = globalThis.game.user;
    const savedConfig = globalThis.CONFIG;
    const captured = [];

    tokenMovement.registerHandler('testTracker', (_token, ctx, cfg) => {
        captured.push({ ctx, cfg });
    });

    try {
        globalThis.game.user = { id: 'client-a', isGM: false };
        globalThis.CONFIG = {
            Token: {
                movement: {
                    defaultSpeed: 6,
                    actions: {
                        walk: { teleport: false },
                        blink: { teleport: true },
                    },
                },
            },
        };

        // 1. Pre-persisted flag (simulating page reload without calling start() in current session)
        const { token, tokenDoc } = createTrackedToken('tok-reload', 0, 0);
        await tokenDoc.setFlag(MODULE_ID, MOVEMENT_FLAG_KEY, {
            EffectOne: { id: 'EffectOne', handler: 'testTracker', config: { tag: 1 } },
            EffectTwo: { id: 'EffectTwo', handler: 'testTracker', config: { tag: 2 } },
        });

        // Non-initiating client must NOT trigger
        Hooks.callAll('moveToken', tokenDoc, {
            id: 'mv-other-client',
            origin: { x: 0, y: 0 },
            destination: { x: 200, y: 0 },
            passed: { waypoints: [{ x: 0, y: 0 }, { x: 200, y: 0 }] },
        }, { animate: true }, { id: 'client-b' });
        assert.equal(captured.length, 0);

        // Non-animated update (animate: false) must NOT trigger
        Hooks.callAll('moveToken', tokenDoc, {
            id: 'mv-no-anim',
            origin: { x: 0, y: 0 },
            destination: { x: 200, y: 0 },
            passed: { waypoints: [{ x: 0, y: 0 }, { x: 200, y: 0 }] },
        }, { animate: false }, { id: 'client-a' });
        assert.equal(captured.length, 0);

        // Teleport movement action ('blink') must NOT trigger
        Hooks.callAll('moveToken', tokenDoc, {
            id: 'mv-blink',
            origin: { x: 0, y: 0 },
            destination: { x: 300, y: 0 },
            passed: { waypoints: [{ x: 0, y: 0, action: 'walk' }, { x: 300, y: 0, action: 'blink' }] },
        }, { animate: true }, { id: 'client-a' });
        assert.equal(captured.length, 0);

        // Live animationContext duration takes precedence when present
        token.animationContexts.set(token.movementAnimationName, {
            duration: 420,
            time: 20,
            chain: [{ options: { duration: 100 } }],
        });

        Hooks.callAll('moveToken', tokenDoc, {
            id: 'mv-live',
            origin: { x: 0, y: 0 },
            destination: { x: 200, y: 0 },
            passed: { waypoints: [{ x: 0, y: 0, action: 'walk' }, { x: 200, y: 0, action: 'walk' }] },
        }, { animate: true }, { id: 'client-a' });
        assert.equal(captured.length, 2, 'Both coexisting effects should fire from persisted flags after reload');
        assert.equal(captured[0].ctx.travelTime, 500, 'Live animationContexts remaining (400) + chained (100) should equal 500ms');

        // Duplicate movement ID must be skipped
        Hooks.callAll('moveToken', tokenDoc, {
            id: 'mv-live',
            origin: { x: 0, y: 0 },
            destination: { x: 200, y: 0 },
            passed: { waypoints: [{ x: 0, y: 0 }, { x: 200, y: 0 }] },
        }, { animate: true }, { id: 'client-a' });
        assert.equal(captured.length, 2, 'Duplicate movement.id must not double-trigger');

        // Stopping EffectOne must keep EffectTwo intact
        await tokenMovement.stop(token, 'EffectOne');
        const remaining = tokenDoc.getFlag(MODULE_ID, MOVEMENT_FLAG_KEY);
        assert.equal(remaining.EffectOne, undefined);
        assert.ok(remaining.EffectTwo);

        captured.length = 0;
        token.animationContexts.clear();
        Hooks.callAll('moveToken', tokenDoc, {
            id: 'mv-after-partial-stop',
            origin: { x: 200, y: 0 },
            destination: { x: 400, y: 0 },
            passed: { waypoints: [{ x: 200, y: 0 }, { x: 400, y: 0 }] },
        }, { animate: true }, { id: 'client-a' });
        assert.equal(captured.length, 1);
        assert.equal(captured[0].cfg.tag, 2);
    } finally {
        globalThis.game.user = savedUser;
        globalThis.CONFIG = savedConfig;
    }
});

test('standalone movement macros hook moveToken cleanly, fire trails on movement, and unregister hooks on toggle-off', async () => {
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const standaloneDir = path.resolve(__dirname, '../../src/standalone-macros');

    const savedModules = new Map(globalThis.game.modules);
    const savedUser = globalThis.game.user;
    const savedControlled = globalThis.canvas.tokens.controlled;
    const savedFromUuidSync = globalThis.foundry.utils.fromUuidSync;
    const savedHooksMap = globalThis.game._eskieMovementHooks;
    const seqCap = captureSequences();

    const runMacro = async (filename) => {
        const source = fs.readFileSync(path.join(standaloneDir, filename), 'utf8');
        assert.equal(source.includes('globalThis'), false, `${filename} must not reference globalThis`);
        const fn = new Function(`return (async () => {\n${source}\n})();`);
        return fn();
    };

    try {
        globalThis.game._eskieMovementHooks = new Map();
        globalThis.game.modules = new Map([
            ['sequencer', { id: 'sequencer', active: true }],
            ['eskie-macros', { id: 'eskie-macros', active: true, api: {} }],
        ]);

        const macroCases = [
            { file: 'sandevistan.js', labelPrefix: 'Sandevistan', needsTarget: false },
            { file: 'dash.js', labelPrefix: 'Cunning Action', needsTarget: false },
            { file: 'step-of-the-wind.js', labelPrefix: 'step-of-the-wind', needsTarget: false },
            { file: 'totemic-attunement-elk.js', labelPrefix: 'Elk Totemic Attunement', needsTarget: false },
            { file: 'grapple.js', labelPrefix: 'Grapple Latch', needsTarget: true },
        ];

        for (const mc of macroCases) {
            assert.ok(KNOWN_STANDALONE_MACROS.includes(mc.file), `${mc.file} must be in KNOWN_STANDALONE_MACROS`);

            const { token, tokenDoc } = createTrackedToken(`tok-sa-${mc.file.replace(/\W+/g, '')}`, 0, 0);
            const { token: targetTok, tokenDoc: targetDoc } = createTrackedToken(`tok-sa-tgt-${mc.file.replace(/\W+/g, '')}`, 100, 0);
            const expectedLabel = `${mc.labelPrefix} - ${token.id}`;

            globalThis.canvas.tokens.controlled = [token];
            globalThis.game.user = {
                id: 'sa-user-1',
                isGM: true,
                targets: Object.assign(new Set(mc.needsTarget ? [targetTok] : []), {
                    first: () => (mc.needsTarget ? targetTok : null),
                }),
            };
            globalThis.foundry.utils.fromUuidSync = (uuid) => (uuid === targetDoc.uuid ? targetDoc : null);

            // 1. Activate standalone macro
            await runMacro(mc.file);
            assert.ok(globalThis.game._eskieMovementHooks.has(expectedLabel), `${mc.file} must register movement hook under "${expectedLabel}"`);

            seqCap.played.length = 0;

            // 2. Trigger moveToken -> must play movement trail immediately
            Hooks.callAll('moveToken', tokenDoc, {
                id: `sa-mv-1-${mc.file}`,
                origin: { x: 0, y: 0, width: 1, height: 1 },
                destination: { x: 300, y: 0, width: 1, height: 1 },
                passed: { waypoints: [{ x: 0, y: 0 }, { x: 300, y: 0 }] },
            }, { animate: true }, { id: 'sa-user-1' });

            await new Promise((r) => setTimeout(r, 10));
            assert.equal(seqCap.played.length, 1, `${mc.file} must trigger movement sequence on moveToken`);

            if (mc.file === 'sandevistan.js') {
                const cloneCount = seqCap.played[0].filter((c) => c.method === 'copySprite').length;
                assert.equal(cloneCount, 10, '3-square move (500ms) at 50ms/image should spawn 10 Sandevistan clones');
            }
            if (mc.file === 'grapple.js') {
                const moveCall = seqCap.played[0].find((c) => c.method === 'moveTowards');
                assert.deepEqual(moveCall?.args[0], { x: 400, y: 0 }, 'grapple.js must drag target token by movement delta');
            }

            // 3. Re-run standalone macro -> toggles OFF and unregisters moveToken hook
            await runMacro(mc.file);
            assert.equal(globalThis.game._eskieMovementHooks.has(expectedLabel), false, `${mc.file} must remove hook on toggle-off`);

            seqCap.played.length = 0;
            Hooks.callAll('moveToken', tokenDoc, {
                id: `sa-mv-2-${mc.file}`,
                origin: { x: 300, y: 0, width: 1, height: 1 },
                destination: { x: 600, y: 0, width: 1, height: 1 },
                passed: { waypoints: [{ x: 300, y: 0 }, { x: 600, y: 0 }] },
            }, { animate: true }, { id: 'sa-user-1' });

            await new Promise((r) => setTimeout(r, 10));
            assert.equal(seqCap.played.length, 0, `${mc.file} must not fire movement sequences after toggle-off`);
        }
    } finally {
        seqCap.restore();
        globalThis.game._eskieMovementHooks = savedHooksMap;
        globalThis.foundry.utils.fromUuidSync = savedFromUuidSync;
        globalThis.canvas.tokens.controlled = savedControlled;
        globalThis.game.modules = savedModules;
        globalThis.game.user = savedUser;
    }
});
