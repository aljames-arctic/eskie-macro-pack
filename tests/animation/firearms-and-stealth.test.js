import '../setup.js';
import test from 'node:test';
import assert from 'node:assert/strict';

import { effect } from '../../src/animation/effects/index.js';
import { adapter } from '../../src/adapters/index.js';
import { FoundryV13Adapter } from '../../src/adapters/foundry/foundry-v13-adapter.js';
import { FoundryV14Adapter } from '../../src/adapters/foundry/foundry-v14-adapter.js';
import { EMP_BLFX_Registry } from '../../src/adapters/modules/blfx/blfx-module-adapter.js';
import { KNOWN_STANDALONE_MACROS } from '../../src/lib/standalone-macros.js';
import {
    installRecordingSequence,
    assertSequencer431MotionContracts,
    makeToken,
} from '../helpers/motion-contract.js';
import { runStandaloneMacro } from '../helpers/standalone-runner.js';

function countOpacityZero(seq) {
    return seq.sections
        .filter(s => s.type === 'animation')
        .filter(s => s.calls.some(c => c.method === 'opacity' && c.args[0] === 0)).length;
}

test('firearm effects are exported on effect with standard contracts and autorec entries', () => {
    const expected = [
        { key: 'blackPowderBoost', trigger: 'template', menu: 'templatefx', label: 'Black Powder Boost', version: '0.0.1' },
        { key: 'finalShot', trigger: 'ranged-target', menu: 'range', label: 'Final Shot', version: '0.0.1' },
        { key: 'ricochetShot', trigger: 'ranged-target', menu: 'range', label: 'Ricochet Shot', version: '0.0.4' },
        { key: 'shatteringShot', trigger: 'template', menu: 'templatefx', label: 'Shattering Shot', version: '0.0.2' },
    ];

    for (const item of expected) {
        const mod = effect[item.key];
        assert.ok(mod, `effect.${item.key} must exist`);
        assert.equal(typeof mod.create, 'function', `effect.${item.key}.create must be a function`);
        assert.equal(typeof mod.play, 'function', `effect.${item.key}.play must be a function`);
        assert.equal(typeof mod.stop, 'function', `effect.${item.key}.stop must be a function`);
        assert.ok(mod.default_config, `effect.${item.key}.default_config must exist`);
        assert.ok(mod.default_config.sound, `effect.${item.key}.default_config.sound must exist`);
        assert.equal(typeof mod.default_config.sound.enable, 'boolean');

        const aaMenu = adapter.autorec.aa.menu[item.menu];
        const entry = aaMenu.find(e => e.label === item.label);
        assert.ok(entry, `${item.label} must be registered in AA menu '${item.menu}'`);
        assert.equal(entry.metaData.version, item.version);
    }

    for (const macro of ['black-powder-boost.js', 'final-shot.js', 'ricochet-shot.js', 'shattering-shot.js']) {
        assert.ok(KNOWN_STANDALONE_MACROS.includes(macro), `${macro} must be registered in KNOWN_STANDALONE_MACROS`);
    }
});

const TEST_DB_PATHS = [
    'eskie.smoke.06.tan',
    'eskie.smoke.03.tan',
    'eskie.smoke.01.tan',
    'eskie.smoke.token_mask.01.blue',
    'eskie.texture_mask.tile_base.smoke.01',
    'eskie.casting.physical.03.side.one_shot.red',
    'eskie.casting.physical.02.center.one_shot.orange',
    'eskie.velocity.01.white',
    'eskie.damage.critical.01.red',
    'eskie.damage.fire.01.orange',
    'jb2a.muzzle_flash.single.01.yellow',
    'jb2a.energy_strands.in.blue.01',
    'jb2a.cast_generic.ice.01.blue',
    'jb2a.template_line_piercing.generic.01.orange',
    'jb2a.bullet.Snipe.orange',
    'jb2a.bullet.01.orange',
    'jb2a.ranged.01.projectile.01.dark_purple',
    'jb2a.throwable.throw.dynamite.01.orange',
    'jb2a.explosion.01.orange',
    'jb2a.explosion.shrapnel.bomb.01.red',
    'jb2a.explosion.07.purplepink',
    'jb2a.extras.tmfx.outflow.circle.01',
    'jb2a.token_border.circle.static.blue.001',
];

