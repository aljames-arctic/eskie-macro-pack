// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { endEffectsAndMotions } from '../../utils/motion.js';

export interface InterstellarVoidConfig {
    id?: string;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: InterstellarVoidConfig = {
    id: 'interstellarVoid',
    sound: { ...DEFAULT_SOUND_CONFIG },
};

async function create(target: Token, config: InterstellarVoidConfig = {}): Promise<Sequence | null> {
    if (!target) return null;
    config = settingsOverride(config);
    const { id, sound } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const label = `${id} - ${target.id}`;

    const sequence = new Sequence();
    applySound(sequence, sound);

    // Darkened radial outpulse ring beneath the target
    sequence
        .effect()
            .file(closest('jb2a.extras.tmfx.border.circle.outpulse.01.normal'))
            .atLocation(target)
            .scaleToObject(1.75, { considerTokenScale: true })
            .belowTokens()
            .filter('ColorMatrix', { brightness: 0 })

        // Masked black twilight surge enveloping the target silhouette
        .effect()
            .file(closest('eskie.aura.twilight.03.black'))
            .attachTo(target)
            .scaleToObject(1.3, { considerTokenScale: true })
            .opacity(0.75)
            .mask()

        // Delayed violet-shifted freezing cold burst
        .effect()
            .delay(250)
            .file(closest('eskie.damage.cold.01.darkpurple'))
            .attachTo(target)
            .scaleToObject(1.5, { considerTokenScale: true })
            .filter('ColorMatrix', { hue: 35 })
            .zIndex(0)

        // Translucent shivering afterimage overlay while the target remains visible
        .effect()
            .delay(150)
            .copySprite(target)
            .spriteRotation(-adapter.getTokenRotation(target))
            .attachTo(target)
            .scaleToObject(1, { considerTokenScale: true })
            .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
            .opacity(0.25)
            .duration(1000)
            .fadeOut(750)

        // Persistent black twilight void aura around the target
        .effect()
            .name(label)
            .file(closest('eskie.aura.token.twilight.04.black'))
            .attachTo(target)
            .scaleToObject(1.55, { considerTokenScale: true })
            .persist()
            .zIndex(1);

    return sequence;
}

async function play(target: Token, config: InterstellarVoidConfig = {}): Promise<any> {
    const sequence = await create(target, config);
    if (sequence) return sequence.play();
}

async function stop(target: Token, config: InterstellarVoidConfig = {}): Promise<void> {
    if (!target) return;
    const { id } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const label = `${id} - ${target.id}`;
    await endEffectsAndMotions(target, label);
}

export const interstellarVoid: AnimationEffectModule<InterstellarVoidConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('interstellarVoid', 'effect', 'eskie.effect.interstellarVoid', DEFAULT_CONFIG, '0.0.1', 'Interstellar Void', { systems: ['pf2e'] });
