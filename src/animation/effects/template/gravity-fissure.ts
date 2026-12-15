// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { template as templatelib } from '../../../lib/templates.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { computeCenterDelta, resolveMotionTarget } from '../../utils/motion.js';
import { normalizeTargets, TargetInput } from '../../utils/targets.js';

export interface GravityFissureConfig {
    id?: string;
    distance?: number;
    width?: number;
    effectDistance?: number;
    darkenMap?: boolean;
    pullTargets?: boolean;
    targets?: TargetInput;
    template?: MeasuredTemplateDocument;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: GravityFissureConfig = {
    id: 'gravityFissure',
    distance: 100,
    width: 5,
    effectDistance: 2,
    darkenMap: true,
    pullTargets: true,
    targets: undefined,
    sound: { ...DEFAULT_SOUND_CONFIG },
};

interface RaySpace {
    key: string;
    x: number;
    y: number;
}

interface TargetPullAssignment {
    target: Token;
    closestPoint: { x: number; y: number };
    distanceToLine: number;
    point: { x: number; y: number } | null;
}

function collectRayGridSpaces(
    lineStart: { x: number; y: number },
    lineEnd: { x: number; y: number },
    gridSize: number
): RaySpace[] {
    const lineX = lineEnd.x - lineStart.x;
    const lineY = lineEnd.y - lineStart.y;
    const lineLength = Math.hypot(lineX, lineY);
    if (lineLength < 1) return [];

    const sampleDistance = Math.max(1, gridSize / 10);
    const sampleCount = Math.max(1, Math.ceil(lineLength / sampleDistance));
    const seen = new Set<string>();
    const spaces: RaySpace[] = [];

    for (let i = 0; i <= sampleCount; i++) {
        const progress = i / sampleCount;
        const samplePoint = {
            x: lineStart.x + (lineX * progress),
            y: lineStart.y + (lineY * progress),
        };
        const center = adapter.getGridCellCenter(samplePoint);
        const key = `${Math.round(center.x)},${Math.round(center.y)}`;
        if (seen.has(key)) continue;
        seen.add(key);
        spaces.push({ key, x: center.x, y: center.y });
    }

    return spaces;
}

function assignTargetsToRaySpaces(
    targets: Token[],
    lineStart: { x: number; y: number },
    lineEnd: { x: number; y: number },
    raySpaces: RaySpace[],
    maxDistancePx: number
): TargetPullAssignment[] {
    const lineX = lineEnd.x - lineStart.x;
    const lineY = lineEnd.y - lineStart.y;
    const lineLengthSquared = (lineX * lineX) + (lineY * lineY);
    if (lineLengthSquared === 0 || raySpaces.length === 0) return [];

    const assignments: TargetPullAssignment[] = [];

    for (const target of targets) {
        const center = adapter.getCenter(target);
        if (!center) continue;

        const targetX = center.x - lineStart.x;
        const targetY = center.y - lineStart.y;
        const rawProgress = ((targetX * lineX) + (targetY * lineY)) / lineLengthSquared;
        const progress = Math.max(0, Math.min(1, rawProgress));
        const closestPoint = {
            x: lineStart.x + (lineX * progress),
            y: lineStart.y + (lineY * progress),
        };
        const distanceToLine = Math.hypot(closestPoint.x - center.x, closestPoint.y - center.y);
        if (distanceToLine > maxDistancePx) continue;

        assignments.push({
            target,
            closestPoint,
            distanceToLine,
            point: null,
        });
    }

    // Closest targets claim their nearest ray space first
    assignments.sort((a, b) => a.distanceToLine - b.distanceToLine);

    const claimed = new Set<string>();
    for (const entry of assignments) {
        const available = raySpaces
            .filter((space) => !claimed.has(space.key))
            .sort((a, b) => {
                const distA = Math.hypot(a.x - entry.closestPoint.x, a.y - entry.closestPoint.y);
                const distB = Math.hypot(b.x - entry.closestPoint.x, b.y - entry.closestPoint.y);
                return distA - distB;
            });

        const selected = available[0];
        if (!selected) continue;

        entry.point = { x: selected.x, y: selected.y };
        claimed.add(selected.key);
    }

    return assignments.filter((entry) => Boolean(entry.point));
}

async function create(token: Token, config: GravityFissureConfig = {}): Promise<Sequence | null> {
    if (!token) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, distance, width, effectDistance, darkenMap, pullTargets, template, sound } = mConfig;

