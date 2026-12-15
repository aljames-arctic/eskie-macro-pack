// Original Author: .eskie
// Modular Conversion: bakanabaka

import { MODULE_ID } from '../../../lib/constants.js';
import { absolutePath, closest } from '../../../lib/filemanager.js';
import { log } from '../../../lib/logger.js';
import { settingsOverride } from '../../../lib/settings.js';
import { template as templatelib } from '../../../lib/templates.js';
import { adapter } from '../../../adapters/index.js';
import { socket } from '../../../adapters/modules/socketlib/socketlib-module-adapter.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { normalizeTargets, TargetInput } from '../../utils/targets.js';

export type FeyStepSeason = 'autumn' | 'spring' | 'summer' | 'winter';

export interface FeyStepConfig {
    id?: string;
    season?: FeyStepSeason;
    padding?: number;
    useMask?: boolean;
    targets?: TargetInput;
    template?: MeasuredTemplateDocument;
    sound?: SoundConfig;
    [key: string]: unknown;
}

interface SeasonVisualSpec {
    title: string;
    tileBaseOut: string;
    tileBaseIn: string;
    effectOut: string;
    effectIn: string;
    effectOutHue?: number;
    castCenter: string;
    castSide?: string;
    auraFile: string;
    auraHue?: number;
    particleFile: string;
    particleHue?: number;
    burstFile: string;
    burstStartTime?: number;
    burstFilter?: Record<string, number>;
}

const SEASON_SPECS: Record<FeyStepSeason, SeasonVisualSpec> = {
    autumn: {
        title: 'Autumn',
        tileBaseOut: 'eskie.texture_mask.tile_base.leaves.01',
        tileBaseIn: 'eskie.texture_mask.tile_base.leaves.01_reversed',
        effectOut: 'eskie.nature.leaves.token_mask.01.orangeyellow',
        effectIn: 'eskie.nature.leaves.token_mask.01_reversed.orangeyellow',
        castCenter: 'eskie.casting.nature.02.center.one_shot.orange',
        auraFile: 'jb2a.aura_themed.01.orbit.loop.nature.01.green',
        auraHue: -50,
        particleFile: 'eskie.nature.leaves.particle.01.orangeyellow',
        burstFile: 'jb2a.impact_themed.heart.02.pink',
        burstFilter: { hue: 100 },
    },
    spring: {
        title: 'Spring',
        tileBaseOut: 'eskie.texture_mask.tile_base.leaves.01',
        tileBaseIn: 'eskie.texture_mask.tile_base.leaves.01_reversed',
        effectOut: 'eskie.nature.leaves.token_mask.01.greenpink',
        effectIn: 'eskie.nature.leaves.token_mask.01_reversed.greenpink',
        castCenter: 'eskie.casting.nature.02.center.one_shot.green',
        castSide: 'eskie.casting.nature.02.side.one_shot.green',
        auraFile: 'jb2a.aura_themed.01.orbit.loop.nature.01.green',
        particleFile: 'eskie.nature.leaves.particle.01.greenpink',
        burstFile: 'jb2a.misty_step.02.green',
        burstStartTime: 2000,
        burstFilter: { saturate: -0.25, hue: -25 },
    },
    summer: {
        title: 'Summer',
        tileBaseOut: 'eskie.texture_mask.tile_base.leaves.01',
        tileBaseIn: 'eskie.texture_mask.tile_base.leaves.01_reversed',
        effectOut: 'eskie.nature.leaves.token_mask.01.yellow',
        effectIn: 'eskie.nature.leaves.token_mask.01_reversed.yellow',
        castCenter: 'eskie.casting.nature.02.center.one_shot.yellow',
        auraFile: 'jb2a.aura_themed.01.orbit.loop.nature.01.green',
        auraHue: -25,
        particleFile: 'eskie.nature.leaves.particle.01.yellow',
        burstFile: 'jb2a.misty_step.02.yellow',
        burstStartTime: 2000,
    },
    winter: {
        title: 'Winter',
        tileBaseOut: 'eskie.texture_mask.tile_base.flower.01',
        tileBaseIn: 'eskie.texture_mask.tile_base.flower.01_reversed',
        effectOut: 'eskie.nature.flower.token_mask.01.white',
        effectIn: 'eskie.nature.flower.token_mask.01_reversed.white',
        effectOutHue: 150,
        castCenter: 'eskie.casting.nature.02.center.one_shot.white',
        auraFile: 'jb2a.aura_themed.01.orbit.loop.cold.01.blue',
        particleFile: 'eskie.nature.flower.particle.01.white',
        particleHue: 150,
        burstFile: 'jb2a.misty_step.02.blue',
        burstStartTime: 2000,
        burstFilter: { saturate: -0.75, brightness: 1.5 },
    },
};

