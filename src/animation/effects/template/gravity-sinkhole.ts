// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { template as templatelib } from '../../../lib/templates.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { computeCenterDelta, resolveMotionTarget } from '../../utils/motion.js';
import { normalizeTargets, TargetInput } from '../../utils/targets.js';

export interface GravitySinkholeConfig {
    id?: string;
    radius?: number;
    darkenMap?: boolean;
    pullTargets?: boolean;
    targets?: TargetInput;
    template?: MeasuredTemplateDocument;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: GravitySinkholeConfig = {
    id: 'gravitySinkhole',
    radius: 20,
    darkenMap: true,
    pullTargets: true,
    targets: undefined,
    sound: { ...DEFAULT_SOUND_CONFIG },
};

interface GridSquare {
    x: number;
    y: number;
    distanceToCenter: number;
}

interface SinkholeAssignment {
    target: Token;
    position: { x: number; y: number };
}

function hasBlfxAssets(): boolean {
    return Boolean(
        game.modules.get('boss-loot-assets-premium')?.active
        || game.modules.get('boss-loot-assets-free')?.active
    );
}

function assignTargetsAroundCenter(
    targets: Token[],
    center: { x: number; y: number },
    gridSize: number
): SinkholeAssignment[] {
    if (targets.length === 0) return [];

    // Generate concentric grid squares around the sinkhole center until enough exist for all targets
    let availableSquares: GridSquare[] = [];
    let gridRadius = 1;

    while (availableSquares.length < targets.length) {
        availableSquares = [];
        for (let gx = -gridRadius; gx < gridRadius; gx++) {
            for (let gy = -gridRadius; gy < gridRadius; gy++) {
                const x = center.x + ((gx + 0.5) * gridSize);
                const y = center.y + ((gy + 0.5) * gridSize);
                availableSquares.push({
                    x,
                    y,
                    distanceToCenter: Math.hypot(x - center.x, y - center.y),
                });
            }
        }
        gridRadius++;
    }

    // Closest targets claim their destination square first
    const sortedTargets = [...targets].sort((a, b) => {
        const ca = adapter.getCenter(a);
        const cb = adapter.getCenter(b);
        const distA = Math.hypot((ca?.x ?? 0) - center.x, (ca?.y ?? 0) - center.y);
        const distB = Math.hypot((cb?.x ?? 0) - center.x, (cb?.y ?? 0) - center.y);
        return distA - distB;
    });

    const assignments: SinkholeAssignment[] = [];

    for (const target of sortedTargets) {
        const targetCenter = adapter.getCenter(target);
        availableSquares.sort((a, b) => {
            if (a.distanceToCenter !== b.distanceToCenter) {
                return a.distanceToCenter - b.distanceToCenter;
            }
            const distA = Math.hypot(a.x - (targetCenter?.x ?? 0), a.y - (targetCenter?.y ?? 0));
            const distB = Math.hypot(b.x - (targetCenter?.x ?? 0), b.y - (targetCenter?.y ?? 0));
            return distA - distB;
        });

        const selected = availableSquares.shift();
        if (!selected) continue;

        assignments.push({
            target,
            position: { x: selected.x, y: selected.y },
        });
    }

    return assignments;
}

async function create(token: Token, config: GravitySinkholeConfig = {}): Promise<Sequence | null> {
    if (!token) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, radius, darkenMap, pullTargets, template, sound } = mConfig;

    const cfg = {
        t: 'circle',
        distance: radius,
        radius,
        icon: token.document.texture.src ?? '',
        label: 'Gravity Sinkhole',
        snap: { position: 240 },
        token,
    };

    const [primary, _secondary, center] = await templatelib.getPosition(template, cfg);
    if (!primary && !center) return null;

    const placementPos = center ?? primary;
    const gridSize = adapter.getGridSize();
    const tokenWidth = adapter.getTokenDimensions(token).widthUnits;
    const rawTargets = config.targets !== undefined ? config.targets : game.user.targets;
    const targetList = normalizeTargets(rawTargets);

    const pullAssignments = pullTargets
        ? assignTargetsAroundCenter(targetList, placementPos, gridSize)
        : [];

    const sequence = new Sequence();
    applySound(sequence, sound);

    // Optional dimmed background overlay
    const bg = adapter.getSceneBackground(canvas.scene);
    if (darkenMap && bg?.src) {
        const sceneCenter = adapter.getSceneCenter(canvas.scene);
        const sceneDimensions = adapter.getSceneDimensions(canvas.scene);
        sequence.effect()
            .name(id)
            .file(closest(bg.src))
            .atLocation(sceneCenter)
            .size(
                {
                    width: sceneDimensions.sceneRect.width / sceneDimensions.size,
                    height: sceneDimensions.sceneRect.height / sceneDimensions.size,
                },
                { gridUnits: true }
            )
            .fadeIn(2000)
            .fadeOut(2250)
            .filter('ColorMatrix', { brightness: 0 })
            .belowTiles()
            .opacity(0.5)
            .spriteOffset({ x: -bg.offsetX, y: -bg.offsetY });
    }

