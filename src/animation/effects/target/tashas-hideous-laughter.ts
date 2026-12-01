// Original Author: .eskie
// Modular Conversion: bakanabaka

import { MODULE_ID } from '../../../lib/constants.js';
import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { resolveMotionTarget, endEffectsAndMotions } from '../../utils/motion.js';

export interface TashasHideousLaughterConfig {
    id?: string;
    proneRotation?: number;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: TashasHideousLaughterConfig = {
    id: 'Hideous Laughter',
    proneRotation: 70,
    sound: { ...DEFAULT_SOUND_CONFIG },
};

function _addPersistentLaughter(
    sequence: Sequence,
    target: Token,
    label: string,
    proneRotation: number,
    delayOffset: number
): void {
    const motionTarget = resolveMotionTarget(target);
    const originalRotation = adapter.getTokenRotation(target);

    // Save original rotation before tipping target prone so stop() can restore it cleanly
    sequence.thenDo(async () => {
        const existing = target.document.getFlag(MODULE_ID, 'hideousLaughterRotation');
        if (existing === undefined) {
            await target.document.setFlag(MODULE_ID, 'hideousLaughterRotation', originalRotation);
        }
    });

    // Tip target sideways onto the ground laughing
    const proneAnim = sequence.animation();
    if (delayOffset > 0) proneAnim.delay(delayOffset);
    proneAnim.on(target).rotate(proneRotation);

    // Persistent convulsive rolling laughter oscillation on the prone target
    if (motionTarget) {
        const laughMotion = sequence.motion(motionTarget).name(label);
        if (delayOffset > 0) laughMotion.delay(delayOffset + 150);
        laughMotion
            .oscillate({
                period: 500,
                waveform: 'sine',
                x: { amplitude: 20 },
                rotation: { amplitude: 35 },
            })
            .persist();
    }

    // Persistent laughing emote floating next to the target
    const emoteEffect = sequence.effect();
    if (delayOffset > 0) emoteEffect.delay(delayOffset);
    emoteEffect
        .name(label)
        .file(closest('eskie.emote.laugh.02.yellow'))
        .attachTo(target, { offset: { x: 0.5, y: -0.25 }, gridUnits: true, bindAlpha: false, bindRotation: false })
        .scaleToObject(0.75, { considerTokenScale: true })
        .scaleIn(0, 500, { ease: 'easeOutCubic' })
        .zIndex(2)
        .persist();
}

async function create(token: Token, target: Token, config: TashasHideousLaughterConfig = {}): Promise<Sequence> {
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, proneRotation, sound } = mConfig;
    const label = `${target.name} ${id}`;

    const targetRotation = adapter.getTokenRotation(target);
    const motionTarget = resolveMotionTarget(target);

    const sequence = new Sequence();
    applySound(sequence, sound);

    // Golden-shifted swirling ribbon and twinkling stars engulfing the target
    sequence.effect()
        .file(closest('eskie.aura.token.ribbon.02.teal'))
        .attachTo(target, { bindAlpha: false, bindRotation: false })
        .scaleToObject(1.55, { considerTokenScale: true })
        .filter('ColorMatrix', { brightness: 1.5, hue: 220 })
        .opacity(0.75)
        .zIndex(1.1)
        .duration(950);

    sequence.effect()
        .file(closest('eskie.star.twinkling_star.01.yellowwhite'))
        .attachTo(target, { bindAlpha: false, bindRotation: false })
        .scaleToObject(1.55, { considerTokenScale: true })
        .zIndex(1);

    // Caster arcane spell sigil aimed at the target
    sequence.effect()
        .file(closest('eskie.casting.arcane.01.side.one_shot.yellow'))
        .attachTo(token)
        .rotateTowards(target)
        .scaleToObject(1.25, { considerTokenScale: true })
        .spriteOffset({ x: -0.15 }, { gridUnits: true });

    // Impact burst as the target tumbles onto the ground
    sequence.effect()
        .delay(750)
        .file(closest('jb2a.impact.002.yellow'))
        .attachTo(target, { bindAlpha: false })
        .scaleToObject(1.75, { considerTokenScale: true });

    // Ground drop-shadow anchored beneath the leaping target via ignoreMotion: true
    sequence.effect()
        .copySprite(target)
        .spriteRotation(-targetRotation)
        .atLocation(target, { ignoreMotion: true })
        .scaleToObject(0.9, { considerTokenScale: true })
        .duration(1000)
        .opacity(0.75)
        .filter('ColorMatrix', { brightness: 0, saturate: -1 })
        .filter('Blur', { blurX: 10, blurY: 10 })
        .belowTokens();

    // Center-invariant upward hop and wobbly roll before collapsing prone
    if (motionTarget) {
        sequence.motion(motionTarget)
            .moveBy({ y: -0.1 }, { gridUnits: true, duration: 750, ease: 'easeOutCubic', returnDuration: 250, easeOut: 'easeOutCubic' })
            .oscillate({
                period: 2000,
                waveform: 'sine',
                rotation: { amplitude: 20 },
                duration: 1000,
            });
    }

    _addPersistentLaughter(sequence, target, label, proneRotation, 750);

    return sequence;
}

async function play(token: Token, target: Token, config: TashasHideousLaughterConfig = {}): Promise<any> {
    const sequence = await create(token, target, config);
    if (sequence) return sequence.play();
}

async function createEffect(target: Token, config: TashasHideousLaughterConfig = {}): Promise<Sequence> {
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, proneRotation, sound } = mConfig;
    const label = `${target.name} ${id}`;

    const sequence = new Sequence();
    applySound(sequence, sound);
    _addPersistentLaughter(sequence, target, label, proneRotation, 0);

    return sequence;
}

async function playEffect(target: Token, config: TashasHideousLaughterConfig = {}): Promise<any> {
    const sequence = await createEffect(target, config);
    if (sequence) return sequence.play();
}

async function stop(target: Token, config: TashasHideousLaughterConfig = {}): Promise<void> {
    const { id } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const label = `${target.name} ${id}`;

    // End both the persistent laugh emote and the persistent rolling-laughter motion on this target only
    await endEffectsAndMotions(target, label);

    // Restore the token's upright rotation exclusively in stop()
    const savedRotation = target.document.getFlag(MODULE_ID, 'hideousLaughterRotation') as number | undefined;
    const restoreAngle = savedRotation ?? 0;
    if (savedRotation !== undefined) {
        await target.document.unsetFlag(MODULE_ID, 'hideousLaughterRotation');
    }

    await new Sequence()
        .animation()
            .on(target)
            .rotate(restoreAngle)
        .play();
}

export const tashasHideousLaughter = {
    create,
    play,
    stop,
    effect: {
        create: createEffect,
        play: playEffect,
        stop,
        default_config: DEFAULT_CONFIG,
    },
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('tashasHideousLaughter', 'ranged-target', 'eskie.effect.tashasHideousLaughter', DEFAULT_CONFIG, '0.0.1', "Tasha's Hideous Laughter");
adapter.autorec.register('tashasHideousLaughter', 'effect', 'eskie.effect.tashasHideousLaughter.effect', DEFAULT_CONFIG, '0.0.1', "Tasha's Hideous Laughter");
