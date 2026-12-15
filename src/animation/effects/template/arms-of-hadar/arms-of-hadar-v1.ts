// Original Author: EskieMoh#2969
// Modular Conversion: bakanabaka

import { closest } from '../../../../lib/filemanager.js';
import { settingsOverride } from '../../../../lib/settings.js';
import { adapter } from '../../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../../utils/sound.js';
import { resolveMotionTarget } from '../../../utils/motion.js';
import { normalizeTargets, TargetInput } from '../../../utils/targets.js';

export interface ArmsOfHadarV1Config {
    id?: string;
    excludeSelf?: boolean;
    targets?: TargetInput;
    sound?: SoundConfig;
    [key: string]: unknown;
}

export const DEFAULT_CONFIG: ArmsOfHadarV1Config = {
    id: 'armsOfHadar',
    excludeSelf: true,
    targets: undefined,
    sound: { ...DEFAULT_SOUND_CONFIG },
};

/**
 * Creates the classic V1 Arms of Hadar sequence (JB2A tendrils with radial target pushback).
 *
 * @param {Token} token The token casting the spell.
 * @param {ArmsOfHadarV1Config} [config={}] Configuration for the effect.
 * @returns {Promise<Sequence | null>} A promise resolving to the built Sequence.
 */
async function create(token: Token, config: ArmsOfHadarV1Config = {}): Promise<Sequence | null> {
    if (!token) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { excludeSelf, sound } = mConfig;

    const rawTargets = config.targets !== undefined ? config.targets : game.user.targets;
    let targetList = normalizeTargets(rawTargets);
    if (excludeSelf) {
        targetList = targetList.filter((t) => t.id !== token.id);
    }

    const sequence = new Sequence();
    applySound(sequence, sound);

    sequence
        .effect()
            .atLocation(token)
            .file(closest('jb2a.ward.rune.dark_purple.01'))
            .scaleToObject(1.85)
            .scaleIn(0, 600, { ease: 'easeOutCubic' })
            .belowTokens()
            .fadeOut(2000)
            .zIndex(0)

        .effect()
            .file(closest('jb2a.arms_of_hadar.dark_purple'))
            .atLocation(token)
            .randomRotation()
            .scaleIn(0, 1500, { ease: 'easeOutCirc' })
            .fadeOut(500)
            .belowTokens()
            .scaleToObject(1.75)
            .zIndex(1)

        .effect()
            .file(closest('jb2a.extras.tmfx.outflow.circle.01'))
            .atLocation(token)
            .filter('ColorMatrix', { brightness: -1 })
            .randomRotation()
            .size(1.5, { gridUnits: true })
            .rotateIn(180, 600, { ease: 'easeOutCubic' })
            .scaleIn(0, 600, { ease: 'easeOutCubic' })
            .belowTokens()
            .zIndex(0.1)

        .effect()
            .file(closest('jb2a.particles.outward.purple.01.02'))
            .scaleIn(0, 1000, { ease: 'easeOutQuint' })
            .delay(500)
            .fadeOut(1000)
            .atLocation(token)
            .duration(1000)
            .size(1.75, { gridUnits: true })
            .animateProperty('spriteContainer', 'position.y', { from: 0, to: -0.5, gridUnits: true, duration: 1000 })
            .filter('ColorMatrix', { brightness: -1 })
            .zIndex(1)

        .wait(1000)

        .effect()
            .file(closest('jb2a.extras.tmfx.border.circle.inpulse.01.fast'))
            .atLocation(token)
            .scaleToObject(1.5)
            .filter('ColorMatrix', { brightness: -1 })
            .waitUntilFinished()

        .effect()
            .delay(150)
            .belowTokens()
            .file(closest('jb2a.impact.ground_crack.dark_red.02'))
            .atLocation(token)
            .size(3.5, { gridUnits: true })
            .filter('ColorMatrix', { hue: -100, brightness: -1 })

        .effect()
            .delay(150)
            .file(closest('jb2a.impact.004.dark_purple'))
            .atLocation(token)
            .scaleToObject(4)
            .filter('ColorMatrix', { hue: -100, brightness: -1 })
            .scaleIn(0, 500, { ease: 'easeOutCirc' })

        .effect()
            .delay(150)
            .file(closest('jb2a.arms_of_hadar.dark_purple'))
            .atLocation(token)
            .randomRotation()
            .scaleIn(0, 750, { ease: 'easeOutCirc' })
            .animateProperty('sprite', 'width', { from: 5.5, to: 0, duration: 1500, delay: 1000, gridUnits: true, ease: 'easeOutCirc' })
            .animateProperty('sprite', 'height', { from: 5.5, to: 0, duration: 1500, delay: 1000, gridUnits: true, ease: 'easeOutCirc' })
            .fadeOut(500)
            .size(6, { gridUnits: true })
            .belowTokens()
            .zIndex(1)
            .duration(2000)

        .thenDo(() => {
            targetList.forEach((target) => {
                const gridSize = adapter.getGridSize();
                const tokenPos = adapter.getCenter(token);
                const targetPos = adapter.getCenter(target);
                const pushDelta = {
                    x: -(gridSize / 2.5) * Math.sign(tokenPos.x - targetPos.x),
                    y: -(gridSize / 2.5) * Math.sign(tokenPos.y - targetPos.y),
                };
                const targetRotation = adapter.getTokenRotation(target);
                const targetWidth = adapter.getTokenDimensions(target).widthUnits;
                const motionTarget = resolveMotionTarget(target);

                const targetSeq = new Sequence();
                if (motionTarget) {
                    targetSeq
                        .motion(motionTarget)
                        .moveBy(pushDelta, {
                            duration: 750,
                            ease: 'easeOutBack',
                            returnDuration: 1500,
                            easeOut: 'easeOutBack',
                        });
                }

                targetSeq
                    .effect()
                    .copySprite(target)
                    .spriteRotation(-targetRotation)
                    .attachTo(target, { bindAlpha: false })
                    .scaleToObject(targetWidth, { considerTokenScale: true })
                    .duration(750)
                    .loopProperty('spriteContainer', 'position.x', { from: -0.05, to: 0.05, duration: 175, pingPong: true, gridUnits: true })
                    .opacity(0.15)
                    .zIndex(0.1)
                    .play();
            });
        });

    return sequence;
}

async function play(token: Token, config: ArmsOfHadarV1Config = {}): Promise<any> {
    const seq = await create(token, config);
    if (seq) return seq.play();
}

async function stop(token: Token, config: ArmsOfHadarV1Config = {}): Promise<void> {
    const { id } = adapter.mergeObject(DEFAULT_CONFIG, config);
    await Sequencer.EffectManager.endEffects({ name: id, object: token });
}

export const armsOfHadarV1: AnimationEffectModule<ArmsOfHadarV1Config> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};