const DEFAULT_CONFIG: FeyStepConfig = {
    id: 'feyStep',
    season: 'autumn',
    padding: 1,
    useMask: true,
    targets: undefined,
    sound: { ...DEFAULT_SOUND_CONFIG },
};

const DEFAULT_CONFIG_AUTUMN: FeyStepConfig = { ...DEFAULT_CONFIG, id: 'feyStepAutumn', season: 'autumn' };
const DEFAULT_CONFIG_SPRING: FeyStepConfig = { ...DEFAULT_CONFIG, id: 'feyStepSpring', season: 'spring' };
const DEFAULT_CONFIG_SUMMER: FeyStepConfig = { ...DEFAULT_CONFIG, id: 'feyStepSummer', season: 'summer' };
const DEFAULT_CONFIG_WINTER: FeyStepConfig = { ...DEFAULT_CONFIG, id: 'feyStepWinter', season: 'winter' };

interface MaskTileBundle {
    revealTile: any;
    bgMaskTile: any;
    shapeMaskTile: any;
    tileIds: string[];
}

function hasBlfxAssets(): boolean {
    return Boolean(
        game.modules.get('boss-loot-assets-premium')?.active
        || game.modules.get('boss-loot-assets-free')?.active
    );
}

function resolveSeason(season?: string): FeyStepSeason {
    if (season === 'spring' || season === 'summer' || season === 'winter' || season === 'autumn') {
        return season;
    }
    return 'autumn';
}

