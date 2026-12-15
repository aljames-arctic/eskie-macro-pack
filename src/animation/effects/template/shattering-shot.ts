// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { template as templatelib } from '../../../lib/templates.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { resolveMotionTarget } from '../../utils/motion.js';

const DEFAULT_RADIUS = 15;

export interface ShatteringShotConfig {
    id?: string;
    radius?: number | null;
    template?: MeasuredTemplateDocument;
    targets?: Token[];
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: ShatteringShotConfig = {
    id: 'shatteringShot',
    radius: null,
    targets: [],
    sound: { ...DEFAULT_SOUND_CONFIG },
};

async function create(token: Token, config: ShatteringShotConfig = {}): Promise<Sequence | null> {
    if (!token) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { template, sound } = mConfig;

    let effectiveRadius = DEFAULT_RADIUS;
    const templateRadius = template ? adapter.getTemplateRadius(template) : null;
    const itemRadius = templateRadius === null ? adapter.getItemTemplateRadius(mConfig) : null;
    if (templateRadius !== null) {
        effectiveRadius = templateRadius;
    } else if (itemRadius !== null) {
        effectiveRadius = itemRadius;
    } else if (mConfig.radius !== null && mConfig.radius !== undefined) {
        effectiveRadius = mConfig.radius;
    }

    const cfg = {
        t: 'circle',
        distance: effectiveRadius,
        radius: effectiveRadius,
        label: 'Shattering Shot',
        icon: token.document.texture?.src ?? '',
    };
    const [primary, _secondary, center] = await templatelib.getPosition(template, cfg);
    if (!primary && !center) return null;
    const rawCenter = center ?? primary;

    const sceneDimensions = adapter.getSceneDimensions(canvas.scene);
    const gridDistance = sceneDimensions.distance ?? 5;
    const diameterUnits = (effectiveRadius * 2) / gridDistance;
    const targetPos = adapter.createTargetProxy(template, { center: rawCenter, minUnits: diameterUnits });

    const targets: Token[] = mConfig.targets?.length ? mConfig.targets : Array.from(game.user.targets);

    const sequence = new Sequence();
    applySound(sequence, sound);

    // Lobbed explosive charge, aim flash, and mid-air snipe detonation
    sequence
        .effect()
            .file(closest('jb2a.throwable.throw.dynamite.01.orange'))
            .atLocation(token)
            .stretchTo(targetPos)
            .waitUntilFinished(-750)

        .effect()
            .file(closest('eskie.casting.physical.02.center.one_shot.orange'))
            .atLocation(token)
            .startTime(250)
            .rotateTowards(targetPos)
            .scaleToObject(1.25, { considerTokenScale: true })
            .spriteOffset({ x: -0.25 }, { gridUnits: true })
            .zIndex(1)

        .wait(500)

        .effect()
            .file(closest('jb2a.bullet.Snipe.orange'))
            .atLocation(token)
            .stretchTo(targetPos)

        // Layered shrapnel blast matching template radius
        .effect()
            .delay(100)
            .file(closest('jb2a.explosion.01.orange'))
            .atLocation(targetPos)
            .size(diameterUnits, { gridUnits: true })
            .zIndex(5)

        .effect()
            .delay(100)
            .file(closest('jb2a.explosion.shrapnel.bomb.01.red'))
            .atLocation(targetPos)
            .size(diameterUnits, { gridUnits: true })
            .zIndex(4)
            .filter('ColorMatrix', { saturate: 0.5, hue: 15 })

        .effect()
            .delay(100)
            .file(closest('jb2a.explosion.07.purplepink'))
            .atLocation(targetPos)
            .size(diameterUnits, { gridUnits: true })
            .playbackRate(1.5)
            .zIndex(3)
            .filter('ColorMatrix', { saturate: 0.5, hue: 110 });

    // Concurrent hit shudder (.motion()) and fire damage burst on each affected target
    for (const target of targets) {
        const motionTarget = resolveMotionTarget(target);
        if (motionTarget) {
            sequence
                .motion(motionTarget)
                .delay(150)
                .noise({ strength: 12, frequency: 20, duration: 400 });
        }

        sequence
            .effect()
                .delay(150)
                .file(closest('eskie.damage.fire.01.orange'))
                .atLocation(target)
                .scaleToObject(1.5, { considerTokenScale: true })
                .zIndex(2);
    }

    return sequence;
}

async function play(token: Token, config: ShatteringShotConfig = {}): Promise<any> {
    const sequence = await create(token, config);
    if (sequence) return sequence.play();
}

async function stop(_token: Token, _config: ShatteringShotConfig = {}): Promise<void> {
    // Transient AoE explosion effect
}

export const shatteringShot: AnimationEffectModule<ShatteringShotConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('shatteringShot', 'template', 'eskie.effect.shatteringShot', DEFAULT_CONFIG, '0.0.2', 'Shattering Shot', { systems: ['pf2e'] });
