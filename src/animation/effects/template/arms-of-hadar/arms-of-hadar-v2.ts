// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../../lib/filemanager.js';
import { settingsOverride } from '../../../../lib/settings.js';
import { adapter } from '../../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../../utils/sound.js';
import { normalizeTargets, TargetInput } from '../../../utils/targets.js';

export interface ArmsOfHadarV2Config {
    id?: string;
    excludeSelf?: boolean;
    targets?: TargetInput;
    sound?: SoundConfig;
    [key: string]: unknown;
}

export const DEFAULT_CONFIG: ArmsOfHadarV2Config = {
    id: 'armsOfHadar',
    excludeSelf: true,
    targets: undefined,
    sound: { ...DEFAULT_SOUND_CONFIG },
};

function _addTargetNecroticHit(sequence: Sequence, target: Token): void {
    const targetRotation = adapter.getTokenRotation(target);

    // Translucent impact shudder ghost overlay on the target
    sequence.effect()
        .copySprite(target)
        .spriteRotation(-targetRotation)
        .attachTo(target)
        .scaleToObject(1, { considerTokenScale: true })
        .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
        .opacity(0.5)
        .duration(1000)
        .fadeOut(250);

    // Necrotic dark-energy damage burst
    sequence.effect()
        .file(closest('eskie.damage.necrotic.01.black'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false })
        .scaleToObject(1.5, { considerTokenScale: true })
        .zIndex(1);
}

/**
 * Creates the V2 Arms of Hadar sequence (shadow ripples, arcane sigil, shadow tentacles, necrotic target bursts).
 *
 * @param {Token} token The token casting the spell.
 * @param {ArmsOfHadarV2Config} [config={}] Configuration for the effect.
 * @returns {Promise<Sequence | null>} A promise resolving to the built Sequence.
 */
async function create(token: Token, config: ArmsOfHadarV2Config = {}): Promise<Sequence | null> {
    if (!token) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, excludeSelf, sound } = mConfig;

    const rawTargets = config.targets !== undefined ? config.targets : game.user.targets;
    let targetList = normalizeTargets(rawTargets);
    if (excludeSelf) {
        targetList = targetList.filter((t) => t.id !== token.id);
    }

    const tokenWidth = adapter.getTokenDimensions(token).widthUnits;
    const sequence = new Sequence();
    applySound(sequence, sound);

    // Inward shadow ripple gathering beneath the caster
    sequence
        .effect()
            .name(id)
            .file(closest('eskie.environment.water.ripples.floating.03.white'))
            .attachTo(token)
            .size(tokenWidth + 2, { gridUnits: true })
            .belowTokens()
            .duration(900)
            .fadeIn(900)
            .opacity(0.65)
            .scaleOut(0, 900, { ease: 'easeInCubic' })
            .tint('#010101')

        // Arcane summoning sigil centered on the caster
        .effect()
            .name(id)
            .file(closest('eskie.casting.arcane.01.center.one_shot.purple'))
            .attachTo(token)
            .scaleToObject(0.8)
            .zIndex(1)
            .waitUntilFinished(-1000)

        // Outward dark shockwave ripple
        .effect()
            .name(id)
            .file(closest('eskie.environment.water.ripples.floating.03.white'))
            .attachTo(token)
            .size(tokenWidth + 4, { gridUnits: true })
            .belowTokens()
            .duration(1500)
            .fadeOut(1500)
            .opacity(0.65)
            .scaleIn(0, 1500, { ease: 'easeOutCubic' })
            .tint('#010101')

        // Erupting circle of shadow tentacles around the caster
        .effect()
            .name(id)
            .file(closest('eskie.objects.biological.tentacle.circle.01.shadow.black'))
            .attachTo(token)
            .size(tokenWidth + 5.75, { gridUnits: true })
            .belowTokens()
            .zIndex(2)

        .wait(250);

    // Concurrent target necrotic impact & shudder overlays
    for (const target of targetList) {
        _addTargetNecroticHit(sequence, target);
    }

    return sequence;
}

async function play(token: Token, config: ArmsOfHadarV2Config = {}): Promise<any> {
    const seq = await create(token, config);
    if (seq) return seq.play();
}

async function stop(token: Token, config: ArmsOfHadarV2Config = {}): Promise<void> {
    const { id } = adapter.mergeObject(DEFAULT_CONFIG, config);
    await Sequencer.EffectManager.endEffects({ name: id, object: token });
}

export const armsOfHadarV2: AnimationEffectModule<ArmsOfHadarV2Config> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};