async function createMaskTileBundle(
    teleportToken: Token,
    centerPos: { x: number; y: number },
    tileBaseKey: string,
    padding: number,
    flagLabel: string
): Promise<MaskTileBundle | null> {
    const gridSize = adapter.getGridSize();
    const { widthUnits, heightUnits } = adapter.getTokenDimensions(teleportToken);
    const maskWidthPx = gridSize * (widthUnits * padding);
    const maskHeightPx = gridSize * (heightUnits * padding);
    const tokenWidthPx = gridSize * widthUnits;
    const tokenHeightPx = gridSize * heightUnits;

    const maskOrigin = adapter.getTilePlacementOrigin(centerPos, maskWidthPx, maskHeightPx);
    const shapeOrigin = adapter.getTilePlacementOrigin(centerPos, tokenWidthPx, tokenHeightPx);
    const tileBaseSrc = absolutePath(tileBaseKey) ?? tileBaseKey;

    const baseVideoTile = {
        'texture.src': tileBaseSrc,
        alpha: 0,
        hidden: false,
        x: maskOrigin.x,
        y: maskOrigin.y,
        video: {
            autoplay: false,
            loop: false,
            volume: 0,
        },
        width: maskWidthPx,
        height: maskHeightPx,
        flags: {
            [MODULE_ID]: {
                feyStep: flagLabel,
            },
        },
    };

    const bgVideoTile = adapter.deepClone(baseVideoTile);
    const shapeTile = {
        'texture.src': teleportToken.document.texture.src,
        alpha: 0,
        hidden: false,
        x: shapeOrigin.x,
        y: shapeOrigin.y,
        rotation: adapter.getTokenRotation(teleportToken),
        width: tokenWidthPx,
        height: tokenHeightPx,
        'texture.scaleX': teleportToken.document.texture.scaleX ?? 1,
        'texture.scaleY': teleportToken.document.texture.scaleY ?? 1,
        flags: {
            [MODULE_ID]: {
                feyStep: flagLabel,
            },
        },
    };

    const results = await Promise.allSettled([
        socket.tile.create(baseVideoTile),
        socket.tile.create(bgVideoTile),
        socket.tile.create(shapeTile),
    ]);

    const createdDocs = results
        .filter((res): res is PromiseFulfilledResult<any[]> => res.status === 'fulfilled')
        .map((res) => res.value?.[0])
        .filter(Boolean);

    if (createdDocs.length < 3) {
        const partialIds = createdDocs.map((doc) => doc.id).filter(Boolean);
        if (partialIds.length > 0) {
            try {
                await socket.tile.destroy(partialIds, { detach: false });
            } catch (err) {
                log.warn('feyStep.createMaskTileBundle | Failed to roll back partial mask tiles:', err);
            }
        }
        return null;
    }

    const [revealDoc, bgMaskDoc, shapeMaskDoc] = createdDocs;
    const tileIds = [revealDoc.id, bgMaskDoc.id, shapeMaskDoc.id];

    try {
        await Promise.all(tileIds.map((tileId) => socket.tile.sync(tileId)));
    } catch (err) {
        log.warn('feyStep.createMaskTileBundle | Failed to sync mask tiles; rolling back:', err);
        await socket.tile.destroy(tileIds, { detach: false });
        return null;
    }

    return {
        revealTile: adapter.getPlaceable(revealDoc.id) ?? revealDoc,
        bgMaskTile: adapter.getPlaceable(bgMaskDoc.id) ?? bgMaskDoc,
        shapeMaskTile: adapter.getPlaceable(shapeMaskDoc.id) ?? shapeMaskDoc,
        tileIds,
    };
}

function resetTileVideoTime(tileRef: any, timeSec: number): void {
    const placeable = tileRef?.object ?? tileRef?._object ?? tileRef;
    const sourceEl = placeable?.sourceElement;
    if (sourceEl) {
        sourceEl.currentTime = timeSec;
    }
}

function _addSeasonalOrbitAndParticles(
    sequence: Sequence,
    spec: SeasonVisualSpec,
    effectName: string,
    anchorPos: { x: number; y: number },
    teleportToken: Token,
    delayMs: number
): void {
    const aura = sequence.effect();
    if (delayMs > 0) aura.delay(delayMs);
    aura
        .name(effectName)
        .file(closest(spec.auraFile))
        .atLocation(anchorPos)
        .scaleToObject(3.5)
        .belowTokens()
        .zIndex(1)
        .fadeIn(500)
        .scaleIn(0, 2500, { ease: 'easeOutCubic' })
        .fadeOut(2500)
        .duration(4250);
    if (spec.auraHue !== undefined) {
        aura.filter('ColorMatrix', { hue: spec.auraHue });
    }

    const particles = sequence.effect();
    if (delayMs > 0) particles.delay(delayMs);
    particles
        .file(closest(spec.particleFile))
        .attachTo(teleportToken, { bindAlpha: false, bindVisibility: false, bindRotation: true })
        .scaleToObject(1.3)
        .duration(3000)
        .fadeIn(500)
        .fadeOut(1500)
        .zIndex(2);
    if (spec.particleHue !== undefined) {
        particles.filter('ColorMatrix', { hue: spec.particleHue });
    }
}