function withAssetModules(extra = []) {
    const origModules = game.modules;
    const origGetPathsUnder = Sequencer.Database.getPathsUnder;
    const mods = new Map([
        ['jb2a_patreon', { id: 'jb2a_patreon', active: true }],
        ['eskie-effects', { id: 'eskie-effects', active: true }],
    ]);
    for (const id of extra) mods.set(id, { id, active: true });
    game.modules = mods;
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

test('blackPowderBoost module uses center-invariant .motion() tracks, ignoreMotion shadow, and same-square no-op guard', async () => {
    const rec = installRecordingSequence();
    const restoreMods = withAssetModules();
    try {
        // Test with Large 2x2 token (center at 200, 200) moving to (500, 200) -> delta { x: 300, y: 0 }
        const largeToken = makeToken('bp1', 100, 100, 30, 2, 2);
        const seq = await effect.blackPowderBoost.create(largeToken, { position: { x: 500, y: 200 } });
        assert.ok(seq, 'blackPowderBoost.create must return a Sequence');
        assertSequencer431MotionContracts(rec.sequences[0], 'blackPowderBoost');

        const motions = rec.sequences[0].sections.filter(s => s.type === 'motion');
        assert.equal(motions.length, 3, 'hop motion + arc/noise motion + persistUntilUpdate travel motion');

        const travelMotion = motions[2];
        const travelMoveBy = travelMotion.calls.find(c => c.method === 'moveBy');
        assert.deepEqual(travelMoveBy.args[0], { x: 300, y: 0 }, 'travel delta must be center-invariant for 2x2 tokens');
        assert.equal(travelMoveBy.args[1].return, false);
        assert.ok(travelMotion.calls.some(c => c.method === 'persistUntilUpdate'));

        // Ground shadow & departure dust anchor via ignoreMotion: true and counter-rotate copySprite
        const effects = rec.sequences[0].sections.filter(s => s.type === 'effect');
        assert.equal(effects[0].calls.find(c => c.method === 'spriteRotation')?.args[0], -30);
        assert.equal(effects[0].calls.find(c => c.method === 'atLocation')?.args[1]?.ignoreMotion, true);
        assert.equal(effects[1].calls.find(c => c.method === 'atLocation')?.args[1]?.ignoreMotion, true);

        // Same-square destination skips persistUntilUpdate and teleportTo to avoid updateToken deadlock
        const sameSqSeq = await effect.blackPowderBoost.create(largeToken, { position: { x: 200, y: 200 } });
        assert.ok(sameSqSeq);
        const seq2 = rec.sequences[1];
        assertSequencer431MotionContracts(seq2, 'blackPowderBoost-same-square');
        const motions2 = seq2.sections.filter(s => s.type === 'motion');
        assert.equal(motions2.length, 2, 'must omit persistUntilUpdate motion when dist < 1');
        assert.equal(motions2.some(m => m.calls.some(c => c.method === 'persistUntilUpdate')), false);
        assert.equal(seq2.sections.some(s => s.type === 'animation'), false);
    } finally {
        restoreMods();
        rec.restore();
    }
});

test('finalShot module uses caster recoil + noise and target shudder .motion() with zero-distance safety', async () => {
    const rec = installRecordingSequence();
    const restoreMods = withAssetModules();
    try {
        const caster = makeToken('fs1', 100, 100);
        const target = makeToken('fs2', 400, 100);

        const seq = await effect.finalShot.create(caster, target);
        assert.ok(seq);
        assertSequencer431MotionContracts(rec.sequences[0], 'finalShot');

        const motions = rec.sequences[0].sections.filter(s => s.type === 'motion');
        assert.equal(motions.length, 2, 'caster recoil motion + target hit shudder motion');

        // Caster moves away from target (negative x direction) with positive noise strengths
        const casterMove = motions[0].calls.find(c => c.method === 'moveBy');
        assert.ok(casterMove.args[0].x < 0, 'recoil must push caster away from target');
        const casterNoise = motions[0].calls.find(c => c.method === 'noise');
        assert.ok(casterNoise.args[0].strength.x > 0 && casterNoise.args[0].strength.y > 0);

        // Target shudders at delay 250
        assert.equal(motions[1].initArgs[0], target);
        assert.equal(motions[1].calls.find(c => c.method === 'delay')?.args[0], 250);
        assert.deepEqual(motions[1].calls.find(c => c.method === 'noise')?.args[0], {
            strength: 12,
            frequency: 20,
            duration: 400,
        });

        // Overlapping tokens (length === 0) must not emit NaN moveBy
        const overlapping = makeToken('fs3', 100, 100);
        const seqOverlap = await effect.finalShot.create(caster, overlapping);
        assert.ok(seqOverlap);
        assertSequencer431MotionContracts(rec.sequences[1], 'finalShot-overlap');
        const overlapCasterMotion = rec.sequences[1].sections.find(s => s.type === 'motion');
        assert.equal(overlapCasterMotion.calls.some(c => c.method === 'moveBy'), false);
    } finally {
        restoreMods();
        rec.restore();
    }
});

test('ricochetShot module chains all bounce segments into a single returned Sequence', async () => {
    const rec = installRecordingSequence();
    const restoreMods = withAssetModules();
    try {
        const caster = makeToken('rs1', 100, 100);
        const target = makeToken('rs2', 500, 100);
        const waypoints = [{ x: 250, y: 300 }, { x: 400, y: 250 }];

        const seq = await effect.ricochetShot.create(caster, target, { positions: waypoints });
        assert.ok(seq);
        assert.equal(rec.sequences.length, 1, 'must build a single returned Sequence');

        const effects = rec.sequences[0].sections.filter(s => s.type === 'effect');
        assert.equal(effects.length, 3, '2 bounce points produce 3 projectile segments');
        assert.equal(effects[0].calls.find(c => c.method === 'atLocation')?.args[0], caster);
        assert.deepEqual(effects[0].calls.find(c => c.method === 'stretchTo')?.args[0], waypoints[0]);
        assert.deepEqual(effects[1].calls.find(c => c.method === 'atLocation')?.args[0], waypoints[0]);
        assert.deepEqual(effects[1].calls.find(c => c.method === 'stretchTo')?.args[0], waypoints[1]);
        assert.deepEqual(effects[2].calls.find(c => c.method === 'atLocation')?.args[0], waypoints[1]);
        assert.equal(effects[2].calls.find(c => c.method === 'stretchTo')?.args[0], target);
        assert.equal(
            rec.sequences[0].sections.some(s => s.type === 'thenDo'),
            false,
            'pre-supplied positions do not spawn or clear markers'
        );
    } finally {
        restoreMods();
        rec.restore();
    }
});

test('ricochetShot supports unbounded and bounded maxBounces with quarter-size numbered local bounce markers hidden immediately on play', async () => {
    const rec = installRecordingSequence();
    const restoreMods = withAssetModules();
    const origCrosshair = Sequencer.Crosshair;
    const origEndEffects = Sequencer.EffectManager.endEffects;
    try {
        assert.equal(effect.ricochetShot.default_config.maxBounces, null, 'maxBounces defaults to null (unbounded)');
        assert.equal(effect.ricochetShot.default_config.showMarkers, true);
        assert.equal(effect.ricochetShot.default_config.markerScale, 0.125, 'markers default to 1/4 of 0.5 scale');

        const caster = makeToken('rsM1', 100, 100);
        const target = makeToken('rsM2', 600, 100);
        const crosshairCalls = [];
        const endedEffects = [];

        Sequencer.EffectManager.endEffects = async (opts) => {
            endedEffects.push(opts);
        };

        // 1. Unbounded mode (maxBounces omitted): selects 3 points until cancelled
        const unboundedClicks = [
            { x: 200, y: 200 },
            { x: 350, y: 150 },
            { x: 450, y: 300 },
            { cancelled: true },
        ];
        let clickIdx = 0;
        Sequencer.Crosshair = {
            show: async (cfg) => {
                crosshairCalls.push(cfg);
                return unboundedClicks[clickIdx++];
            },
        };

        const seq1 = await effect.ricochetShot.create(caster, target);
        assert.ok(seq1);
        assert.equal(crosshairCalls.length, 4, 'unbounded mode loops until right-click/cancel');
        assert.equal(crosshairCalls[0].label.text, 'Ricochet Point 1');
        assert.equal(crosshairCalls[1].label.text, 'Ricochet Point 2');
        assert.equal(crosshairCalls[2].label.text, 'Ricochet Point 3');
        assert.equal(crosshairCalls[3].label.text, 'Ricochet Point 4');

        // 3 numbered local markers (at 0.125 scale, fontSize 20) + 1 returned projectile Sequence
        assert.equal(rec.sequences.length, 4);
        for (let i = 0; i < 3; i++) {
            const markerEff = rec.sequences[i].sections[0];
            assert.equal(markerEff.calls.find(c => c.method === 'name')?.args[0], `RicochetShotMarker${i + 1}`);
            const textCall = markerEff.calls.find(c => c.method === 'text');
            assert.equal(textCall?.args[0], `${i + 1}`);
            assert.equal(textCall?.args[1]?.fontSize, 20);
            assert.equal(textCall?.args[1]?.strokeThickness, 1);
            assert.equal(markerEff.calls.find(c => c.method === 'scale')?.args[0], 0.125);
            assert.equal(markerEff.calls.some(c => c.method === 'locally'), true);
            assert.equal(markerEff.calls.some(c => c.method === 'persist'), true);
        }

        const shotSeq = rec.sequences[3];
        assert.equal(shotSeq.sections[0].type, 'thenDo', 'first sequence step hides all bounce markers immediately');
        const shotEffects = shotSeq.sections.filter(s => s.type === 'effect');
        assert.equal(shotEffects.length, 4, '3 bounce points produce 4 projectile segments');
        const clearCallbacks = shotSeq.sections.filter(s => s.type === 'thenDo');
        assert.equal(clearCallbacks.length, 1, 'single immediate cleanup callback runs at sequence start');
        await clearCallbacks[0].initArgs[0]();
        assert.deepEqual(endedEffects, [{ name: 'RicochetShotMarker*' }]);

        // 2. Bounded mode (maxBounces: 2): stops automatically at 2 clicks
        crosshairCalls.length = 0;
        const seqStartIdx = rec.sequences.length;
        const boundedClicks = [
            { x: 220, y: 180 },
            { x: 380, y: 240 },
            { x: 500, y: 300 },
        ];
        clickIdx = 0;
        Sequencer.Crosshair = {
            show: async (cfg) => {
                crosshairCalls.push(cfg);
                return boundedClicks[clickIdx++];
            },
        };

        const seq2 = await effect.ricochetShot.create(caster, target, { maxBounces: 2 });
        assert.ok(seq2);
        assert.equal(crosshairCalls.length, 2, 'bounded mode stops at maxBounces without prompting again');
        assert.equal(crosshairCalls[0].label.text, 'Ricochet Point 1/2');
        assert.equal(crosshairCalls[1].label.text, 'Ricochet Point 2/2');
        const boundedShot = rec.sequences[seqStartIdx + 2];
        assert.equal(boundedShot.sections[0].type, 'thenDo');
        assert.equal(boundedShot.sections.filter(s => s.type === 'effect').length, 3);

        // 3. maxBounces: 0 skips crosshair entirely and fires direct shot
        crosshairCalls.length = 0;
        const directStartIdx = rec.sequences.length;
        const seq3 = await effect.ricochetShot.create(caster, target, { maxBounces: 0 });
        assert.ok(seq3);
        assert.equal(crosshairCalls.length, 0);
        assert.equal(rec.sequences[directStartIdx].sections.filter(s => s.type === 'effect').length, 1);

        // 4. stop() clears lingering markers
        endedEffects.length = 0;
        await effect.ricochetShot.stop(caster, target);
        assert.deepEqual(endedEffects, [{ name: 'RicochetShotMarker*' }]);
    } finally {
        Sequencer.Crosshair = origCrosshair;
        Sequencer.EffectManager.endEffects = origEndEffects;
        restoreMods();
        rec.restore();
    }
});

test('shatteringShot module auto-adjusts blast size for AA/BLFX templates (V13/V14), D&D 5e items, and shudders targets via .motion()', async () => {
    const rec = installRecordingSequence();
    const restoreMods = withAssetModules();
    const origFoundry = adapter.foundry;
    const origCrosshair = Sequencer.Crosshair;
    const origEskie = globalThis.eskie;
    try {
        assert.equal(effect.shatteringShot.default_config.radius, null, 'radius defaults to null for auto-sizing');

        const caster = makeToken('ss1', 100, 100);
        const target1 = makeToken('ss2', 400, 100);
        const target2 = makeToken('ss3', 450, 150);
        const getExplosionSizes = (seq) => seq.sections
            .filter(s => s.type === 'effect')
            .map(s => s.calls.find(c => c.method === 'size')?.args[0])
            .filter(v => v !== undefined);

        // 1. V13 circle MeasuredTemplateDocument (20ft radius -> 8 grid unit diameter, exact center at 400, 200)
        adapter.foundry = new FoundryV13Adapter();
        const v13Circle = { t: 'circle', x: 400, y: 200, distance: 20 };
        const seq = await effect.shatteringShot.create(caster, {
            template: v13Circle,
            targets: [target1, target2],
        });
        assert.ok(seq);
        assertSequencer431MotionContracts(rec.sequences[0], 'shatteringShot');

        const motions = rec.sequences[0].sections.filter(s => s.type === 'motion');
        assert.equal(motions.length, 2, 'each affected target receives a hit shudder motion');
        assert.equal(motions[0].initArgs[0], target1);
        assert.equal(motions[1].initArgs[0], target2);
        assert.deepEqual(getExplosionSizes(rec.sequences[0]), [8, 8, 8]);
        const blastLocation = rec.sequences[0].sections
            .filter(s => s.type === 'effect')[3]
            .calls.find(c => c.method === 'atLocation')?.args[0];
        assert.deepEqual(blastLocation.center, { x: 400, y: 200 }, 'circle blast must center on template (x, y)');

        // 2. V13 MeasuredTemplate PlaceableObject (distance on .document) + unsynced legacy config.radius = 15
        const v13Placeable = { document: { t: 'circle', x: 350, y: 250, distance: 10 } };
        await effect.shatteringShot.create(caster, { template: v13Placeable, radius: 15 });
        assert.deepEqual(getExplosionSizes(rec.sequences[1]), [4, 4, 4], 'template radius (10ft -> 4u) overrides stale radius');

        // 3. V13 rectangular/cube MeasuredTemplate (20ft cube has diagonal distance ~28.28 -> 4 grid unit diameter)
        const v13Cube = { t: 'rect', x: 300, y: 300, direction: 45, distance: Math.hypot(20, 20) };
        await effect.shatteringShot.create(caster, { template: v13Cube });
        assert.deepEqual(getExplosionSizes(rec.sequences[2]).map(v => Math.round(v)), [4, 4, 4]);

        // 4. V14 RegionDocument (600px circle on 100px/5ft grid -> 30ft radius -> 12 grid unit diameter)
        adapter.foundry = new FoundryV14Adapter();
        const v14Region = {
            documentName: 'Region',
            shapes: [{ type: 'circle', x: 500, y: 500, radius: 600 }],
        };
        await effect.shatteringShot.create(caster, { template: v14Region });
        assert.deepEqual(getExplosionSizes(rec.sequences[3]), [12, 12, 12]);

        // 5. AA item/activity metadata when no template is placed yet (25ft sphere -> 10 grid unit diameter)
        const crosshairConfigs = [];
        Sequencer.Crosshair = {
            show: async (cfg) => {
                crosshairConfigs.push(cfg);
                return { x: 450, y: 250 };
            },
        };
        await effect.shatteringShot.create(caster, {
            info: {
                item: {
                    system: {
                        activities: [{ target: { template: { type: 'sphere', size: 25 } } }],
                    },
                },
            },
        });
        assert.equal(crosshairConfigs[0].distance, 25);
        assert.deepEqual(getExplosionSizes(rec.sequences[4]), [10, 10, 10]);

        // 6. BLFX createTemplate generated macro command with templateDocument & V14 regionDocument
        const blfxEntry = EMP_BLFX_Registry.dnd5e['shattering-shot']?.default?.createTemplate;
        assert.ok(blfxEntry, 'shatteringShot must be registered in BLFX createTemplate');
        const AsyncFn = Object.getPrototypeOf(async function () {}).constructor;
        globalThis.eskie = { effect };

        adapter.foundry = new FoundryV13Adapter();
        const runBlfxV13 = new AsyncFn('sourceToken', 'templateDocument', 'targetTokens', blfxEntry.animationData.command);
        await runBlfxV13(caster, { t: 'circle', x: 400, y: 200, distance: 25 }, [target1]);
        assert.deepEqual(getExplosionSizes(rec.sequences[5]), [10, 10, 10]);

        adapter.foundry = new FoundryV14Adapter();
        const runBlfxV14 = new AsyncFn('sourceToken', 'regionDocument', 'targetTokens', blfxEntry.animationData.command);
        await runBlfxV14(caster, { documentName: 'Region', shapes: [{ type: 'circle', x: 400, y: 200, radius: 400 }] }, [target1]);
        assert.deepEqual(getExplosionSizes(rec.sequences[6]), [8, 8, 8]);
    } finally {
        adapter.foundry = origFoundry;
        Sequencer.Crosshair = origCrosshair;
        globalThis.eskie = origEskie;
        restoreMods();
        rec.restore();
    }
});

test('hitTheDirt upgraded to 9/21/2026 tan dirt smoke, directional +/-90 dive rotation, and directional destroy()', async () => {
    const rec = installRecordingSequence();
    const restoreMods = withAssetModules();
    try {
        // Dive LEFT (token center x=450 -> target x=150): must rotate -90
        const token = makeToken('htdLeft', 400, 100, 0);
        const mockTemplate = { x: 150, y: 150, distance: 0 };

        await effect.hitTheDirt.create(token, { template: mockTemplate });
        assertSequencer431MotionContracts(rec.sequences[0], 'hitTheDirt-left');

        const motion = rec.sequences[0].sections.find(s => s.type === 'motion');
        assert.equal(motion.calls.find(c => c.method === 'rotateBy')?.args[0], -90);

        const anim = rec.sequences[0].sections.find(s => s.type === 'animation');
        assert.equal(anim.calls.find(c => c.method === 'rotate')?.args[0], -90);

        // Verify updated tan smoke assets
        const effectFiles = rec.sequences[0].sections
            .filter(s => s.type === 'effect')
            .map(s => s.calls.find(c => c.method === 'file')?.args[0])
            .filter(Boolean);
        assert.ok(effectFiles.some(f => f.includes('eskie.smoke.03.tan')), 'departure smoke must use eskie.smoke.03.tan');
        assert.ok(effectFiles.some(f => f.includes('eskie.smoke.01.tan')), 'landing smoke must use eskie.smoke.01.tan');

        // destroy() restores the exact directional delta (-(-90) = +90)
        token.document.rotation = -90;
        effect.hitTheDirt.destroy(token);
        const restoreAnim = rec.sequences[1].sections.find(s => s.type === 'animation');
        assert.equal(restoreAnim.calls.find(c => c.method === 'rotate')?.args[0], 0);

        // Autorec version bumped to 0.0.2
        const entry = adapter.autorec.aa.menu.templatefx.find(e => e.label === 'Hit the Dirt');
        assert.equal(entry.metaData.version, '0.0.2');
    } finally {
        restoreMods();
        rec.restore();
    }
});

test('ghostWalk uses split non-persistent + persistent outflow auras, eskie smoke dissolve, and fadeIn(1000) stop', async () => {
    const rec = installRecordingSequence();
    const restoreMods = withAssetModules();
    try {
        const token = makeToken('gw1', 100, 100, 15);
        token.document.update = async () => {};

        const seq = await effect.ghostWalk.create(token);
        assert.ok(seq);

        const effects = rec.sequences[0].sections.filter(s => s.type === 'effect');
        const outflows = effects.filter(e => {
            const file = e.calls.find(c => c.method === 'file')?.args[0] ?? '';
            return file.includes('outflow.circle.01');
        });
        assert.equal(outflows.length, 2, 'must split initial 5000ms pulse and persistent aura into 2 outflow layers');
        assert.equal(outflows[0].calls.some(c => c.method === 'duration'), true);
        assert.equal(outflows[0].calls.some(c => c.method === 'persist'), false);
        assert.equal(outflows[1].calls.some(c => c.method === 'duration'), false);
        assert.equal(outflows[1].calls.some(c => c.method === 'persist'), true);

        const smokeDissolve = effects.find(e => (e.calls.find(c => c.method === 'file')?.args[0] ?? '').includes('eskie.smoke.token_mask.01.blue'));
        assert.ok(smokeDissolve, 'fallback dissolve must use eskie.smoke.token_mask.01.blue with hue -50');

        // stop() fades token back in smoothly over 1000ms
        await effect.ghostWalk.stop(token);
        const stopAnim = rec.sequences[1].sections.find(s => s.type === 'animation');
        assert.equal(stopAnim.calls.find(c => c.method === 'fadeIn')?.args[0], 1000);

        // Autorec version bumped to 0.0.2
        const entry = adapter.autorec.aa.menu.ontoken.find(e => e.label === 'Ghost Walk');
        assert.equal(entry.metaData.version, '0.0.2');

        // When mask dependencies are active, delegates dissolve to smokeMask (adds thenDo socketed mask sequence instead of fallback overlay)
        restoreMods();
        const restoreWithMask = withAssetModules(['monks-active-tiles', 'token-attacher']);
        try {
            const maskSeq = await effect.ghostWalk.create(token);
            assert.ok(maskSeq);
            const maskedEffects = rec.sequences[2].sections.filter(s => s.type === 'effect');
            const fallbackOverlay = maskedEffects.find(e => (e.calls.find(c => c.method === 'file')?.args[0] ?? '').includes('eskie.smoke.token_mask.01.blue'));
            assert.equal(fallbackOverlay, undefined, 'when mask deps are active, must delegate to smokeMask instead of unmasked overlay');
            const thenDos = rec.sequences[2].sections.filter(s => s.type === 'thenDo');
            assert.ok(thenDos.length >= 2, 'must include light update thenDo and smokeMask coordinated play thenDo');
        } finally {
            restoreWithMask();
        }
    } finally {
        restoreMods();
        rec.restore();
    }
});

test('standalone firearm and stealth macros pass Sequencer 4.3.1 motion & toggle contracts', async () => {
    // 1. black-powder-boost.js
    const bpRes = await runStandaloneMacro('black-powder-boost.js', { crosshairResult: { x: 450, y: 150 } });
    assert.equal(bpRes.sequences.length, 1);
    assert.equal(countOpacityZero(bpRes.sequences[0]), 0);
    assert.equal(bpRes.sequences[0].sections.filter(s => s.type === 'motion').length, 3);

    // 2. final-shot.js
    const fsRes = await runStandaloneMacro('final-shot.js');
    assert.equal(fsRes.sequences.length, 1);
    assert.equal(fsRes.sequences[0].sections.filter(s => s.type === 'motion').length, 2);

    // 3. ricochet-shot.js (unbounded default: 2 clicks + cancel -> 2 quarter-size numbered markers + immediate hide + 3 projectile segments)
    const rsRes = await runStandaloneMacro('ricochet-shot.js', {
        crosshairResults: [{ x: 250, y: 250 }, { x: 380, y: 200 }],
        runThenDo: true,
    });
    assert.equal(rsRes.sequences.length, 3, '2 numbered marker sequences + 1 projectile sequence');
    assert.equal(rsRes.sequences[0].sections[0].calls.find(c => c.method === 'text')?.args[0], '1');
    assert.equal(rsRes.sequences[0].sections[0].calls.find(c => c.method === 'text')?.args[1]?.fontSize, 20);
    assert.equal(rsRes.sequences[0].sections[0].calls.find(c => c.method === 'text')?.args[1]?.strokeThickness, 1);
    assert.equal(rsRes.sequences[1].sections[0].calls.find(c => c.method === 'text')?.args[0], '2');
    assert.equal(rsRes.sequences[0].sections[0].calls.find(c => c.method === 'scale')?.args[0], 0.125);
    assert.equal(rsRes.sequences[0].sections[0].calls.some(c => c.method === 'locally'), true);
    assert.equal(rsRes.sequences[2].sections[0].type, 'thenDo', 'hides markers immediately when animation starts');
    assert.equal(rsRes.sequences[2].sections.filter(s => s.type === 'effect').length, 3);
    assert.deepEqual(rsRes.effectEnds, [{ name: 'RicochetShotMarker*' }]);

    // 3b. ricochet-shot.js with bounded scope.maxBounces = 1 stops after 1 click
    const rsBounded = await runStandaloneMacro('ricochet-shot.js', {
        crosshairResults: [{ x: 250, y: 250 }, { x: 380, y: 200 }],
        scope: { maxBounces: 1 },
        runThenDo: true,
    });
    assert.equal(rsBounded.sequences.length, 2, '1 numbered marker sequence + 1 projectile sequence');
    assert.equal(rsBounded.sequences[1].sections[0].type, 'thenDo');
    assert.equal(rsBounded.sequences[1].sections.filter(s => s.type === 'effect').length, 2);
    assert.deepEqual(rsBounded.effectEnds, [{ name: 'RicochetShotMarker*' }]);

    // 4. shattering-shot.js (default crosshair 15ft -> 6u, V13 template 25ft -> 10u, V14 region 400px -> 8u, item 20ft -> 8u)
    const getSizes = (seq) => seq.sections
        .filter(s => s.type === 'effect')
        .map(s => s.calls.find(c => c.method === 'size')?.args[0])
        .filter(v => v !== undefined);
    const ssRes = await runStandaloneMacro('shattering-shot.js', {
        crosshairResult: { x: 400, y: 150 },
        targets: [makeToken('t1', 350, 100), makeToken('t2', 450, 100)],
    });
    assert.equal(ssRes.sequences.length, 1);
    assert.equal(ssRes.sequences[0].sections.filter(s => s.type === 'motion').length, 2);
    assert.deepEqual(getSizes(ssRes.sequences[0]), [6, 6, 6]);

    const ssV13Template = await runStandaloneMacro('shattering-shot.js', {
        scope: { template: { t: 'circle', x: 400, y: 200, distance: 25 } },
    });
    assert.deepEqual(getSizes(ssV13Template.sequences[0]), [10, 10, 10]);

    const ssV14Region = await runStandaloneMacro('shattering-shot.js', {
        scope: { template: { documentName: 'Region', shapes: [{ type: 'circle', x: 400, y: 200, radius: 400 }] } },
    });
    assert.deepEqual(getSizes(ssV14Region.sequences[0]), [8, 8, 8]);

    const ssItem = await runStandaloneMacro('shattering-shot.js', {
        crosshairResult: { x: 400, y: 200 },
        scope: { item: { system: { activities: [{ target: { template: { type: 'sphere', size: 20 } } }] } } },
    });
    assert.deepEqual(getSizes(ssItem.sequences[0]), [8, 8, 8]);

    // 5. ghost-walk.js (start + toggle-off)
    const gwTok = makeToken('gwStand', 100, 100);
    gwTok.document.update = async () => {};
    const gwStart = await runStandaloneMacro('ghost-walk.js', { controlled: [gwTok] });
    assert.equal(gwStart.sequences.length, 1);
    const gwOutflows = gwStart.sequences[0].sections.filter(
        s => s.type === 'effect' && (s.calls.find(c => c.method === 'file')?.args[0] ?? '').includes('outflow.circle.01')
    );
    assert.equal(gwOutflows.length, 2);
    const gwToggle = await runStandaloneMacro('ghost-walk.js', { controlled: [gwTok], activeEffects: [{ id: 'gw-active' }] });
    assert.ok(gwToggle.effectEnds.length >= 1);
    assert.equal(gwToggle.sequences[0].sections.find(s => s.type === 'animation')?.calls.find(c => c.method === 'fadeIn')?.args[0], 1000);

    // 6. hit-the-dirt.js (dive left -> -90 rotation + tan smoke)
    const htdLeft = await runStandaloneMacro('hit-the-dirt.js', {
        controlled: [makeToken('cLeft', 400, 100)],
        crosshairResult: { x: 150, y: 150 },
    });
    assert.equal(htdLeft.sequences.length, 1);
    assert.equal(htdLeft.sequences[0].sections.find(s => s.type === 'motion')?.calls.find(c => c.method === 'rotateBy')?.args[0], -90);
});
