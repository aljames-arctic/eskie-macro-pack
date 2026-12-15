// Standalone Macro: Fey Step (Summer)
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Fey Step (Summer)' macro requires the 'Sequencer' module to be installed and active!");
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;
const resolveTileSrc = (key, fallbackPath) => {
    const resolved = closest(key);
    const entry = Sequencer.Database.getEntry?.(resolved, { softFail: true });
    return entry?.file ?? entry?.path ?? fallbackPath;
};

const targets = Array.from(game.user.targets).filter((t) => t.id !== token.id);
const padding = 1;
const tokenWidth = token.document.width ?? 1;
const tokenHeight = token.document.height ?? 1;
const scaleX = token.document.texture.scaleX ?? 1;

const position = await Sequencer.Crosshair.show({
    t: 'circle',
    distance: tokenWidth * scaleX * 2.5,
    snap: { position: tokenWidth % 2 === 0 ? 240 : 1 },
    gridHighlight: false,
    borderAlpha: 0,
    icon: { texture: token.document.texture.src ?? '' },
});
if (!position || position.cancelled) return;

const gridSize = canvas.grid.size ?? 100;
const originPos = { x: token.center.x, y: token.center.y };
const destPos = { x: position.x, y: position.y };
const tokenRotation = token.document.rotation ?? 0;
const isV14 = (game.release?.generation ?? 13) >= 14;
const tileOrigin = (center, widthPx, heightPx) => (
    isV14 ? { x: center.x, y: center.y } : { x: center.x - (widthPx / 2), y: center.y - (heightPx / 2) }
);

const outEffectName = `feyStepSummer - ${token.id} Out`;
const inEffectName = `feyStepSummer - ${token.id} In`;
const tileBaseOut = resolveTileSrc('eskie.texture_mask.tile_base.leaves.01', 'modules/eskie-effects/assets/Texture_Mask/Tile_Base/Leaves/Tile_Base_Leaves_01.webm');
const tileBaseIn = resolveTileSrc('eskie.texture_mask.tile_base.leaves.01_reversed', 'modules/eskie-effects/assets/Texture_Mask/Tile_Base/Leaves/Tile_Base_Leaves_01_Reversed.webm');
const effectOut = closest('eskie.nature.leaves.token_mask.01.yellow');
const effectIn = closest('eskie.nature.leaves.token_mask.01_reversed.yellow');

const createMaskBundle = async (centerPos, tileBaseSrc) => {
    if (!game.user.isGM || !canvas.scene.createEmbeddedDocuments) return null;
    const maskW = gridSize * (tokenWidth * padding);
    const maskH = gridSize * (tokenHeight * padding);
    const tokW = gridSize * tokenWidth;
    const tokH = gridSize * tokenHeight;
    const mOrig = tileOrigin(centerPos, maskW, maskH);
    const sOrig = tileOrigin(centerPos, tokW, tokH);

    const created = await canvas.scene.createEmbeddedDocuments('Tile', [
        {
            'texture.src': tileBaseSrc,
            alpha: 0,
            hidden: false,
            x: mOrig.x,
            y: mOrig.y,
            video: { autoplay: false, loop: false, volume: 0 },
            width: maskW,
            height: maskH,
        },
        {
            'texture.src': tileBaseSrc,
            alpha: 0,
            hidden: false,
            x: mOrig.x,
            y: mOrig.y,
            video: { autoplay: false, loop: false, volume: 0 },
            width: maskW,
            height: maskH,
        },
        {
            'texture.src': token.document.texture.src,
            alpha: 0,
            hidden: false,
            x: sOrig.x,
            y: sOrig.y,
            rotation: tokenRotation,
            width: tokW,
            height: tokH,
            'texture.scaleX': scaleX,
            'texture.scaleY': token.document.texture.scaleY ?? 1,
        },
    ]);
    if (!created || created.length < 3) return null;
    return { revealTile: created[0], bgMaskTile: created[1], shapeMaskTile: created[2], tileIds: created.map((t) => t.id) };
};

const outTiles = await createMaskBundle(originPos, tileBaseOut);
let inTiles = outTiles ? await createMaskBundle(destPos, tileBaseIn) : null;
if (outTiles && !inTiles) {
    await canvas.scene.deleteEmbeddedDocuments('Tile', outTiles.tileIds);
}
const hasMasks = Boolean(outTiles && inTiles);
const bgSrc = canvas.scene.background?.src;
const sceneRect = canvas.dimensions.sceneRect ?? { width: canvas.scene.width, height: canvas.scene.height };
const sceneCenter = { x: canvas.dimensions.width / 2, y: canvas.dimensions.height / 2 };