function _addSeasonalBurst(
    sequence: Sequence,
    spec: SeasonVisualSpec,
    effectName: string,
    anchorPos: { x: number; y: number },
    delayMs: number
): void {
    const burst = sequence.effect();
    if (delayMs > 0) burst.delay(delayMs);
    burst
        .name(effectName)
        .file(closest(spec.burstFile))
        .atLocation(anchorPos)
        .scaleToObject(1.5)
        .zIndex(3);
    if (spec.burstStartTime !== undefined) {
        burst.startTime(spec.burstStartTime);
    }
    if (spec.burstFilter) {
        burst.filter('ColorMatrix', spec.burstFilter);
    }
}

function _addSeasonalTargetEffects(
    sequence: Sequence,
    season: FeyStepSeason,
    targets: Token[],
    phase: 'out' | 'in'
): void {
    if (targets.length === 0) return;

    if (season === 'winter' && phase === 'out') {
        for (const target of targets) {
            const targetRotation = adapter.getTokenRotation(target);
            sequence.effect()
                .delay(2500)
                .file(closest('jb2a.toll_the_dead.blue.skull_smoke'))
                .attachTo(target)
                .scaleToObject(1.5)
                .filter('ColorMatrix', { saturate: -0.75, brightness: 1.5 });

            sequence.effect()
                .delay(2500)
                .copySprite(target)
                .spriteRotation(-targetRotation)
                .attachTo(target)
                .scaleToObject(1, { considerTokenScale: true })
                .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
                .opacity(0.5)
                .duration(1000)
                .fadeOut(250);
        }
        return;
    }

    if (season === 'autumn' && phase === 'in') {
        const includeBlfx = hasBlfxAssets();
        for (const target of targets) {
            const targetRotation = adapter.getTokenRotation(target);
            if (includeBlfx) {
                sequence.effect()
                    .delay(500)
                    .file(closest('blfx.misc.enchantment.4.heart_beat1.color3'))
                    .attachTo(target)
                    .scaleToObject(1);
            }

            sequence.effect()
                .delay(500)
                .copySprite(target)
                .spriteRotation(-targetRotation)
                .attachTo(target)
                .scaleToObject(1, { considerTokenScale: true })
                .fadeIn(500)
                .duration(8750)
                .fadeOut(1000)
                .opacity(0.75)
                .belowTokens()
                .filter('Glow', { color: 0xf9c05d, distance: 10, outerStrength: 4, innerStrength: 0 })
                .filter('ColorMatrix', { saturate: -0.2, brightness: 1.2 });

            sequence.effect()
                .delay(500)
                .file(closest('jb2a.template_circle.symbol.out_flow.heart.pink'))
                .attachTo(target)
                .scaleToObject(1.75, { considerTokenScale: true })
                .fadeIn(500)
                .duration(8750)
                .belowTokens()
                .fadeOut(1000)
                .filter('ColorMatrix', { hue: 100 });
        }
        return;
    }

    if (season === 'summer' && phase === 'in') {
        for (const target of targets) {
            const targetRotation = adapter.getTokenRotation(target);
            sequence.effect()
                .delay(500)
                .file(closest('eskie.damage.fire.01.orange'))
                .attachTo(target)
                .scaleToObject(1)
                .filter('ColorMatrix', { hue: 10 })
                .zIndex(1);

            sequence.effect()
                .delay(500)
                .copySprite(target)
                .spriteRotation(-targetRotation)
                .attachTo(target)
                .scaleToObject(1, { considerTokenScale: true })
                .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
                .opacity(0.5)
                .duration(1000)
                .fadeOut(250);
        }
    }
}