    // Caster arcane invocation toward the sinkhole focal point
    sequence
        .effect()
            .file(closest('eskie.casting.arcane.01.side.loop.purple'))
            .attachTo(token)
            .rotateTowards(placementPos)
            .scaleToObject(2)
            .spriteOffset({ x: -0.5 * tokenWidth }, { gridUnits: true })
            .zIndex(1)

        .wait(250)

        // Spatial crack forming at the singularity center
        .effect()
            .file(closest('jb2a.shatter.dark_red'))
            .atLocation(placementPos)
            .scaleToObject(0.5)
            .filter('ColorMatrix', { hue: -50 })
            .zIndex(4)

        .wait(500);

    // Optional BLFX singularity flash (guarded cleanly)
    if (hasBlfxAssets()) {
        sequence.effect()
            .file(closest('blfx.spell.impact.flash.color4'))
            .atLocation(placementPos)
            .scaleToObject(0.25)
            .zIndex(1)
            .filter('ColorMatrix', { brightness: 0 })
            .duration(3000)
            .fadeOut(500);
    }

    // Collapsing gravity void and shockwave border
    sequence
        .effect()
            .file(closest('eskie.void.01.purple'))
            .atLocation(placementPos)
            .scaleToObject(1.95)
            .belowTokens()
            .scaleIn(0, 500, { ease: 'easeOutCubic' })
            .scaleOut(0, 500, { ease: 'easeInBack' })
            .duration(1000)

        .effect()
            .delay(400)
            .file(closest('jb2a.extras.tmfx.border.circle.outpulse.01.fast'))
            .atLocation(placementPos)
            .scaleToObject(1.15)
            .belowTokens()
            .filter('ColorMatrix', { brightness: 0 })
            .opacity(0.5);

    // Pull targets inward concurrently via Sequencer 4.3.1 .motion() + post-impact force burst
    const movedTargets: Array<{ target: Token; dest: { x: number; y: number } }> = [];

    for (const assignment of pullAssignments) {
        const target = assignment.target;
        const dest = assignment.position;
        const targetRotation = adapter.getTokenRotation(target);
        const delta = computeCenterDelta(target, dest);
        const travelDist = Math.hypot(delta.x, delta.y);
        const motionTarget = resolveMotionTarget(target);

        if (motionTarget && travelDist >= 1) {
            sequence.motion(motionTarget)
                .moveBy(delta, {
                    delay: 250,
                    duration: 750,
                    ease: 'easeInBack',
                    return: false,
                })
                .persistUntilUpdate();
            movedTargets.push({ target, dest });
        }

        // Post-pull impact vibration ghost
        sequence.effect()
            .delay(1000)
            .copySprite(target)
            .spriteRotation(-targetRotation)
            .attachTo(target, { bindAlpha: false, bindVisibility: false })
            .scaleToObject(1, { considerTokenScale: true })
            .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
            .opacity(0.5)
            .duration(1750)
            .fadeOut(250)
            .zIndex(3);

        // Crushing force damage burst
        sequence.effect()
            .delay(1000)
            .file(closest('eskie.damage.force.01.lightpurple'))
            .attachTo(target, { bindAlpha: false, bindVisibility: false })
            .scaleToObject(2, { considerTokenScale: true })
            .zIndex(3.5);
    }

    // Commit DB teleportTo once the 250ms-delayed + 750ms-duration inward pull completes
    if (movedTargets.length > 0) {
        sequence.wait(1000);
        for (const moved of movedTargets) {
            sequence.animation()
                .on(moved.target)
                .teleportTo(moved.dest, { relativeToCenter: true })
                .snapToGrid();
        }
    }

    return sequence;
}

async function play(token: Token, config: GravitySinkholeConfig = {}): Promise<any> {
    const sequence = await create(token, config);
    if (sequence) return sequence.play();
}

async function stop(token: Token, config: GravitySinkholeConfig = {}): Promise<void> {
    const { id } = adapter.mergeObject(DEFAULT_CONFIG, config);
    await Sequencer.EffectManager.endEffects({ name: id });
    if (token) {
        await Sequencer.EffectManager.endEffects({ name: id, object: token });
    }
}

export const gravitySinkhole: AnimationEffectModule<GravitySinkholeConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('gravitySinkhole', 'template', 'eskie.effect.gravitySinkhole', DEFAULT_CONFIG, '0.0.1', 'Gravity Sinkhole', { systems: ['dnd5e'] });
