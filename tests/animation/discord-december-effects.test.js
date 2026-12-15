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
import { MODULE_ID } from '../../src/lib/constants.js';
import { KNOWN_STANDALONE_MACROS } from '../../src/lib/standalone-macros.js';
import {
    installRecordingSequence,
    assertSequencer431MotionContracts,
    makeToken,
} from '../helpers/motion-contract.js';
import { runStandaloneMacro } from '../helpers/standalone-runner.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

const TEST_DB_PATHS = [
    'eskie.environment.water.ripples.floating.03.white',
    'eskie.casting.arcane.01.center.one_shot.purple',
    'eskie.casting.arcane.01.side.one_shot.purple',
    'eskie.casting.arcane.01.side.one_shot.red',
    'eskie.casting.arcane.01.side.loop.purple',
    'eskie.casting.arcane.02.side.one_shot.purple',
    'eskie.casting.arcane.02.side.loop.purple',
    'eskie.casting.physical.02.center.one_shot.red',
    'eskie.casting.nature.02.center.one_shot.orange',
    'eskie.casting.nature.02.center.one_shot.green',
    'eskie.casting.nature.02.side.one_shot.green',
    'eskie.casting.nature.02.center.one_shot.yellow',
    'eskie.casting.nature.02.center.one_shot.white',
    'eskie.objects.biological.tentacle.circle.01.shadow.black',
    'eskie.damage.necrotic.01.black',
    'eskie.damage.force.01.lightpurple',
    'eskie.damage.fire.01.orange',
    'eskie.damage.radiant.01.yellow',
    'eskie.aura.token.generic.01.black',
    'eskie.aura.token.generic.01.redorange',
    'eskie.aura.token.ribbon.02.red',
    'eskie.aura.twilight.03.black',
    'eskie.symbol.eye.01.purple',
    'eskie.buff.loop.simple.blue',
    'eskie.environment.portal.tear.01.center.one_shot.full.purple',
    'eskie.void.01.purple',
    'eskie.star.03.purple',
    'eskie.smoke.07.white',
    'eskie.pulse.energy.02.fast.orange',
    'eskie.nature.leaves.particle.01.orangeyellow',
    'eskie.nature.leaves.particle.01.greenpink',
    'eskie.nature.leaves.particle.01.yellow',
    'eskie.nature.flower.particle.01.white',
    'eskie.nature.leaves.token_mask.01.orangeyellow',
    'eskie.nature.leaves.token_mask.01_reversed.orangeyellow',
    'eskie.nature.leaves.token_mask.01.greenpink',
    'eskie.nature.leaves.token_mask.01_reversed.greenpink',
    'eskie.nature.leaves.token_mask.01.yellow',
    'eskie.nature.leaves.token_mask.01_reversed.yellow',
    'eskie.nature.flower.token_mask.01.white',
    'eskie.nature.flower.token_mask.01_reversed.white',
    'eskie.texture_mask.tile_base.leaves.01',
    'eskie.texture_mask.tile_base.leaves.01_reversed',
    'eskie.texture_mask.tile_base.flower.01',
    'eskie.texture_mask.tile_base.flower.01_reversed',
    'jb2a.eldritch_blast.purple',
    'jb2a.arms_of_hadar.dark_purple',
    'jb2a.ward.rune.dark_purple.01',
    'jb2a.extras.tmfx.outflow.circle.01',
    'jb2a.extras.tmfx.outflow.circle.04',
    'jb2a.extras.tmfx.inpulse.circle.04.normal',
    'jb2a.extras.tmfx.inflow.circle.04',
    'jb2a.extras.tmfx.border.circle.inpulse.01.fast',
    'jb2a.extras.tmfx.border.circle.outpulse.01.fast',
    'jb2a.particles.outward.purple.01.02',
    'jb2a.impact.ground_crack.dark_red.02',
    'jb2a.impact.004.dark_purple',
    'jb2a.aura_themed.01.inward.loop.metal.01.grey',
    'jb2a.aura_themed.01.orbit.loop.nature.01.green',
    'jb2a.aura_themed.01.orbit.loop.cold.01.blue',
    'jb2a.shatter.dark_red',
    'jb2a.impact_themed.heart.02.pink',
    'jb2a.misty_step.02.green',
    'jb2a.misty_step.02.yellow',
    'jb2a.misty_step.02.blue',
    'jb2a.impact.frost.blue.01',
    'jb2a.toll_the_dead.blue.skull_smoke',
    'jb2a.template_circle.symbol.out_flow.heart.pink',
    'jb2a.cast_generic.fire.01.orange',
    'blfx.spell.impact.flash.color4',
    'blfx.misc.enchantment.4.heart_beat1.color3',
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

function getFiles(seq) {
    return seq.sections
        .filter((s) => s.type === 'effect')
        .map((s) => s.calls.find((c) => c.method === 'file')?.args[0])
        .filter(Boolean);
}

test('all discord-december effects export standard contracts, autorec registrations, version bumps, and valid standalone macros', () => {
    const expectedModules = [
        { mod: effect.armsOfHadar, name: 'armsOfHadar', versioned: true, autorec: [{ menu: 'templatefx', label: 'Arms of Hadar', version: '1.0.0' }] },
        { mod: effect.armsOfHadar.v1, name: 'armsOfHadar.v1', autorec: [] },
        { mod: effect.armsOfHadar.v2, name: 'armsOfHadar.v2', autorec: [] },
        { mod: effect.hex.cast, name: 'hex.cast', autorec: [{ menu: 'aefx', label: 'Hexed', version: '0.0.2' }] },
        { mod: effect.hex.damage, name: 'hex.damage', autorec: [{ menu: 'range', label: 'Hex (Damage)', version: '0.0.1' }] },
        { mod: effect.eldritchBlast, name: 'eldritchBlast', autorec: [{ menu: 'range', label: 'Eldritch Blast', version: '0.0.1' }] },
        { mod: effect.hellishRebuke, name: 'hellishRebuke', autorec: [{ menu: 'range', label: 'Hellish Rebuke', version: '0.0.1' }] },
        { mod: effect.gravityFissure, name: 'gravityFissure', autorec: [{ menu: 'templatefx', label: 'Gravity Fissure', version: '0.0.1' }] },
        { mod: effect.gravitySinkhole, name: 'gravitySinkhole', autorec: [{ menu: 'templatefx', label: 'Gravity Sinkhole', version: '0.0.1' }] },
        {
            mod: effect.ravenousVoid,
            name: 'ravenousVoid',
            autorec: [
                { menu: 'templatefx', label: 'Ravenous Void', version: '0.0.1' },
                { menu: 'aefx', label: 'Concentrating: Ravenous Void', version: '0.0.1' },
            ],
        },
        { mod: effect.feyStep, name: 'feyStep', autorec: [{ menu: 'templatefx', label: 'Fey Step', version: '0.0.1' }] },
        { mod: effect.feyStep.autumn, name: 'feyStep.autumn', autorec: [{ menu: 'templatefx', label: 'Fey Step (Autumn)', version: '0.0.1' }] },
        { mod: effect.feyStep.spring, name: 'feyStep.spring', autorec: [{ menu: 'templatefx', label: 'Fey Step (Spring)', version: '0.0.1' }] },
        { mod: effect.feyStep.summer, name: 'feyStep.summer', autorec: [{ menu: 'templatefx', label: 'Fey Step (Summer)', version: '0.0.1' }] },
        { mod: effect.feyStep.winter, name: 'feyStep.winter', autorec: [{ menu: 'templatefx', label: 'Fey Step (Winter)', version: '0.0.1' }] },
    ];

    for (const item of expectedModules) {
        assert.ok(item.mod, `${item.name} must be exported`);
        assert.equal(typeof item.mod.create, 'function', `${item.name}.create must be a function`);
        assert.equal(typeof item.mod.play, 'function', `${item.name}.play must be a function`);
        assert.equal(typeof item.mod.stop, 'function', `${item.name}.stop must be a function`);
        assert.ok(item.mod.default_config, `${item.name}.default_config must exist`);
        if (item.versioned) {
            assert.equal(item.mod.default_config.version, 2, `${item.name}.default_config.version must default to 2`);
            assert.ok(item.mod.default_config.config_v1?.sound, `${item.name} config_v1 must have sound`);
            assert.ok(item.mod.default_config.config_v2?.sound, `${item.name} config_v2 must have sound`);
        } else {
            assert.ok(item.mod.default_config.sound, `${item.name}.default_config.sound must exist`);
            assert.equal(typeof item.mod.default_config.sound.enable, 'boolean');
        }

        for (const reg of item.autorec) {
            const menuEntries = adapter.autorec.aa.menu[reg.menu] ?? [];
            const entry = menuEntries.find((e) => e.label === reg.label);
            assert.ok(entry, `${reg.label} must be registered in AA menu '${reg.menu}'`);
            assert.equal(entry.metaData.version, reg.version, `${reg.label} version mismatch`);
        }
    }

    const expectedMacros = [
        'arms-of-hadar.js',
        'eldritch-blast.js',
        'fey-step-autumn.js',
        'fey-step-spring.js',
        'fey-step-summer.js',
        'fey-step-winter.js',
        'gravity-fissure.js',
        'gravity-sinkhole.js',
        'hellish-rebuke.js',
        'hex-damage.js',
        'hex.js',
        'ravenous-void.js',
    ];

    const standaloneDir = path.join(rootDir, 'src/standalone-macros');
    for (const macro of expectedMacros) {
        assert.ok(KNOWN_STANDALONE_MACROS.includes(macro), `${macro} must be in KNOWN_STANDALONE_MACROS`);
        const filePath = path.join(standaloneDir, macro);
        assert.ok(fs.existsSync(filePath), `${macro} must exist`);
        const source = fs.readFileSync(filePath, 'utf8');
        assert.doesNotThrow(() => {
            new vm.Script(`(async () => {\n${source}\n})()`, { filename: macro });
        }, `Syntax error in ${macro}`);
        assert.equal(source.includes('CALLBACKS'), false, `${macro} must not embed manual crosshair callbacks`);
    }
});

test('armsOfHadar splits v1 (classic knockback) and v2 (December shadow tentacles) like rage/mirrorImage', async () => {
    const restoreAssets = withAssetModules();
    const rec = installRecordingSequence();
    try {
        const caster = makeToken('aoh1', 100, 100, 0, 1, 1);
        const enemy1 = makeToken('aoh2', 200, 100, 30);
        const enemy2 = makeToken('aoh3', 100, 200, 120);

        // Default (v2) plays December shadow ripples, arcane sigil, tentacles, and per-target necrotic hits
        const seqV2 = await effect.armsOfHadar.create(caster, { targets: [caster, enemy1, enemy2], excludeSelf: true });
        assert.ok(seqV2);

        assert.deepEqual(getFiles(seqV2), [
            'eskie.environment.water.ripples.floating.03.white',
            'eskie.casting.arcane.01.center.one_shot.purple',
            'eskie.environment.water.ripples.floating.03.white',
            'eskie.objects.biological.tentacle.circle.01.shadow.black',
            'eskie.damage.necrotic.01.black',
            'eskie.damage.necrotic.01.black',
        ]);

        const copies = seqV2.sections.filter((s) => s.type === 'effect' && s.calls.some((c) => c.method === 'copySprite'));
        assert.equal(copies.length, 2, 'caster excluded when excludeSelf is true');
        assert.equal(copies[0].calls.find((c) => c.method === 'spriteRotation')?.args[0], -30);
        assert.equal(copies[1].calls.find((c) => c.method === 'spriteRotation')?.args[0], -120);

        // Version 1 plays classic JB2A sequence with per-target knockback .motion()
        const seqV1 = await effect.armsOfHadar.create(caster, { version: 1, targets: [enemy1] });
        assert.ok(seqV1);
        assert.ok(getFiles(seqV1).includes('jb2a.arms_of_hadar.dark_purple'));
        assert.equal(seqV1.sections.some((s) => s.type === 'thenDo'), true);

        // Invalid version returns null cleanly
        assert.equal(await effect.armsOfHadar.create(caster, { version: 99 }), null);
    } finally {
        rec.restore();
        restoreAssets();
    }
});

test('hex.cast and hex.damage implement December revisions with duration/persist support and multi-target hits', async () => {
    const restoreAssets = withAssetModules();
    const rec = installRecordingSequence();
    const origEnd = Sequencer.EffectManager.endEffects;
    const ended = [];
    Sequencer.EffectManager.endEffects = async (opts) => { ended.push(opts); };

    try {
        const caster = makeToken('hx0', 100, 100);
        const t1 = makeToken('hx1', 300, 100, 45);
        const t2 = makeToken('hx2', 300, 200, 135);

        const castSeq = await effect.hex.cast.create(t1);
        assert.ok(castSeq);
        assert.deepEqual(getFiles(castSeq), [
            'eskie.aura.token.generic.01.black',
            'eskie.symbol.eye.01.purple',
            'jb2a.ward.rune.dark_purple.01',
            'jb2a.extras.tmfx.outflow.circle.04',
        ]);
        const runeSec = castSeq.sections.filter((s) => s.type === 'effect')[2];
        assert.equal(runeSec.calls.find((c) => c.method === 'duration')?.args[0], 3500);

        const persistCast = await effect.hex.cast.create(t1, { duration: -1 });
        const persistRune = persistCast.sections.filter((s) => s.type === 'effect')[2];
        assert.equal(persistRune.calls.some((c) => c.method === 'persist'), true);

        await effect.hex.cast.stop(t1);
        assert.deepEqual(ended, [{ name: 'hex', object: t1 }]);

        const dmgSeq = await effect.hex.damage.create(caster, [t1, t2]);
        assert.ok(dmgSeq);
        assert.equal(getFiles(dmgSeq).filter((f) => f === 'eskie.damage.necrotic.01.black').length, 2);
        const copies = dmgSeq.sections.filter((s) => s.type === 'effect' && s.calls.some((c) => c.method === 'copySprite'));
        assert.equal(copies.length, 2);
        assert.equal(copies[0].calls.find((c) => c.method === 'spriteRotation')?.args[0], -45);
        assert.equal(copies[1].calls.find((c) => c.method === 'spriteRotation')?.args[0], -135);
    } finally {
        Sequencer.EffectManager.endEffects = origEnd;
        rec.restore();
        restoreAssets();
    }
});

test('eldritchBlast and hellishRebuke fire concurrent multi-target sequences with counter-rotated shudders', async () => {
    const restoreAssets = withAssetModules();
    const rec = installRecordingSequence();
    try {
        const caster = makeToken('wl0', 100, 100);
        const t1 = makeToken('wl1', 400, 100, 60);
        const t2 = makeToken('wl2', 400, 200, 150);

        const ebSeq = await effect.eldritchBlast.create(caster, [t1, t2]);
        assert.ok(ebSeq);
        const ebFiles = getFiles(ebSeq);
        assert.equal(ebFiles.filter((f) => f === 'eskie.casting.arcane.01.side.one_shot.purple').length, 2);
        assert.equal(ebFiles.filter((f) => f === 'jb2a.eldritch_blast.purple').length, 2);
        assert.equal(ebFiles.filter((f) => f === 'eskie.damage.force.01.lightpurple').length, 2);
        assert.equal(ebFiles.filter((f) => f === 'eskie.objects.biological.tentacle.circle.01.shadow.black').length, 2);
        const ebCopies = ebSeq.sections.filter((s) => s.type === 'effect' && s.calls.some((c) => c.method === 'copySprite'));
        assert.equal(ebCopies.length, 2);
        assert.equal(ebCopies[0].calls.find((c) => c.method === 'spriteRotation')?.args[0], -60);
        assert.equal(ebCopies[1].calls.find((c) => c.method === 'spriteRotation')?.args[0], -150);

        const hrSeq = await effect.hellishRebuke.create(caster, [t1, t2]);
        assert.ok(hrSeq);
        const hrFiles = getFiles(hrSeq);
        assert.equal(hrFiles.filter((f) => f === 'eskie.casting.arcane.01.side.one_shot.red').length, 2);
        assert.equal(hrFiles.filter((f) => f === 'eskie.casting.physical.02.center.one_shot.red').length, 2);
        assert.equal(hrFiles.filter((f) => f === 'eskie.aura.token.generic.01.redorange').length, 2);
        assert.equal(hrFiles.filter((f) => f === 'eskie.aura.token.ribbon.02.red').length, 2);
        assert.equal(hrFiles.filter((f) => f === 'eskie.damage.fire.01.orange').length, 2);
        const hrCopies = hrSeq.sections.filter((s) => s.type === 'effect' && s.calls.some((c) => c.method === 'copySprite'));
        assert.equal(hrCopies.length, 2);
        assert.equal(hrCopies[0].calls.find((c) => c.method === 'spriteRotation')?.args[0], -60);
        assert.equal(hrCopies[1].calls.find((c) => c.method === 'spriteRotation')?.args[0], -150);
    } finally {
        rec.restore();
        restoreAssets();
    }
});

test('gravityFissure samples ray spaces, filters out-of-range targets, pulls via .motion() + teleportTo, and guards trap proxies', async () => {
    const restoreAssets = withAssetModules();
    const rec = installRecordingSequence();
    try {
        const caster = makeToken('gf0', 100, 100);
        // Ray along y = 150 from x = 150 to x = 1150 (100ft / 10 squares East)
        const mockTemplate = {
            document: { t: 'ray', x: 150, y: 150, distance: 50, direction: 0, width: 5 },
        };
        // tNear is 1 square below the ray (center 350, 250 -> distance 100px <= 200px) -> pulled to (350, 150)
        const tNear = makeToken('gfNear', 300, 200, 25);
        // tOnRay is already centered on the ray (center 550, 150 -> distance 0) -> no-op motion skipped
        const tOnRay = makeToken('gfOn', 500, 100, 0);
        // tFar is 4 squares away (center 350, 550 -> distance 400px > 200px) -> excluded
        const tFar = makeToken('gfFar', 300, 500, 0);

        const seq = await effect.gravityFissure.create(caster, {
            template: mockTemplate,
            targets: [tNear, tOnRay, tFar],
        });
        assert.ok(seq);
        assertSequencer431MotionContracts(seq, 'gravityFissure');

        const motions = seq.sections.filter((s) => s.type === 'motion');
        assert.equal(motions.length, 1, 'only tNear moves; tOnRay skips no-op persistUntilUpdate and tFar is out of range');
        assert.equal(motions[0].initArgs[0], tNear);
        const moveBy = motions[0].calls.find((c) => c.method === 'moveBy');
        assert.deepEqual(moveBy.args[0], { x: 0, y: -100 });
        assert.equal(moveBy.args[1].return, false);
        assert.equal(motions[0].calls.some((c) => c.method === 'persistUntilUpdate'), true);

        const teleports = seq.sections.filter((s) => s.type === 'animation' && s.calls.some((c) => c.method === 'teleportTo'));
        assert.equal(teleports.length, 1);
        assert.deepEqual(teleports[0].calls.find((c) => c.method === 'teleportTo')?.args[0], { x: 350, y: 150 });

        const files = getFiles(seq);
        assert.equal(files.filter((f) => f === 'eskie.environment.portal.tear.01.center.one_shot.full.purple').length, 2);

        // Trap proxy targets must skip .motion()
        const proxyTarget = { ...tNear, isTrapTargetProxy: true };
        const proxySeq = await effect.gravityFissure.create(caster, {
            template: mockTemplate,
            targets: [proxyTarget],
        });
        assert.ok(proxySeq);
        assert.equal(proxySeq.sections.filter((s) => s.type === 'motion').length, 0);
    } finally {
        rec.restore();
        restoreAssets();
    }
});

test('gravitySinkhole assigns concentric destination squares, guards optional BLFX flash, and satisfies .motion() contracts', async () => {
    const rec = installRecordingSequence();
    const restoreNoBlfx = withAssetModules();
    const caster = makeToken('gs0', 100, 100);
    const t1 = makeToken('gs1', 700, 500, 15);
    const t2 = makeToken('gs2', 300, 500, 75);
    const mockTemplate = {
        document: { t: 'circle', x: 500, y: 500, distance: 20, direction: 0 },
    };

    try {
        const seqNoBlfx = await effect.gravitySinkhole.create(caster, {
            template: mockTemplate,
            targets: [t1, t2],
        });
        assert.ok(seqNoBlfx);
        assertSequencer431MotionContracts(seqNoBlfx, 'gravitySinkhole-noBlfx');

        const filesNoBlfx = getFiles(seqNoBlfx);
        assert.equal(filesNoBlfx.some((f) => f.startsWith('blfx.')), false, 'must skip BLFX flash when BLFX is inactive');
        assert.ok(filesNoBlfx.includes('eskie.void.01.purple'));
        assert.equal(filesNoBlfx.filter((f) => f === 'eskie.damage.force.01.lightpurple').length, 2);

        const motions = seqNoBlfx.sections.filter((s) => s.type === 'motion');
        assert.equal(motions.length, 2);
        const teleports = seqNoBlfx.sections.filter((s) => s.type === 'animation' && s.calls.some((c) => c.method === 'teleportTo'));
        assert.equal(teleports.length, 2);
        const destA = teleports[0].calls.find((c) => c.method === 'teleportTo')?.args[0];
        const destB = teleports[1].calls.find((c) => c.method === 'teleportTo')?.args[0];
        assert.notDeepEqual(destA, destB, 'targets must receive distinct concentric squares');
    } finally {
        restoreNoBlfx();
    }

    const restoreWithBlfx = withAssetModules(['boss-loot-assets-premium']);
    try {
        const seqWithBlfx = await effect.gravitySinkhole.create(caster, {
            template: mockTemplate,
            targets: [t1],
        });
        assert.ok(seqWithBlfx);
        assert.ok(getFiles(seqWithBlfx).includes('blfx.spell.impact.flash.color4'));
    } finally {
        restoreWithBlfx();
        rec.restore();
    }
});

test('ravenousVoid persists void singularity without premature teardown, ignores aefx on, and cleans up exclusively in stop()', async () => {
    const restoreAssets = withAssetModules();
    const rec = installRecordingSequence();
    const origEnd = Sequencer.EffectManager.endEffects;
    const ended = [];
    Sequencer.EffectManager.endEffects = async (opts) => { ended.push(opts); };

    try {
        const caster = makeToken('rv0', 200, 200);
        const mockTemplate = {
            document: { t: 'circle', x: 600, y: 600, distance: 20, direction: 0 },
        };

        // Concentrating aefx 'on' must not re-cast
        const aefxPlay = await effect.ravenousVoid.play(caster, { template: mockTemplate }, { type: 'aefx' });
        assert.equal(aefxPlay, undefined);
        assert.equal(rec.sequences.length, 0);

        const seq = await effect.ravenousVoid.create(caster, { template: mockTemplate });
        assert.ok(seq);
        assert.equal(seq.sections.some((s) => s.type === 'thenDo'), false, 'must not end persistent void inside thenDo');

        const persistSections = seq.sections.filter((s) => s.type === 'effect' && s.calls.some((c) => c.method === 'persist'));
        assert.equal(persistSections.length, 5, 'background + inpulse + inflow + twilight aura + void core');
        for (const sec of persistSections) {
            assert.equal(sec.calls.some((c) => c.method === 'waitUntilFinished'), false, 'never call waitUntilFinished on persist');
            assert.equal(sec.calls.find((c) => c.method === 'name')?.args[0], 'ravenousVoid - rv0');
        }

        const shapeSec = seq.sections.find((s) => s.type === 'effect' && s.calls.some((c) => c.method === 'shape'));
        assert.ok(shapeSec, 'expanding blackout circle shape must be created');
        assert.equal(ended.length, 0);

        await effect.ravenousVoid.stop(caster);
        assert.deepEqual(
            ended.map((e) => e.name),
            ['ravenousVoid - rv0', 'ravenousVoidCasting - rv0', 'ravenousVoidTint - rv0']
        );
    } finally {
        Sequencer.EffectManager.endEffects = origEnd;
        rec.restore();
        restoreAssets();
    }
});

test('feyStep supports all 4 seasons with 3-tile socket masks, fallback mode, Spring ally teleport, BLFX guard, and stop() cleanup', async () => {
    const restoreAssets = withAssetModules(['boss-loot-assets-premium']);
    const rec = installRecordingSequence();
    const origScene = canvas.scene;
    const origTiles = canvas.tiles;
    const origEnd = Sequencer.EffectManager.endEffects;
    const origUser = game.user;
    const origUsers = game.users;
    const origSocketInstance = socketlibAdapter.socketInstance;

    const createdTileDocs = [];
    const deletedTileIds = [];
    const endedEffects = [];

    Sequencer.EffectManager.endEffects = async (opts) => { endedEffects.push(opts); };
    game.user = { ...origUser, id: 'gm-1', isGM: true };
    game.users = [{ id: 'gm-1', active: true }];

    const regHandlers = new Map();
    const mockSocket = {
        register(name, fn) { regHandlers.set(name, fn); },
        async executeAsGM(name, ...args) { return regHandlers.get(name)(...args); },
        async executeForUsers(name, recipients, ...args) {
            if (recipients.includes(game.user.id)) return regHandlers.get(name)(...args);
        },
        async executeForEveryone(name, ...args) { return regHandlers.get(name)(...args); },
    };
    setSocketlibInstance(mockSocket);
    for (const [k, v] of Object.entries(socketlibAdapter.tileSockets)) {
        mockSocket.register(k, v);
    }

    const tileStore = new Map();
    canvas.scene = {
        ...origScene,
        tiles: tileStore,
        createEmbeddedDocuments: async (_type, docs) => docs.map((data) => {
            const id = `fey-tile-${createdTileDocs.length + 1}`;
            const doc = {
                id,
                ...data,
                getFlag: (scope, key) => data.flags?.[scope]?.[key],
                update: async (u) => Object.assign(doc, u),
            };
            createdTileDocs.push(doc);
            tileStore.set(id, doc);
            return doc;
        }),
        deleteEmbeddedDocuments: async (_type, ids) => {
            deletedTileIds.push(...ids);
            for (const id of ids) tileStore.delete(id);
            return [];
        },
    };
    canvas.tiles = {
        get: (id) => {
            const doc = tileStore.get(id);
            return doc ? { id: doc.id, document: doc } : null;
        },
    };

    try {
        const caster = makeToken('fey0', 100, 100, 30);
        const ally = makeToken('feyAlly', 200, 100, 45);
        const foe = makeToken('feyFoe', 400, 200, 90);
        const destTemplate = { document: { t: 'circle', x: 500, y: 200, distance: 2.5, direction: 0 } };

        // 1. Autumn with masks + BLFX heart charm on foe
        const autumnSeq = await effect.feyStep.autumn.create(caster, { template: destTemplate, targets: [foe] });
        assert.ok(autumnSeq);
        assert.equal(createdTileDocs.length, 6, '3 Out mask tiles + 3 In mask tiles created');
        const autumnFiles = getFiles(autumnSeq);
        assert.ok(autumnFiles.includes('eskie.casting.nature.02.center.one_shot.orange'));
        assert.ok(autumnFiles.includes('eskie.nature.leaves.token_mask.01.orangeyellow'));
        assert.ok(autumnFiles.includes('eskie.nature.leaves.token_mask.01_reversed.orangeyellow'));
        assert.ok(autumnFiles.includes('blfx.misc.enchantment.4.heart_beat1.color3'));
        assert.ok(autumnFiles.includes('jb2a.template_circle.symbol.out_flow.heart.pink'));

        // stop() cleans up flagged tiles and ends out/in effects
        await effect.feyStep.autumn.stop(caster);
        assert.equal(deletedTileIds.length, 6, 'stop() must destroy all 6 flagged Fey Step tiles');
        assert.ok(endedEffects.some((e) => e.name === 'feyStepAutumn - fey0 Out'));
        assert.ok(endedEffects.some((e) => e.name === 'feyStepAutumn - fey0 In'));

        // 2. Spring targeting an ally teleports ally and casts side green sigil from caster
        const springAllySeq = await effect.feyStep.spring.create(caster, {
            template: destTemplate,
            targets: [ally],
            useMask: false,
        });
        assert.ok(springAllySeq);
        const springFiles = getFiles(springAllySeq);
        assert.ok(springFiles.includes('eskie.casting.nature.02.side.one_shot.green'));
        const teleportAnim = springAllySeq.sections.find((s) => s.type === 'animation' && s.calls.some((c) => c.method === 'teleportTo'));
        assert.equal(teleportAnim.calls.find((c) => c.method === 'on')?.args[0], ally, 'Spring must teleport the targeted ally');

        // 3. Summer (no mask fallback) fires arrival pulse + fire damage on foe
        const summerSeq = await effect.feyStep.summer.create(caster, {
            template: destTemplate,
            targets: [foe],
            useMask: false,
        });
        assert.ok(summerSeq);
        const summerFiles = getFiles(summerSeq);
        assert.ok(summerFiles.includes('eskie.pulse.energy.02.fast.orange'));
        assert.ok(summerFiles.includes('jb2a.cast_generic.fire.01.orange'));
        assert.ok(summerFiles.includes('eskie.damage.fire.01.orange'));

        // 4. Winter (no mask fallback) uses flower masks, frost departure, and skull smoke fear on foe
        const winterSeq = await effect.feyStep.winter.create(caster, {
            template: destTemplate,
            targets: [foe],
            useMask: false,
        });
        assert.ok(winterSeq);
        const winterFiles = getFiles(winterSeq);
        assert.ok(winterFiles.includes('eskie.nature.flower.token_mask.01.white'));
        assert.ok(winterFiles.includes('eskie.nature.flower.token_mask.01_reversed.white'));
        assert.ok(winterFiles.includes('jb2a.impact.frost.blue.01'));
        assert.ok(winterFiles.includes('jb2a.toll_the_dead.blue.skull_smoke'));
    } finally {
        canvas.scene = origScene;
        canvas.tiles = origTiles;
        Sequencer.EffectManager.endEffects = origEnd;
        game.user = origUser;
        game.users = origUsers;
        setSocketlibInstance(origSocketInstance);
        rec.restore();
        restoreAssets();
    }
});

test('all 12 discord-december standalone macros execute cleanly and satisfy motion & toggle contracts', async () => {
    // 1. Arms of Hadar (v2, v1, and cancelled dialog)
    const aohV2 = await runStandaloneMacro('arms-of-hadar.js', {
        targets: [makeToken('a1', 250, 100, 45)],
        dialogResult: 'v2',
    });
    assert.equal(aohV2.sequences.length, 1);
    const aohV1 = await runStandaloneMacro('arms-of-hadar.js', {
        targets: [makeToken('a2', 250, 100, 45)],
        dialogResult: 'v1',
        runThenDo: true,
    });
    assert.equal(aohV1.sequences.length, 2);
    const aohCancel = await runStandaloneMacro('arms-of-hadar.js', { dialogResult: null });
    assert.equal(aohCancel.sequences.length, 0);

    // 2. Hex (play + toggle off)
    const hexPlay = await runStandaloneMacro('hex.js');
    assert.equal(hexPlay.sequences.length, 1);
    assert.ok(hexPlay.sequences[0].sections.some((s) => s.calls.some((c) => c.method === 'persist')));
    const hexOff = await runStandaloneMacro('hex.js', { activeEffects: [{ name: 'hex - target1' }] });
    assert.equal(hexOff.sequences.length, 0);
    assert.equal(hexOff.effectEnds.length, 2);

    // 3. Hex Damage
    const hexDmg = await runStandaloneMacro('hex-damage.js');
    assert.equal(hexDmg.sequences.length, 1);

    // 4. Eldritch Blast
    const eb = await runStandaloneMacro('eldritch-blast.js');
    assert.equal(eb.sequences.length, 1);

    // 5. Hellish Rebuke
    const hr = await runStandaloneMacro('hellish-rebuke.js');
    assert.equal(hr.sequences.length, 1);

    // 6. Gravity Fissure (pull verified via runStandaloneMacro's Sequencer 4.3.1 contract check)
    const gf = await runStandaloneMacro('gravity-fissure.js', {
        targets: [makeToken('gfT1', 300, 200)],
        crosshairResult: {
            x: 150,
            y: 150,
            direction: 0,
            cachedPosition: { source: { x: 150, y: 150 }, target: { x: 1150, y: 150 } },
        },
    });
    assert.equal(gf.sequences.length, 1);
    assert.equal(gf.sequences[0].sections.filter((s) => s.type === 'motion').length, 1);

    // 7. Gravity Sinkhole (pull verified via runStandaloneMacro's Sequencer 4.3.1 contract check)
    const gs = await runStandaloneMacro('gravity-sinkhole.js', {
        targets: [makeToken('gsT1', 700, 500)],
        crosshairResult: { x: 500, y: 500 },
    });
    assert.equal(gs.sequences.length, 1);
    assert.equal(gs.sequences[0].sections.filter((s) => s.type === 'motion').length, 1);

    // 8. Ravenous Void (play + toggle off + cancellation)
    const rvPlay = await runStandaloneMacro('ravenous-void.js', {
        crosshairResult: { x: 600, y: 600 },
        sceneBackground: { src: 'maps/abyss.webp', offsetX: 0, offsetY: 0 },
    });
    assert.equal(rvPlay.sequences.length, 1);
    assert.equal(rvPlay.sequences[0].sections.some((s) => s.type === 'thenDo'), false);
    const rvOff = await runStandaloneMacro('ravenous-void.js', {
        activeEffects: [{ name: 'ravenousVoid - caster1' }],
    });
    assert.equal(rvOff.sequences.length, 0);
    assert.equal(rvOff.effectEnds.length, 3);
    const rvCancel = await runStandaloneMacro('ravenous-void.js', { crosshairResult: { cancelled: true } });
    assert.equal(rvCancel.sequences.length, 0);

    // 9-12. Fey Step (Autumn, Spring, Summer, Winter)
    for (const file of ['fey-step-autumn.js', 'fey-step-spring.js', 'fey-step-summer.js', 'fey-step-winter.js']) {
        const res = await runStandaloneMacro(file, { crosshairResult: { x: 500, y: 200 } });
        assert.equal(res.sequences.length, 1, `${file} must build and play its teleport sequence`);
        const cancel = await runStandaloneMacro(file, { crosshairResult: { cancelled: true } });
        assert.equal(cancel.sequences.length, 0, `${file} must abort cleanly when crosshair is cancelled`);
    }
});