async function create(token: Token, config: FeyStepConfig = {}): Promise<Sequence | null> {
    if (!token) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const season = resolveSeason(mConfig.season);
    const spec = SEASON_SPECS[season];
    const padding = mConfig.padding ?? 1;
    const useMask = mConfig.useMask !== false;
    const id = mConfig.id ?? DEFAULT_CONFIG.id;

    const rawTargets = config.targets !== undefined ? config.targets : game.user.targets;
    const targetList = normalizeTargets(rawTargets);

    // Spring Fey Step teleports a targeted willing ally when one is targeted; otherwise teleports the caster
    const allyTarget = season === 'spring'
        ? targetList.find((t) => t.id !== token.id)
        : undefined;
    const teleportToken = allyTarget ?? token;
    const secondaryTargets = season === 'spring'
        ? []
        : targetList.filter((t) => t.id !== teleportToken.id);

    const tokenWidth = adapter.getTokenDimensions(teleportToken).widthUnits;
    const scaleX = teleportToken.document.texture.scaleX ?? 1;
    const cfg = {
        t: 'circle',
        distance: tokenWidth * scaleX * 2.5,
        snap: { position: tokenWidth % 2 === 0 ? 240 : 1 },
        gridHighlight: false,
        borderAlpha: 0,
        icon: teleportToken.document.texture.src ?? '',
        label: `Fey Step (${spec.title})`,
        token: teleportToken,
    };

    const [primary, _secondary, center] = await templatelib.getPosition(mConfig.template, cfg);
    if (!primary && !center) return null;

    const destPos = center ?? primary;
    const originPos = adapter.getCenter(teleportToken);
    const tokenRotation = adapter.getTokenRotation(teleportToken);
    const flagLabel = `${id} - ${teleportToken.id}`;
    const outEffectName = `${flagLabel} Out`;
    const inEffectName = `${flagLabel} In`;

    // Attempt to create V13/V14 synchronized mask tile bundles for Out and In phases
    let outTiles: MaskTileBundle | null = null;
    let inTiles: MaskTileBundle | null = null;

    if (useMask && originPos) {
        try {
            outTiles = await createMaskTileBundle(teleportToken, originPos, spec.tileBaseOut, padding, flagLabel);
            if (outTiles) {
                inTiles = await createMaskTileBundle(teleportToken, destPos, spec.tileBaseIn, padding, flagLabel);
                if (!inTiles) {
                    await socket.tile.destroy(outTiles.tileIds, { detach: false });
                    outTiles = null;
                }
            }
        } catch (err) {
            log.warn('feyStep.create | Mask tile setup unavailable; falling back to direct overlay teleport:', err);
            const cleanupIds = [...(outTiles?.tileIds ?? []), ...(inTiles?.tileIds ?? [])];
            if (cleanupIds.length > 0) {
                await socket.tile.destroy(cleanupIds, { detach: false });
            }
            outTiles = null;
            inTiles = null;
        }
    }

    const hasMaskBundles = Boolean(outTiles && inTiles);
    const bg = adapter.getSceneBackground(canvas.scene);
    const sceneCenter = adapter.getSceneCenter(canvas.scene);
    const sceneDimensions = adapter.getSceneDimensions(canvas.scene);

    const sequence = new Sequence();
    applySound(sequence, mConfig.sound);

    // --- Phase 1: Teleport Out ---
    if (allyTarget && spec.castSide) {
        const casterWidth = adapter.getTokenDimensions(token).widthUnits;
        sequence.effect()
            .file(closest(spec.castSide))
            .atLocation(token, { bindAlpha: false })
            .scaleToObject(1.5)
            .rotateTowards(teleportToken)
            .spriteOffset({ x: -0.25 * casterWidth }, { gridUnits: true })
            .zIndex(3);
    } else {
        sequence.effect()
            .file(closest(spec.castCenter))
            .atLocation(originPos ?? teleportToken, { bindAlpha: false })
            .scaleToObject(1.5)
            .zIndex(3);
    }

    if (hasMaskBundles && outTiles) {
        if (bg?.src) {
            sequence.effect()
                .name(outEffectName)
                .file(closest(bg.src))
                .atLocation(sceneCenter)
                .size(
                    {
                        width: sceneDimensions.sceneRect.width / sceneDimensions.size,
                        height: sceneDimensions.sceneRect.height / sceneDimensions.size,
                    },
                    { gridUnits: true }
                )
                .persist()
                .belowTokens()
                .mask(outTiles.bgMaskTile)
                .spriteOffset({ x: -bg.offsetX, y: -bg.offsetY })
                .syncGroup(outEffectName);
        }

        sequence.animation()
            .delay(250)
            .on(teleportToken)
            .opacity(0)
            .hide();

        sequence.effect()
            .name(outEffectName)
            .copySprite(teleportToken)
            .attachTo(teleportToken, { bindAlpha: false, bindVisibility: false, bindRotation: true })
            .scaleToObject(1, { considerTokenScale: true })
            .spriteRotation(-tokenRotation)
            .mask(outTiles.revealTile)
            .persist()
            .syncGroup(outEffectName);

        sequence.wait(250);

        const activeOutTiles = outTiles;
        sequence.thenDo(async () => {
            resetTileVideoTime(activeOutTiles.revealTile, 0);
            resetTileVideoTime(activeOutTiles.bgMaskTile, 0);
            await Promise.all([
                socket.tile.edit(activeOutTiles.bgMaskTile.id, { alpha: 1 }),
                socket.tile.edit(activeOutTiles.shapeMaskTile.id, { alpha: 1 }),
                socket.tile.edit(activeOutTiles.revealTile.id, { alpha: 1, video: { autoplay: true } }),
            ]);
        });
    } else {
        sequence.animation()
            .delay(250)
            .on(teleportToken)
            .opacity(0)
            .hide();
        sequence.wait(250);
    }

    _addSeasonalOrbitAndParticles(sequence, spec, outEffectName, originPos ?? destPos, teleportToken, 0);
    _addSeasonalBurst(sequence, spec, outEffectName, originPos ?? destPos, 2500);

    if (season === 'winter') {
        sequence.effect()
            .delay(2500)
            .name(outEffectName)
            .file(closest('eskie.smoke.07.white'))
            .atLocation(originPos ?? teleportToken)
            .scaleToObject(3.5)
            .belowTokens()
            .opacity(0.5);

        sequence.effect()
            .delay(2500)
            .file(closest('jb2a.impact.frost.blue.01'))
            .atLocation(originPos ?? teleportToken)
            .size(2.75, { gridUnits: true })
            .belowTokens()
            .opacity(0.5);
    }

    _addSeasonalTargetEffects(sequence, season, secondaryTargets, 'out');

    const dissolveOut = sequence.effect()
        .name(outEffectName)
        .file(closest(spec.effectOut))
        .attachTo(teleportToken, { bindAlpha: false, bindVisibility: false, bindRotation: false })
        .scaleToObject(padding)
        .zIndex(1)
        .startTime(10);

    if (hasMaskBundles && outTiles) {
        dissolveOut.mask(outTiles.shapeMaskTile).syncGroup(outEffectName);
    }
    if (spec.effectOutHue !== undefined) {
        dissolveOut.filter('ColorMatrix', { hue: spec.effectOutHue });
    }
    dissolveOut.waitUntilFinished(-250);

    // Hide out mask tiles before teleporting and cleaning up out effects/tiles
    if (hasMaskBundles && outTiles) {
        const activeOutTiles = outTiles;
        sequence.thenDo(async () => {
            await Promise.all(activeOutTiles.tileIds.map((tileId) => socket.tile.edit(tileId, { alpha: 0 })));
        });
        sequence.wait(500);
    }

    sequence.animation()
        .on(teleportToken)
        .teleportTo(destPos, { relativeToCenter: true })
        .waitUntilFinished();

    if (hasMaskBundles && outTiles) {
        const activeOutTiles = outTiles;
        sequence.thenDo(async () => {
            await Sequencer.EffectManager.endEffects({ name: outEffectName });
        });
        sequence.wait(500);
        sequence.thenDo(async () => {
            await socket.tile.destroy(activeOutTiles.tileIds, { detach: false });
        });
        sequence.wait(250);
    }

    // --- Phase 2: Teleport In ---
    if (hasMaskBundles && inTiles) {
        if (bg?.src) {
            sequence.effect()
                .name(inEffectName)
                .file(closest(bg.src))
                .atLocation(sceneCenter)
                .size(
                    {
                        width: sceneDimensions.sceneRect.width / sceneDimensions.size,
                        height: sceneDimensions.sceneRect.height / sceneDimensions.size,
                    },
                    { gridUnits: true }
                )
                .persist()
                .belowTokens()
                .mask(inTiles.bgMaskTile)
                .spriteOffset({ x: -bg.offsetX, y: -bg.offsetY })
                .syncGroup(inEffectName);
        }

        sequence.effect()
            .name(inEffectName)
            .copySprite(teleportToken)
            .attachTo(teleportToken, { bindAlpha: false, bindVisibility: false, bindRotation: true })
            .scaleToObject(1, { considerTokenScale: true })
            .spriteRotation(-tokenRotation)
            .mask(inTiles.revealTile)
            .persist()
            .syncGroup(inEffectName);

        sequence.wait(250);

        const activeInTiles = inTiles;
        sequence.thenDo(async () => {
            resetTileVideoTime(activeInTiles.revealTile, 0);
            resetTileVideoTime(activeInTiles.bgMaskTile, 5);
            await Promise.all([
                socket.tile.edit(activeInTiles.bgMaskTile.id, { alpha: 1 }),
                socket.tile.edit(activeInTiles.shapeMaskTile.id, { alpha: 1 }),
                socket.tile.edit(activeInTiles.revealTile.id, { alpha: 1, video: { autoplay: true } }),
            ]);
        });
    } else {
        sequence.wait(250);
    }

    _addSeasonalBurst(sequence, spec, inEffectName, destPos, 500);
    _addSeasonalOrbitAndParticles(sequence, spec, inEffectName, destPos, teleportToken, 500);

    if (season === 'autumn') {
        sequence.effect()
            .delay(500)
            .name(inEffectName)
            .file(closest('eskie.smoke.07.white'))
            .atLocation(destPos)
            .scaleToObject(3)
            .belowTokens()
            .opacity(0.5)
            .tint('#f9c05d');
    } else if (season === 'summer') {
        sequence.effect()
            .delay(500)
            .name(inEffectName)
            .file(closest('eskie.pulse.energy.02.fast.orange'))
            .atLocation(destPos)
            .scaleToObject(3.5)
            .filter('ColorMatrix', { hue: 10 });

        sequence.effect()
            .name(inEffectName)
            .file(closest('jb2a.cast_generic.fire.01.orange'))
            .atLocation(destPos)
            .scaleToObject(2)
            .zIndex(4)
            .filter('ColorMatrix', { hue: 10 });
    }

    _addSeasonalTargetEffects(sequence, season, secondaryTargets, 'in');

    const reformIn = sequence.effect()
        .name(inEffectName)
        .file(closest(spec.effectIn))
        .attachTo(teleportToken, { bindAlpha: false, bindVisibility: false, bindRotation: false })
        .scaleToObject(padding)
        .zIndex(1)
        .startTime(10);

    if (hasMaskBundles && inTiles) {
        reformIn.mask(inTiles.shapeMaskTile).syncGroup(inEffectName);
    }
    reformIn.waitUntilFinished();

    // Hide in mask tiles, reveal reformed token at destination, then release mask effects and destroy tiles
    if (hasMaskBundles && inTiles) {
        const activeInTiles = inTiles;
        sequence.thenDo(async () => {
            await Promise.all(activeInTiles.tileIds.map((tileId) => socket.tile.edit(tileId, { alpha: 0 })));
        });
    }

    sequence.animation()
        .on(teleportToken)
        .show(true)
        .opacity(1);

    if (hasMaskBundles && inTiles) {
        const activeInTiles = inTiles;
        sequence.wait(500);
        sequence.thenDo(async () => {
            await Sequencer.EffectManager.endEffects({ name: inEffectName });
        });
        sequence.wait(500);
        sequence.thenDo(async () => {
            await socket.tile.destroy(activeInTiles.tileIds, { detach: false });
        });
    }

    return sequence;
}

