// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { resolveMotionTarget } from '../../utils/motion.js';

export interface FinalShotConfig {
    id?: string;
    tintMap?: boolean;
    recoilDistance?: number;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: FinalShotConfig = {
    id: 'finalShot',
    tintMap: true,
    recoilDistance: 0.75,
    sound: { ...DEFAULT_SOUND_CONFIG },
};

async function create(token: Token, target: Token, config: FinalShotConfig = {}): Promise<Sequence | null> {
    if (!token || !target) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { tintMap, recoilDistance, sound } = mConfig;

    const gridSize = adapter.getGridSize();
    const { widthUnits } = adapter.getTokenDimensions(token);
    const tokenCenter = adapter.getCenter(token);
    const targetCenter = adapter.getCenter(target);

    const distance = gridSize * (recoilDistance ?? 0.75);
    const dx = tokenCenter.x - targetCenter.x;
    const dy = tokenCenter.y - targetCenter.y;
    const length = Math.hypot(dx, dy);
    const recoilDelta = length > 0
        ? { x: (dx / length) * distance, y: (dy / length) * distance }
        : { x: 0, y: 0 };

    const motionToken = resolveMotionTarget(token);
    const motionTarget = resolveMotionTarget(target);

    const sequence = new Sequence();
    applySound(sequence, sound);

    // Warm golden cinematic map tint during charge-up and shot
    const bg = adapter.getSceneBackground(canvas.scene);
    const sceneDimensions = adapter.getSceneDimensions(canvas.scene);
    const sceneCenter = adapter.getSceneCenter(canvas.scene);

    if (tintMap && bg?.src) {
        sequence
            .effect()
                .file(closest(bg.src))
                .atLocation(sceneCenter)
                .size(
                    { width: sceneDimensions.width / sceneDimensions.size, height: sceneDimensions.height / sceneDimensions.size },
                    { gridUnits: true }
                )
                .duration(3000)
                .fadeIn(2250)
                .fadeOut(500)
                .filter('ColorMatrix', { brightness: 1, saturate: 0 })
                .tint('#ac8239')
                .belowTiles()
                .spriteOffset({ x: -bg.offsetX, y: -bg.offsetY });
    }

    // Gathering dark energy strands and ice-blue chamber flash
    sequence
        .effect()
            .delay(250)
            .file(closest('jb2a.energy_strands.in.blue.01'))
            .atLocation(token)
            .rotateTowards(target)
            .size(widthUnits * 2, { gridUnits: true })
            .spriteScale({ x: 0.75 })
            .spriteOffset({ x: -0.25 }, { gridUnits: true })
            .filter('ColorMatrix', { brightness: 0 })

        .effect()
            .file(closest('jb2a.cast_generic.ice.01.blue'))
            .atLocation(token)
            .rotateTowards(target)
            .size(widthUnits * 1.5, { gridUnits: true })
            .playbackRate(1.5)
            .spriteScale({ x: 0.75 })
            .spriteOffset({ x: -0.1 }, { gridUnits: true })
            .filter('ColorMatrix', { saturate: 2, hue: 200 })
            .zIndex(1)
            .waitUntilFinished(-200)

        // Red physical charge flash
        .effect()
            .startTime(250)
            .file(closest('eskie.casting.physical.03.side.one_shot.red'))
            .attachTo(token)
            .rotateTowards(target)
            .scaleToObject(1.5, { considerTokenScale: true })
            .spriteOffset({ x: -0.25 }, { gridUnits: true })
            .zIndex(2)

        // Side and rear muzzle brake vents
        .effect()
            .file(closest('jb2a.template_line_piercing.generic.01.orange'))
            .atLocation(token)
            .rotateTowards(target)
            .size({ width: widthUnits, height: widthUnits / 2 }, { gridUnits: true })
            .spriteOffset({ x: -1, y: 0.5 }, { gridUnits: true })
            .filter('ColorMatrix', { saturate: 0.5, hue: -20 })
            .rotate(90)

        .effect()
            .file(closest('jb2a.template_line_piercing.generic.01.orange'))
            .atLocation(token)
            .rotateTowards(target)
            .size({ width: widthUnits, height: widthUnits / 2 }, { gridUnits: true })
            .spriteOffset({ x: -1, y: -0.5 }, { gridUnits: true })
            .filter('ColorMatrix', { saturate: 0.5, hue: -20 })
            .rotate(-90)

        .effect()
            .file(closest('jb2a.template_line_piercing.generic.01.orange'))
            .atLocation(token)
            .rotateTowards(target)
            .size({ width: widthUnits, height: widthUnits / 2 }, { gridUnits: true })
            .spriteOffset({ x: -3.25, y: 0 }, { gridUnits: true })
            .spriteScale({ x: 3 })
            .filter('ColorMatrix', { saturate: 0.5, hue: -20 })
            .rotate(-180)

        .wait(750);

    // Heavy caster recoil kickback and shudder via .motion()
    if (motionToken) {
        const recoilMotion = sequence.motion(motionToken);
        if (length > 0) {
            recoilMotion.moveBy(recoilDelta, {
                duration: 250,
                returnDuration: 750,
                ease: 'easeOutCubic',
                easeOut: 'easeInSine',
            });
        }
        recoilMotion.noise({
            strength: { x: 20, y: 24 },
            frequency: 500,
            duration: 2500,
            rotationStrength: 70,
            fadeOutDuration: 1500,
        });
    }

    // Backblast velocity cone, camera shake, and triple-layered snipe beam
    sequence
        .effect()
            .file(closest('eskie.velocity.01.white'))
            .atLocation(token, { ignoreMotion: true })
            .rotateTowards(target)
            .scaleToObject(5, { considerTokenScale: true })
            .spriteOffset({ x: -3 * widthUnits, y: 0 }, { gridUnits: true })
            .filter('ColorMatrix', { brightness: 0 })
            .opacity(0.25)

        .canvasPan()
            .shake({ duration: 500, strength: 4, rotation: false, fadeOut: 500 })

        .effect()
            .file(closest('jb2a.bullet.Snipe.orange'))
            .atLocation(token, { ignoreMotion: true })
            .stretchTo(target)
            .randomizeMirrorY()
            .scale(2.5)
            .zIndex(1)

        .effect()
            .file(closest('jb2a.bullet.Snipe.orange'))
            .atLocation(token, { ignoreMotion: true })
            .stretchTo(target)
            .randomizeMirrorY()
            .scale(2.5)
            .spriteOffset({ x: 0.2, y: -0.115 }, { gridUnits: true })
            .zIndex(0.9)

        .effect()
            .file(closest('jb2a.bullet.Snipe.orange'))
            .atLocation(token, { ignoreMotion: true })
            .stretchTo(target)
            .randomizeMirrorY()
            .scale(2.5)
            .spriteOffset({ x: 0.2, y: 0.115 }, { gridUnits: true })
            .zIndex(0.9)

        .effect()
            .file(closest('jb2a.ranged.01.projectile.01.dark_purple'))
            .atLocation(token, { ignoreMotion: true })
            .stretchTo(target)
            .scale(1.75)
            .playbackRate(1.5)
            .filter('ColorMatrix', { saturate: 2, hue: 100 });

    // Target hit shudder via .motion()
    if (motionTarget) {
        sequence
            .motion(motionTarget)
            .delay(250)
            .noise({ strength: 12, frequency: 20, duration: 400 });
    }

    // Critical impact flash on target
    sequence
        .effect()
            .file(closest('eskie.damage.critical.01.red'))
            .atLocation(target)
            .scaleToObject(4, { considerTokenScale: true })
            .randomRotation();

    return sequence;
}

async function play(token: Token, target: Token, config: FinalShotConfig = {}): Promise<any> {
    const sequence = await create(token, target, config);
    if (sequence) return sequence.play();
}

async function stop(_token: Token, _target?: Token, _config: FinalShotConfig = {}): Promise<void> {
    // Transient ranged attack effect
}

export const finalShot = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('finalShot', 'ranged-target', 'eskie.effect.finalShot', DEFAULT_CONFIG, '0.0.1', 'Final Shot', { systems: ['pf2e'] });