    const cfg = {
        t: 'ray',
        type: 'ray',
        distance,
        width,
        location: { obj: token, lockToEdge: true },
        icon: token.document.texture.src ?? '',
        label: 'Gravity Fissure',
        gridHighlight: true,
        borderAlpha: 0,
        token,
    };

    const [primary, secondary] = await templatelib.getPosition(template, cfg);
    if (!primary || !secondary || primary.cancelled || primary.error) return null;

    const lineLength = Math.hypot(secondary.x - primary.x, secondary.y - primary.y);
    if (lineLength < 1) return null;

    const gridSize = adapter.getGridSize();
    const tokenWidth = adapter.getTokenDimensions(token).widthUnits;
    const rawTargets = config.targets !== undefined ? config.targets : game.user.targets;
    const targetList = normalizeTargets(rawTargets);

    const raySpaces = collectRayGridSpaces(primary, secondary, gridSize);
    const pullAssignments = pullTargets
        ? assignTargetsToRaySpaces(targetList, primary, secondary, raySpaces, (effectDistance ?? 2) * gridSize)
        : [];

    const sequence = new Sequence();
    applySound(sequence, sound);

    // Optional scene background darkening overlay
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
            .fadeIn(500)
            .fadeOut(4000)
            .duration(5000)
            .filter('ColorMatrix', { brightness: 0 })
            .belowTiles()
            .opacity(0.6)
            .spriteOffset({ x: -bg.offsetX, y: -bg.offsetY });
    }

    // Opening earth-rumble camera shake and caster gravitational charge
    sequence
        .canvasPan()
            .shake({ duration: 1000, strength: 0.5, rotation: false, fadeOut: 500 })

        .effect()
            .file(closest('jb2a.aura_themed.01.inward.loop.metal.01.grey'))
            .attachTo(token)
            .rotateTowards(secondary)
            .scaleToObject(3)
            .spriteScale({ x: 0.35, y: 1 })
            .spriteOffset({ x: -0.1 * tokenWidth }, { gridUnits: true })
            .fadeIn(750)
            .fadeOut(250)
            .duration(1000)

        .effect()
            .file(closest('eskie.casting.arcane.02.side.one_shot.purple'))
            .attachTo(token)
            .rotateTowards(secondary)
            .scaleToObject(1.5)
            .spriteOffset({ x: -0.25 * tokenWidth }, { gridUnits: true })
            .zIndex(1)
            .waitUntilFinished(-1400);

    // Queue concurrent target gravitational pull visuals & Sequencer 4.3.1 .motion() moves
    const movedTargets: Array<{ target: Token; dest: { x: number; y: number } }> = [];

    for (const assignment of pullAssignments) {
        const dest = assignment.point;
        if (!dest) continue;

        const target = assignment.target;
        const targetRotation = adapter.getTokenRotation(target);
        const delta = computeCenterDelta(target, dest);
        const travelDist = Math.hypot(delta.x, delta.y);
        const motionTarget = resolveMotionTarget(target);

        // Blurred pre-pull strain ghost (kept on copySprite for PIXI Blur filter parity)
        sequence.effect()
            .copySprite(target)
            .spriteRotation(-targetRotation)
            .attachTo(target, { bindAlpha: false, bindRotation: false, local: false })
            .scaleToObject(1, { considerTokenScale: true })
            .spriteScale({ x: 1, y: 1 })
            .loopProperty('spriteContainer', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
            .opacity(0.5)
            .filter('Blur', { blurX: 15, blurY: 0 })
            .fadeOut(250)
            .duration(1000)
            .zIndex(1);

        // Directional gravity tether pulling toward the assigned fissure space
        sequence.effect()
            .file(closest('eskie.buff.loop.simple.blue'))
            .attachTo(target, { bindAlpha: false })
            .rotateTowards(dest)
            .scaleToObject(1)
            .spriteRotation(90)
            .spriteScale({ x: 1, y: 1.5 })
            .spriteOffset({ x: -0.4 }, { gridUnits: true })
            .filter('ColorMatrix', { saturate: -1, brightness: 0 })
            .loopProperty('spriteContainer', 'position.x', { from: 0, to: 0.5, duration: 50, pingPong: true, gridUnits: true })
            .playbackRate(1.5)
            .zIndex(2)
            .duration(1000);

        // Physical slide along canvas via .motion().moveBy() handed off to teleportTo after travel
        if (motionTarget && travelDist >= 1) {
            sequence.motion(motionTarget)
                .moveBy(delta, {
                    delay: 750,
                    duration: 750,
                    ease: 'easeOutExpo',
                    return: false,
                })
                .persistUntilUpdate();
            movedTargets.push({ target, dest });
        }

        // Post-pull gravitational shudder ghost
        sequence.effect()
            .delay(750)
            .copySprite(target)
            .spriteRotation(-targetRotation)
            .attachTo(target, { bindAlpha: false, bindVisibility: false })
            .scaleToObject(1, { considerTokenScale: true })
            .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
            .opacity(0.5)
            .duration(1750)
            .fadeOut(250)
            .zIndex(3);

        // Shattering gravitational crush impact
        sequence.effect()
            .delay(750)
            .file(closest('jb2a.shatter.dark_red'))
            .attachTo(target, { bindAlpha: false, bindVisibility: false })
            .scaleToObject(2, { considerTokenScale: true })
            .filter('ColorMatrix', { hue: -50 })
            .startTime(1500)
            .zIndex(4);
    }

    // Fissure rift tears ripping open along the ray
    sequence
        .wait(500)

        .canvasPan()
            .delay(300)
            .shake({ duration: 500, strength: 5, rotation: false, fadeOut: 500 })

        .effect()
            .file(closest('eskie.environment.portal.tear.01.center.one_shot.full.purple'))
            .atLocation(primary)
            .rotateTowards(secondary)
            .size({ width: 2.5, height: 16 }, { gridUnits: true })
            .belowTokens()
            .spriteOffset({ x: 4.5, y: 0.15 }, { gridUnits: true })
            .playbackRate(1.25)
            .spriteRotation(90)

        .effect()
            .file(closest('eskie.environment.portal.tear.01.center.one_shot.full.purple'))
            .atLocation(primary)
            .rotateTowards(secondary)
            .size({ width: 2.5, height: 16 }, { gridUnits: true })
            .belowTokens()
            .spriteOffset({ x: 14.5, y: -0.15 }, { gridUnits: true })
            .playbackRate(1.25)
            .spriteRotation(270);

    // Commit DB teleportTo once the 750ms-delayed + 750ms-duration pull motions complete (1500ms total)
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

async function play(token: Token, config: GravityFissureConfig = {}): Promise<any> {
    const sequence = await create(token, config);
    if (sequence) return sequence.play();
}

async function stop(token: Token, config: GravityFissureConfig = {}): Promise<void> {
    const { id } = adapter.mergeObject(DEFAULT_CONFIG, config);
    await Sequencer.EffectManager.endEffects({ name: id });
    if (token) {
        await Sequencer.EffectManager.endEffects({ name: id, object: token });
    }
}

export const gravityFissure: AnimationEffectModule<GravityFissureConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('gravityFissure', 'template', 'eskie.effect.gravityFissure', DEFAULT_CONFIG, '0.0.1', 'Gravity Fissure', { systems: ['dnd5e'] });
