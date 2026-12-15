// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { resolveMotionTarget } from '../../utils/motion.js';

export interface ElegantManeuverConfig {
    id?: string;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: ElegantManeuverConfig = {
    id: 'elegantManeuver',
    sound: { ...DEFAULT_SOUND_CONFIG },
};

async function create(token: Token, config: ElegantManeuverConfig = {}): Promise<Sequence> {
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { sound } = mConfig;

    const tokenRotation = adapter.getTokenRotation(token);
    const motionToken = resolveMotionTarget(token);

    const sequence = new Sequence();
    applySound(sequence, sound);

    // Golden translucent afterimage trail following the token's flourish (kept on copySprite for repeats + ColorMatrix)
    sequence.effect()
        .copySprite(token)
        .spriteRotation(-tokenRotation)
        .atLocation(token)
        .scaleToObject(1, { considerTokenScale: true })
        .duration(500)
        .fadeOut(500)
        .repeats(16, 100, 100)
        .belowTokens()
        .opacity(0.25)
        .tint('#fed401')
        .filter('ColorMatrix', { brightness: 1.5 });

    // Dual-axis figure-8 flourish motion on the token
    if (motionToken) {
        sequence.motion(motionToken)
            .delay(50)
            .oscillate({
                period: 250,
                waveform: 'sine',
                y: { amplitude: -8 },
                duration: 500,
            })
            .oscillate({
                period: 500,
                waveform: 'sine',
                x: { amplitude: 24 },
                duration: 500,
            });
    }

    // Golden ground smoke burst underneath the token
    sequence.effect()
        .file(closest('eskie.smoke.07.white'))
        .atLocation(token)
        .scaleToObject(2.5, { considerTokenScale: true })
        .belowTokens()
        .opacity(0.2)
        .tint('#fed401')
        .filter('ColorMatrix', { brightness: 2 });

    // Rising crimson rose petals drifting upward around the token
    sequence.effect()
        .file(closest('eskie.nature.flower.particle.01.red'))
        .attachTo(token)
        .scaleToObject(1.5, { considerTokenScale: true })
        .fadeIn(250, { ease: 'easeOutQuint' })
        .fadeOut(1000, { ease: 'easeOutSine' })
        .playbackRate(1.75)
        .animateProperty('spriteContainer', 'position.y', { from: 0, to: -0.25, duration: 1400, gridUnits: true, ease: 'easeOutSine' })
        .duration(3500);

    // Golden-shifted swirling ribbon aura around the token
    sequence.effect()
        .file(closest('eskie.aura.token.ribbon.02.teal'))
        .attachTo(token)
        .scaleToObject(1.55, { considerTokenScale: true })
        .filter('ColorMatrix', { brightness: 1.5, hue: 220 })
        .opacity(0.6)
        .zIndex(1);

    return sequence;
}

async function play(token: Token, config: ElegantManeuverConfig = {}): Promise<any> {
    const sequence = await create(token, config);
    if (sequence) return sequence.play();
}

async function stop(_token: Token, _config: ElegantManeuverConfig = {}): Promise<void> {
    // Transient flourish effect — no persistent effects or motions to end
}

export const elegantManeuver: AnimationEffectModule<ElegantManeuverConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('elegantManeuver', 'token', 'eskie.effect.elegantManeuver', DEFAULT_CONFIG, '0.0.1', 'Elegant Maneuver', { systems: ['dnd5e'] });