const sequence = new Sequence();

// Phase 1: Teleport Out
sequence.effect()
    .file(closest('eskie.casting.nature.02.center.one_shot.yellow'))
    .atLocation(originPos, { bindAlpha: false })
    .scaleToObject(1.5)
    .zIndex(3);

if (hasMasks) {
    if (bgSrc) {
        sequence.effect()
            .name(outEffectName)
            .file(closest(bgSrc))
            .atLocation(sceneCenter)
            .size({ width: sceneRect.width / gridSize, height: sceneRect.height / gridSize }, { gridUnits: true })
            .persist()
            .belowTokens()
            .mask(outTiles.bgMaskTile)
            .spriteOffset({ x: -(canvas.scene.background.offsetX ?? 0), y: -(canvas.scene.background.offsetY ?? 0) })
            .syncGroup(outEffectName);
    }

    sequence.animation().delay(250).on(token).opacity(0).hide();

    sequence.effect()
        .name(outEffectName)
        .copySprite(token)
        .attachTo(token, { bindAlpha: false, bindVisibility: false, bindRotation: true })
        .scaleToObject(1, { considerTokenScale: true })
        .spriteRotation(-tokenRotation)
        .mask(outTiles.revealTile)
        .persist()
        .syncGroup(outEffectName);

    sequence.wait(250).thenDo(async () => {
        if (outTiles.revealTile.object?.sourceElement) outTiles.revealTile.object.sourceElement.currentTime = 0;
        if (outTiles.bgMaskTile.object?.sourceElement) outTiles.bgMaskTile.object.sourceElement.currentTime = 0;
        await Promise.all([
            outTiles.bgMaskTile.update({ alpha: 1 }),
            outTiles.shapeMaskTile.update({ alpha: 1 }),
            outTiles.revealTile.update({ alpha: 1, video: { autoplay: true } }),
        ]);
    });
} else {
    sequence.animation().delay(250).on(token).opacity(0).hide().wait(250);
}

sequence
    .effect()
        .name(outEffectName)
        .file(closest('jb2a.aura_themed.01.orbit.loop.nature.01.green'))
        .atLocation(originPos)
        .scaleToObject(3.5)
        .belowTokens()
        .zIndex(1)
        .fadeIn(500)
        .scaleIn(0, 2500, { ease: 'easeOutCubic' })
        .fadeOut(2500)
        .duration(4250)
        .filter('ColorMatrix', { hue: -25 })

    .effect()
        .file(closest('eskie.nature.leaves.particle.01.yellow'))
        .attachTo(token, { bindAlpha: false, bindVisibility: false, bindRotation: true })
        .scaleToObject(1.3)
        .duration(3000)
        .fadeIn(500)
        .fadeOut(1500)
        .zIndex(2)

    .effect()
        .delay(2500)
        .name(outEffectName)
        .file(closest('jb2a.misty_step.02.yellow'))
        .atLocation(originPos)
        .scaleToObject(1.5)
        .startTime(2000)
        .zIndex(3);

const dissolveOut = sequence.effect()
    .name(outEffectName)
    .file(effectOut)
    .attachTo(token, { bindAlpha: false, bindVisibility: false, bindRotation: false })
    .scaleToObject(padding)
    .zIndex(1)
    .startTime(10);
if (hasMasks) dissolveOut.mask(outTiles.shapeMaskTile).syncGroup(outEffectName);
dissolveOut.waitUntilFinished(-250);

if (hasMasks) {
    sequence.thenDo(async () => {
        await Promise.all([
            outTiles.revealTile.update({ alpha: 0 }),
            outTiles.bgMaskTile.update({ alpha: 0 }),
            outTiles.shapeMaskTile.update({ alpha: 0 }),
        ]);
    }).wait(500);
}

sequence.animation().on(token).teleportTo(destPos, { relativeToCenter: true }).waitUntilFinished();

if (hasMasks) {
    sequence.thenDo(async () => {
        await Sequencer.EffectManager.endEffects({ name: outEffectName });
    }).wait(500).thenDo(async () => {
        await canvas.scene.deleteEmbeddedDocuments('Tile', outTiles.tileIds);
    }).wait(250);
}

