// Standalone Macro: Ravenous Void (Toggle)
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Ravenous Void' macro requires the 'Sequencer' module to be installed and active!");
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const id = 'ravenousVoid';
const radius = 20;
const label = `${id} - ${token.id}`;
const castingLabel = `${id}Casting - ${token.id}`;
const tintLabel = `${id}Tint - ${token.id}`;

// Top-level Run-1 Start / Run-2 Stop toggle check
const isPlaying = (Sequencer.EffectManager.getEffects({ name: label }) ?? []).length > 0;
if (isPlaying) {
    await Sequencer.EffectManager.endEffects({ name: label });
    await Sequencer.EffectManager.endEffects({ name: castingLabel });
    await Sequencer.EffectManager.endEffects({ name: tintLabel });
    return;
}

const position = await Sequencer.Crosshair.show({
    t: 'circle',
    distance: radius,
    icon: { texture: token.document.texture.src ?? '' },
    snap: { position: 240 },
});
if (!position || position.cancelled) return;

const gridSize = canvas.grid.size ?? 100;
const sceneRect = canvas.dimensions.sceneRect ?? { x: 0, y: 0, width: canvas.dimensions.width, height: canvas.dimensions.height };
const maxPx = Math.max(
    token.center.x - sceneRect.x,
    (sceneRect.x + sceneRect.width) - token.center.x,
    token.center.y - sceneRect.y,
    (sceneRect.y + sceneRect.height) - token.center.y
);
const radiusGU = (maxPx / gridSize) * 2;
const tokenWidth = token.document.width ?? 1;

const sequence = new Sequence();

// Temporary arcane channeling loop
sequence.effect()
    .name(castingLabel)
    .file(closest('eskie.casting.arcane.02.side.loop.purple'))
    .attachTo(token)
    .rotateTowards(position)
    .scaleToObject(3)
    .spriteOffset({ x: -tokenWidth }, { gridUnits: true })
    .duration(2550)
    .fadeOut(250)
    .zIndex(1);

// Persistent dimmed scene background
if (canvas.scene.background?.src) {
    sequence.effect()
        .name(label)
        .file(closest(canvas.scene.background.src))
        .atLocation({ x: canvas.dimensions.width / 2, y: canvas.dimensions.height / 2 })
        .size({ width: sceneRect.width / gridSize, height: sceneRect.height / gridSize }, { gridUnits: true })
        .persist()
        .fadeIn(2000)
        .fadeOut(2000)
        .filter('ColorMatrix', { brightness: 0 })
        .belowTiles()
        .opacity(0.8)
        .spriteOffset({
            x: -(canvas.scene.background.offsetX ?? 0),
            y: -(canvas.scene.background.offsetY ?? 0),
        });
}

// Genesis collapse & expanding blackout wave
sequence
    .effect()
        .file(closest('eskie.void.01.purple'))
        .atLocation(position)
        .size(1, { gridUnits: true })
        .aboveLighting()
        .scaleIn(0, 2000)
        .duration(3500)

    .effect()
        .delay(2500)
        .file(closest('eskie.star.03.purple'))
        .atLocation(position)
        .scaleToObject(1.25)
        .aboveLighting()
        .animateProperty('sprite', 'scale.x', { from: 0, to: 3.5, duration: 500, ease: 'easeOutCubic' })
        .filter('ColorMatrix', { hue: 15, saturate: 0.5 })
        .zIndex(2)

    .effect()
        .delay(3000)
        .file(closest('eskie.damage.radiant.01.yellow'))
        .atLocation(position)
        .scaleToObject(3)
        .aboveLighting()
        .filter('ColorMatrix', { hue: 250, saturate: 0.5 })
        .zIndex(3)

    .canvasPan()
        .delay(3000)
        .shake({ duration: 750, strength: 5, rotation: false, fadeOut: 500 })

    .effect()
        .name(tintLabel)
        .atLocation(position)
        .shape('circle', {
            radius: radiusGU,
            gridUnits: true,
            name: 'voidWave',
            fillAlpha: 1,
            fillColor: '#000000',
        })
        .belowTokens()
        .duration(3300)
        .fadeOut(100)
        .filter('Blur', { blurX: 5, blurY: 5 })
        .animateProperty('shapes.voidWave', 'scale.x', { from: 0, to: 1.1, duration: 2000, ease: 'easeInSine' })
        .animateProperty('shapes.voidWave', 'scale.y', { from: 0, to: 1.1, duration: 2000, ease: 'easeInSine' })
        .waitUntilFinished(-750)

    .wait(500)

    .canvasPan()
        .shake({ duration: 10000, strength: 1, rotation: false, fadeOut: 5000 })

    // Persistent void singularity layers (toggled off on second run)
    .effect()
        .name(label)
        .file(closest('jb2a.extras.tmfx.inpulse.circle.04.normal'))
        .atLocation(position)
        .size(15, { gridUnits: true })
        .persist()
        .filter('ColorMatrix', { brightness: 0 })
        .belowTokens()
        .opacity(0.8)
        .playbackRate(1.5)
        .zIndex(2)
        .fadeOut(1000)

    .effect()
        .name(label)
        .file(closest('jb2a.extras.tmfx.inflow.circle.04'))
        .atLocation(position)
        .size(49, { gridUnits: true })
        .belowTiles()
        .persist()
        .filter('ColorMatrix', { brightness: 0 })
        .zIndex(1)
        .opacity(0.5)
        .playbackRate(1.1)
        .fadeOut(1000)

    .effect()
        .name(label)
        .file(closest('eskie.aura.twilight.03.black'))
        .atLocation(position)
        .size(49, { gridUnits: true })
        .belowTiles()
        .persist()
        .fadeOut(1000)

    .effect()
        .name(label)
        .file(closest('eskie.void.01.purple'))
        .atLocation(position)
        .scaleToObject(1.95)
        .belowTokens()
        .zIndex(3)
        .scaleOut(0, 1000)
        .persist();

await sequence.play();