async function play(token: Token, config: FeyStepConfig = {}): Promise<any> {
    const sequence = await create(token, config);
    if (sequence) return sequence.play();
}

async function stop(token: Token, config: FeyStepConfig = {}): Promise<void> {
    if (!token) return;
    const { id } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const flagLabel = `${id} - ${token.id}`;
    const outEffectName = `${flagLabel} Out`;
    const inEffectName = `${flagLabel} In`;

    await Promise.all([
        Sequencer.EffectManager.endEffects({ name: outEffectName }),
        Sequencer.EffectManager.endEffects({ name: inEffectName }),
        Sequencer.EffectManager.endEffects({ name: flagLabel }),
    ]);

    const sceneTiles = Array.from((canvas.scene as any)?.tiles?.values?.() ?? []);
    const tileIds = sceneTiles
        .filter((tileDoc: any) => tileDoc.getFlag?.(MODULE_ID, 'feyStep') === flagLabel)
        .map((tileDoc: any) => tileDoc.id)
        .filter(Boolean);

    if (tileIds.length > 0) {
        await socket.tile.destroy(tileIds, { detach: false });
    }

    await new Sequence()
        .animation()
            .on(token)
            .show(true)
            .opacity(1)
        .play();
}

function createSeasonVariant(
    season: FeyStepSeason,
    defaultConfig: FeyStepConfig
): AnimationEffectModule<FeyStepConfig> {
    return {
        create: (token: Token, config: FeyStepConfig = {}) => create(token, { ...defaultConfig, ...config, season }),
        play: (token: Token, config: FeyStepConfig = {}) => play(token, { ...defaultConfig, ...config, season }),
        stop: (token: Token, config: FeyStepConfig = {}) => stop(token, { ...defaultConfig, ...config, season }),
        default_config: defaultConfig,
    };
}