// Phase 2: Teleport In
if (hasMasks) {
    if (bgSrc) {
        sequence.effect()
            .name(inEffectName)
            .file(closest(bgSrc))
            .atLocation(sceneCenter)
            .size({ width: sceneRect.width / gridSize, height: sceneRect.height / gridSize }, { gridUnits: true })
            .persist()
            .belowTokens()
            .mask(inTiles.bgMaskTile)
            .spriteOffset({ x: -(canvas.scene.background.offsetX ?? 0), y: -(canvas.scene.background.offsetY ?? 0) })
            .syncGroup(inEffectName);
    }

    sequence.effect()
        .name(inEffectName)
        .copySprite(token)
        .attachTo(token, { bindAlpha: false, bindVisibility: false, bindRotation: true })
        .scaleToObject(1, { considerTokenScale: true })
        .spriteRotation(-tokenRotation)
        .mask(inTiles.revealTile)
        .persist()
        .syncGroup(inEffectName);

    sequence.wait(250).thenDo(async () => {
        if (inTiles.revealTile.object?.sourceElement) inTiles.revealTile.object.sourceElement.currentTime = 0;
        if (inTiles.bgMaskTile.object?.sourceElement) inTiles.bgMaskTile.object.sourceElement.currentTime = 5;
        await Promise.all([
            inTiles.bgMaskTile.update({ alpha: 1 }),
            inTiles.shapeMaskTile.update({ alpha: 1 }),
            inTiles.revealTile.update({ alpha: 1, video: { autoplay: true } }),
        ]);
    });
} else {
    sequence.wait(250);
}

sequence
    .effect()
        .delay(500)
        .name(inEffectName)
        .file(closest('jb2a.misty_step.02.yellow'))
        .atLocation(destPos)
        .scaleToObject(1.5)
        .startTime(2000)
        .zIndex(3)

    .effect()
        .delay(500)
        .file(closest('eskie.nature.leaves.particle.01.yellow'))
        .attachTo(token, { bindAlpha: false, bindVisibility: false, bindRotation: true })
        .scaleToObject(1.3)
        .duration(3000)
        .fadeIn(500)
        .fadeOut(1500)
        .zIndex(2)

    .effect()
        .delay(500)
        .name(inEffectName)
        .file(closest('jb2a.aura_themed.01.orbit.loop.nature.01.green'))
        .atLocation(destPos)
        .scaleToObject(3.5)
        .belowTokens()
        .zIndex(1)
        .fadeIn(500)
        .scaleIn(0, 2500, { ease: 'easeOutCubic' })
        .fadeOut(2500)
        .duration(4250)
        .filter('ColorMatrix', { hue: -25 })

    .effect()
        .delay(500)
        .name(inEffectName)
        .file(closest('eskie.pulse.energy.02.fast.orange'))
        .atLocation(destPos)
        .scaleToObject(3.5)
        .filter('ColorMatrix', { hue: 10 })

    .effect()
        .name(inEffectName)
        .file(closest('jb2a.cast_generic.fire.01.orange'))
        .atLocation(destPos)
        .scaleToObject(2)
        .zIndex(4)
        .filter('ColorMatrix', { hue: 10 });

for (const target of targets) {
    const targetRotation = target.document.rotation ?? 0;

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

const reformIn = sequence.effect()
    .name(inEffectName)
    .file(effectIn)
    .attachTo(token, { bindAlpha: false, bindVisibility: false, bindRotation: false })
    .scaleToObject(padding)
    .zIndex(1)
    .startTime(10);
if (hasMasks) reformIn.mask(inTiles.shapeMaskTile).syncGroup(inEffectName);
reformIn.waitUntilFinished();

if (hasMasks) {
    sequence.thenDo(async () => {
        await Promise.all([
            inTiles.revealTile.update({ alpha: 0 }),
            inTiles.bgMaskTile.update({ alpha: 0 }),
            inTiles.shapeMaskTile.update({ alpha: 0 }),
        ]);
    });
}

sequence.animation().on(token).show(true).opacity(1);

if (hasMasks) {
    sequence.wait(500).thenDo(async () => {
        await Sequencer.EffectManager.endEffects({ name: inEffectName });
    }).wait(500).thenDo(async () => {
        await canvas.scene.deleteEmbeddedDocuments('Tile', inTiles.tileIds);
    });
}

await sequence.play();
