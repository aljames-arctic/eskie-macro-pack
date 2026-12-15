// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { template as templatelib } from '../../../lib/templates.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { resolveMotionTarget, computeCenterDelta } from '../../utils/motion.js';

export interface HitTheDirtConfig {
    id?: string;
    label?: string;
    radius?: number;
    template?: MeasuredTemplateDocument;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: HitTheDirtConfig = {
    id: 'hitTheDirt',
    label: 'Hit the Dirt',
    sound: { ...DEFAULT_SOUND_CONFIG },
};

const lastDiveRotateDeltas = new Map<string, number>();

async function create(token: Token, config: HitTheDirtConfig = {}, options: Record<string, unknown> = {}): Promise<Sequence | null> {
    if (options?.type === 'aefx') return null;
    config = settingsOverride(config);
    const { template, label, radius, sound } = adapter.mergeObject(DEFAULT_CONFIG, config);

    const { widthUnits } = adapter.getTokenDimensions(token);
    const cfg = {
        radius: radius ?? widthUnits * 2.5,
        icon: 'icons/magic/control/silhouette-fall-slip-prone.webp',
        label: label ?? 'Hit The Dirt!',
    };
    const [position] = await templatelib.getPosition(template, cfg);
    if (!position || position.cancelled) return null;

    const tokenCenter = adapter.getCenter(token);
    const tokenRotation = adapter.getTokenRotation(token);
    const rotateDelta = tokenCenter.x < position.x ? 90 : -90;
    if (token.id) lastDiveRotateDeltas.set(token.id, rotateDelta);

    const motionToken = resolveMotionTarget(token);
    const diveDelta = computeCenterDelta(token, position);

    const seq = new Sequence();
    applySound(seq, sound);

    // Departure dirt dust cloud
    seq.effect()
        .delay(100)
        .file(closest('eskie.smoke.03.tan'))
        .atLocation(token, { ignoreMotion: true })
        .scaleToObject(1.25, { considerTokenScale: true })
        .belowTokens()
        .opacity(0.5)

        // Blurred ground shadow tracking underneath the diving character
        .effect()
        .copySprite(token)
        .spriteRotation(-tokenRotation)
        .atLocation(token, { ignoreMotion: true })
        .scaleToObject(0.9, { considerTokenScale: true })
        .moveTowards(position, { delay: 100, rotate: false, ease: 'easeOutQuint' })
        .duration(1500)
        .belowTokens()
        .filter('ColorMatrix', { saturate: -1, brightness: 0 })
        .filter('Blur', { blurX: 5, blurY: 10 })
        .opacity(0.5)

        // Landing dirt impact puff
        .effect()
        .delay(850)
        .file(closest('eskie.smoke.01.tan'))
        .atLocation(position)
        .rotateTowards(token, { ignoreMotion: true })
        .scaleToObject(1.5, { considerTokenScale: true })
        .belowTokens()
        .spriteOffset({ x: -1 }, { gridUnits: true })
        .zIndex(0)
        .spriteRotation(180)
        .opacity(0.5);

    if (motionToken) {
        // Animate token diving in a parabolic arc with directional prone rotation before committing DB state
        seq.motion(motionToken)
            .moveBy(diveDelta, { delay: 100, duration: 1100, ease: 'easeOutQuint', return: false })
            .moveBy(
                [
                    { v: { x: 0, y: 0 } },
                    { v: { x: 0, y: -0.8 }, duration: 550, inEase: 'easeOutQuint' },
                    { v: { x: 0, y: 0 }, duration: 550, inEase: 'easeOutQuad' },
                ],
                { delay: 100, gridUnits: true, return: false }
            )
            .rotateBy(rotateDelta, { delay: 100, duration: 500, ease: 'easeOutCubic', return: false })
            .persistUntilUpdate()
            .wait(1200);
    }

    // Commit final position and directional prone rotation to Foundry document
    seq.animation()
        .on(token)
        .teleportTo(position, { relativeToCenter: true })
        .rotate(tokenRotation + rotateDelta);

    return seq;
}

async function play(token: Token, config: HitTheDirtConfig = {}, options: Record<string, unknown> = {}): Promise<any> {
    const seq = await create(token, config, options);
    if (seq) return seq.play();
}

function destroy(token: Token, _config: HitTheDirtConfig = {}): Sequence {
    const tokenRotation = adapter.getTokenRotation(token);
    const appliedDelta = (token.id ? lastDiveRotateDeltas.get(token.id) : undefined) ?? 90;
    if (token.id) lastDiveRotateDeltas.delete(token.id);
    return new Sequence()
        .animation()
        .on(token)
        .rotate(tokenRotation - appliedDelta);
}

async function stop(token: Token, config: HitTheDirtConfig = {}): Promise<void> {
    const seq = destroy(token, config);
    if (seq) await seq.play();
}

export const hitTheDirt = {
    create,
    play,
    destroy,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('hitTheDirt', 'template', 'eskie.effect.hitTheDirt', DEFAULT_CONFIG, '0.0.2', 'Hit the Dirt', { systems: ['pf2e'] });
adapter.autorec.register('hitTheDirt', 'effect', 'eskie.effect.hitTheDirt', DEFAULT_CONFIG, '0.0.2', 'Hit the Dirt', { systems: ['pf2e'] });