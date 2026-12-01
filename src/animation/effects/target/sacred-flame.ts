// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';

export interface SacredFlameConfig {
    id?: string;
    color?: string;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: SacredFlameConfig = {
    id: 'sacredFlame',
    color: 'yellow',
    sound: { ...DEFAULT_SOUND_CONFIG },
};

async function create(token: Token, target: Token, config: SacredFlameConfig = {}): Promise<Sequence> {
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { color, sound } = mConfig;
    const targetRotation = adapter.getTokenRotation(target);

    const sequence = new Sequence();
    applySound(sequence, sound);

    // Divine casting sigil extending from caster toward target
    sequence.effect()
        .file(closest(`eskie.casting.divine.01.side.one_shot.${color}`))
        .attachTo(token)
        .scaleToObject(1, { considerTokenScale: true })
        .rotateTowards(target)
        .waitUntilFinished(-750);

    // Descending radiant pillar lance striking from above the target
    sequence.effect()
        .file(closest(`eskie.attack.ranged.arrow.01.physical.heavy.${color}.normal`))
        .atLocation(target, { offset: { y: -0.75 }, gridUnits: true })
        .stretchTo(target)
        .opacity(0.6)
        .filter('ColorMatrix', { brightness: 1.5, saturate: -0.4 })
        .zIndex(1)
        .fadeIn(250);

    // Narrow divine god-ray column engulfing the target
    sequence.effect()
        .file(closest(`eskie.environment.lighting.god_ray.01.${color}`))
        .atLocation(target)
        .scaleToObject(3, { considerTokenScale: true })
        .fadeIn(250)
        .fadeOut(750)
        .zIndex(0)
        .duration(1000)
        .spriteScale({ x: 0.4, y: 1 })
        .spriteOffset({ x: 0, y: -0.1 }, { gridUnits: true });

    // Radiant damage flash on target
    sequence.effect()
        .file(closest(`eskie.damage.radiant.01.${color}`))
        .atLocation(target)
        .scaleToObject(1.5, { considerTokenScale: true })
        .zIndex(2)
        .randomRotation();

    // Translucent impact hit-vibration ghost overlay on target
    sequence.effect()
        .copySprite(target)
        .spriteRotation(-targetRotation)
        .attachTo(target)
        .scaleToObject(1, { considerTokenScale: true })
        .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
        .opacity(0.5)
        .duration(1000)
        .fadeOut(250);

    return sequence;
}

async function play(token: Token, target: Token, config: SacredFlameConfig = {}): Promise<any> {
    const sequence = await create(token, target, config);
    if (sequence) return sequence.play();
}

async function stop(_target: Token, _config: SacredFlameConfig = {}): Promise<void> {
    // Transient radiant cantrip — no persistent effects to end
}

export const sacredFlame = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('sacredFlame', 'ranged-target', 'eskie.effect.sacredFlame', DEFAULT_CONFIG, '0.0.1', 'Sacred Flame');
