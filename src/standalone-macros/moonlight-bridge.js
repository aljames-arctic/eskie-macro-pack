// Standalone Macro: Moonlight Bridge
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error('The \'Moonlight Bridge\' macro requires the \'Sequencer\' module to be installed and active!');
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

// Set bridge tile image file path (required for the macro to run)
const tileImg = '';
// Set bridge tile dimensions in grid squares
const tileWidth = 25;
const tileHeight = 4;
const distance = 2.5;

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const id = 'moonlightBridge';
const label = `${id} - ${token.id}`;

// Toggle off existing bridge tiles and persistent effects before prompting for placement
const activeEffects = Sequencer.EffectManager.getEffects({ name: label }) ?? [];
const existingTiles = Array.from(canvas.scene.tiles?.values?.() ?? []).filter(
    (tileDoc) => tileDoc.getFlag('eskie-macros', 'moonlightBridge') === label
);
if (activeEffects.length > 0 || existingTiles.length > 0) {
    const tileIds = existingTiles.map((tileDoc) => tileDoc.id).filter(Boolean);
    if (tileIds.length > 0) {
        await canvas.scene.deleteEmbeddedDocuments('Tile', tileIds);
    }
    await Sequencer.EffectManager.endEffects({ name: label });
    return;
}

if (!tileImg) return ui.notifications.warn('Moonlight Bridge: Please set tileImg at the top of the macro.');

const position = await Sequencer.Crosshair.show({
    t: 'circle',
    distance,
    icon: token.document.texture.src ?? '',
    label: 'Moonlight Bridge',
    borderAlpha: 0,
    snap: { position: 2 },
});
if (!position || position.cancelled) return;

const gridSize = canvas.grid.size;
const widthPx = gridSize * tileWidth;
const heightPx = gridSize * tileHeight;
const tileOrigin = game.modules.get('eskie-macros')?.api?.adapter?.getTilePlacementOrigin?.(position, widthPx, heightPx)
    ?? { x: position.x - (widthPx / 2), y: position.y - (heightPx / 2) };

const tileUpdates = {
    'texture.src': tileImg,
    alpha: 0,
    hidden: false,
    x: tileOrigin.x,
    y: tileOrigin.y,
    width: widthPx,
    height: heightPx,
    rotation: position.rotation ?? position.direction ?? 0,
    flags: {
        'eskie-macros': {
            moonlightBridge: label,
        },
    },
};

const [tileDoc] = await canvas.scene.createEmbeddedDocuments('Tile', [tileUpdates]);
if (!tileDoc) return;

const tile = canvas.tiles.get(tileDoc.id) ?? tileDoc;
const sequence = new Sequence();

// Caster divine invocation facing the bridge placement
sequence
    .effect()
        .file(closest('eskie.casting.divine.02.side.one_shot.white'))
        .attachTo(token)
        .rotateTowards(position)
        .scaleToObject(1.75, { considerTokenScale: true })
        .spriteOffset({ x: -0.45 * token.document.width }, { gridUnits: true })
        .waitUntilFinished(-850)

    // Overhead descending moonlight shaft
    .effect()
        .file(closest('eskie.environment.lighting.god_ray.01.purple'))
        .atLocation(tile)
        .scaleToObject(1.15, { uniform: true })
        .aboveLighting()
        .spriteOffset({ y: -(tileWidth / 10) }, { gridUnits: true })
        .fadeIn(1000)
        .fadeOut(1000)
        .duration(3000)
        .filter('ColorMatrix', { saturate: -0.25, hue: 35 })

    .wait(250)

    // Reveal the bridge tile as a darkened silhouette mask
    .animation()
        .delay(100)
        .on(tile)
        .opacity(1)
        .tint('#000000');

// Scene background cutout masked to the bridge tile
const bg = game.modules.get('eskie-macros')?.api?.adapter?.getSceneBackground?.(canvas.scene)
    ?? {
        src: canvas.scene.background?.src,
        offsetX: canvas.scene.background?.offsetX ?? 0,
        offsetY: canvas.scene.background?.offsetY ?? 0,
    };
if (bg.src) {
    sequence
        .effect()
            .name(label)
            .file(closest(bg.src))
            .atLocation({ x: canvas.dimensions.width / 2, y: canvas.dimensions.height / 2 })
            .size({ width: canvas.scene.width / gridSize, height: canvas.scene.height / gridSize }, { gridUnits: true })
            .belowTokens()
            .opacity(1)
            .spriteOffset({ x: -bg.offsetX, y: -bg.offsetY })
            .persist()
            .mask(tile);
}

// Three staggered glowing moonlight shafts masked across the bridge span
const raySpecs = [
    { offsetX: -tileWidth / 3, scale: 0.75, delay: 0 },
    { offsetX: 0, scale: 1, delay: 250 },
    { offsetX: tileWidth / 3, scale: 0.75, delay: 500 },
];

for (const ray of raySpecs) {
    const effect = sequence.effect();
    if (ray.delay > 0) effect.delay(ray.delay);
    effect
        .name(label)
        .file(closest('eskie.environment.lighting.god_ray.02.blue'))
        .attachTo(tile)
        .spriteOffset({ x: ray.offsetX }, { gridUnits: true })
        .scaleToObject(ray.scale, { uniform: true })
        .persist()
        .belowTokens()
        .mask()
        .fadeIn(1000, { ease: 'easeOutSine' })
        .filter('ColorMatrix', { hue: 70 })
        .zIndex(0);
}

await sequence.play();
