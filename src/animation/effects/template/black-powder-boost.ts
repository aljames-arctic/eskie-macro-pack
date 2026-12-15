// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { template as templatelib } from '../../../lib/templates.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { resolveMotionTarget, computeCenterDelta } from '../../utils/motion.js';

export interface BlackPowderBoostConfig {
    id?: string;
    label?: string;
    template?: MeasuredTemplateDocument;
    position?: { x: number; y: number };
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: BlackPowderBoostConfig = {
    id: 'blackPowderBoost',
    label: 'Black Powder Boost',
    sound: { ...DEFAULT_SOUND_CONFIG },
};

async function create(token: Token, config: BlackPowderBoostConfig = {}, options: Record<string, unknown> = {}): Promise<Sequence | null> {
    if (options?.type === 'aefx') return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { template, label, sound } = mConfig;

    let position = mConfig.position;
    if (!position) {
        const { widthUnits } = adapter.getTokenDimensions(token);
        const cfg = {
            radius: widthUnits * 2.5,
            label: label ?? 'Black Powder Boost',
            icon: token.document.texture?.src ?? '',
        };
        const [primary, _secondary, center] = await templatelib.getPosition(template, cfg);
        if (!primary && !center) return null;
        position = center ?? primary;
    }

    const tokenCenter = adapter.getCenter(token);
    const tokenRotation = adapter.getTokenRotation(token);
    const gridSize = adapter.getGridSize();

    // Aim muzzle blast opposite the boost trajectory
    let offsetX = 0;
    let offsetY = 0;
    if (tokenCenter.x < position.x) {
        offsetX = -gridSize * 0.75;
    } else if (tokenCenter.x > position.x) {
        offsetX = gridSize * 0.75;
    }

    if (tokenCenter.y < position.y) {
        offsetY = -gridSize * 0.75;
    } else if (tokenCenter.y > position.y) {
        offsetY = gridSize * 0.75;
    }

    const travelDelta = computeCenterDelta(token, position);
    const dist = Math.hypot(travelDelta.x, travelDelta.y);
    const motionToken = resolveMotionTarget(token);

    const sequence = new Sequence();
    applySound(sequence, sound);

    // Ground shadow tracking underneath the boosted token (kept on copySprite for Blur + ColorMatrix filters)
    sequence
        .effect()
            .copySprite(token)
            .spriteRotation(-tokenRotation)
            .atLocation(token, { ignoreMotion: true })
            .scaleToObject(0.9, { considerTokenScale: true })
            .moveTowards(position, { ease: 'easeOutQuint', delay: 600, rotate: false })
            .duration(2500)
            .filter('ColorMatrix', { saturate: -1, brightness: 0 })
            .filter('Blur', { blurX: 5, blurY: 10 })
            .opacity(0.5)
            .belowTokens()

        // Launch dust puff at starting position
        .effect()
            .file(closest('eskie.smoke.06.tan'))
            .atLocation(token, { ignoreMotion: true })
            .scaleToObject(1.25, { considerTokenScale: true })
            .belowTokens()
            .playbackRate(1.5)
            .opacity(0.5);

    // Initial pre-blast hop
    if (motionToken) {
        sequence
            .motion(motionToken)
            .moveBy({ y: -0.5 }, { gridUnits: true, duration: 400, ease: 'easeOutQuint', easeOut: 'easeOutSine' });
    }

    sequence
        .wait(500)

        // Black powder muzzle blast opposite the travel vector
        .effect()
            .file(closest('jb2a.muzzle_flash.single.01.yellow'))
            .attachTo(token)
            .rotateTowards({ x: tokenCenter.x + offsetX, y: tokenCenter.y + offsetY })
            .scaleToObject(4, { considerTokenScale: true })
            .playbackRate(1.5);

    // Recoil arc and dual shudder noise during airborne propulsion
    if (motionToken) {
        sequence
            .motion(motionToken)
            .moveBy({ y: -1 }, { gridUnits: true, duration: 250, ease: 'easeOutCubic', returnDuration: 750, easeOut: 'easeOutSine' })
            .noise({ strength: { x: 10, y: 14 }, frequency: 500, duration: 1500, rotationStrength: 60, fadeOutDuration: 1500 })
            .noise({ strength: 20, frequency: 100, duration: 500 });

        // Horizontal flight to destination held until Foundry commits the DB teleport
        if (dist >= 1) {
            sequence
                .motion(motionToken)
                .moveBy(travelDelta, { duration: 2000, ease: 'easeOutQuint', return: false })
                .persistUntilUpdate();
        }
    }

    sequence.wait(1250);

    if (dist >= 1) {
        sequence
            .animation()
                .on(token)
                .teleportTo(position, { relativeToCenter: true })
                .opacity(1);
    }

    return sequence;
}

async function play(token: Token, config: BlackPowderBoostConfig = {}, options: Record<string, unknown> = {}): Promise<any> {
    const sequence = await create(token, config, options);
    if (sequence) return sequence.play();
}

async function stop(_token: Token, _config: BlackPowderBoostConfig = {}): Promise<void> {
    // Transient movement effect
}

export const blackPowderBoost: AnimationEffectModule<BlackPowderBoostConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('blackPowderBoost', 'template', 'eskie.effect.blackPowderBoost', DEFAULT_CONFIG, '0.0.1', 'Black Powder Boost', { systems: ['pf2e'] });