const feyStepAutumn = createSeasonVariant('autumn', DEFAULT_CONFIG_AUTUMN);
const feyStepSpring = createSeasonVariant('spring', DEFAULT_CONFIG_SPRING);
const feyStepSummer = createSeasonVariant('summer', DEFAULT_CONFIG_SUMMER);
const feyStepWinter = createSeasonVariant('winter', DEFAULT_CONFIG_WINTER);

export const feyStep = {
    create,
    play,
    stop,
    autumn: feyStepAutumn,
    spring: feyStepSpring,
    summer: feyStepSummer,
    winter: feyStepWinter,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('feyStep', 'template', 'eskie.effect.feyStep', DEFAULT_CONFIG, '0.0.1', 'Fey Step', { systems: ['dnd5e'] });
adapter.autorec.register('feyStepAutumn', 'template', 'eskie.effect.feyStep.autumn', DEFAULT_CONFIG_AUTUMN, '0.0.1', 'Fey Step (Autumn)', { systems: ['dnd5e'] });
adapter.autorec.register('feyStepSpring', 'template', 'eskie.effect.feyStep.spring', DEFAULT_CONFIG_SPRING, '0.0.1', 'Fey Step (Spring)', { systems: ['dnd5e'] });
adapter.autorec.register('feyStepSummer', 'template', 'eskie.effect.feyStep.summer', DEFAULT_CONFIG_SUMMER, '0.0.1', 'Fey Step (Summer)', { systems: ['dnd5e'] });
adapter.autorec.register('feyStepWinter', 'template', 'eskie.effect.feyStep.winter', DEFAULT_CONFIG_WINTER, '0.0.1', 'Fey Step (Winter)', { systems: ['dnd5e'] });
