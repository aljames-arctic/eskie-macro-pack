// Standalone Macro: Light
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) return ui.notifications.error("The 'Light' macro requires the 'Sequencer' module to be installed and active!");

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const MODULE_ID = 'eskie-macros';
const id = 'Light';
const label = `${token.name} ${id}`;
const castToken = true;
const castTile = true;
const addLight = true;
const bright = 20;
const dim = 40;
const attenuation = 0.75;
const color = '#ffffff';
const lightAnimation = { type: 'pulse', speed: 2, intensity: 2 };

// Toggle off active Light effects, restoring token illumination and deleting created AmbientLights
const activeEffects = Sequencer.EffectManager.getEffects({ name: label }) ?? [];
const sceneLights = canvas.scene?.lights?.contents ?? Array.from(canvas.scene?.lights ?? []);
const createdLightIds = sceneLights
    .filter((l) => Boolean(l.flags?.[MODULE_ID]?.lightEffect) && l.flags?.[MODULE_ID]?.label === label)
    .map((l) => l.id);
const flaggedTokens = (canvas.tokens?.placeables ?? []).filter((t) => {
    const stored = t.document?.getFlag?.(MODULE_ID, 'lightOriginal');
    return Boolean(stored && stored.label === label);
});

if (activeEffects.length > 0 || createdLightIds.length > 0 || flaggedTokens.length > 0) {
    await Sequencer.EffectManager.endEffects({ name: label });

    for (const litToken of flaggedTokens) {
        const stored = litToken.document.getFlag(MODULE_ID, 'lightOriginal');
        if (!stored) continue;
        await litToken.document.update({
            'light.bright': stored.bright ?? 0,
            'light.dim': stored.dim ?? 0,
            'light.color': stored.color ?? null,
            'light.alpha': stored.alpha ?? 0.5,
            'light.angle': stored.angle ?? 360,
            'light.attenuation': stored.attenuation ?? 0.5,
            'light.animation.type': stored.animation?.type ?? null,
            'light.animation.speed': stored.animation?.speed ?? 5,
            'light.animation.intensity': stored.animation?.intensity ?? 5,
        });
        await litToken.document.unsetFlag(MODULE_ID, 'lightOriginal');
    }

    if (createdLightIds.length > 0 && canvas.scene) {
        await canvas.scene.deleteEmbeddedDocuments('AmbientLight', createdLightIds);
    }

    return ui.notifications.info(`Ended ${id}.`);
}

// Show declarative crosshair delegated to Bakana's Better Crosshairs
const position = await Sequencer.Crosshair.show({
    t: 'circle',
    distance: 2.5,
    icon: { texture: token.document.texture?.src ?? '' },
    snap: { position: 0 },
});
if (!position || position.cancelled) return;

// Collect a token under the crosshair first, then fall back to a tile containing the point
const empAdapter = game.modules.get(MODULE_ID)?.api?.adapter;
const collected = Sequencer.Crosshair.collect?.(position)?.[0];
let target = collected ? (collected.object ?? collected) : null;

if (!target) {
    const tiles = canvas.tiles?.placeables ?? [];
    target = tiles.find((tile) => {
        if (empAdapter?.containsPoint) return empAdapter.containsPoint(tile, position);
        const left = tile.document.x;
        const right = tile.document.x + tile.document.width;
        const top = tile.document.y;
        const bottom = tile.document.y + tile.document.height;
        return position.x >= left && position.x <= right && position.y >= top && position.y <= bottom;
    }) ?? null;
}

if (!target) return ui.notifications.warn('No token or tile found in the area.');

const docName = target.document?.documentName;
const isToken = docName === 'Token';
const isTile = docName === 'Tile';

if (isToken && !castToken) return ui.notifications.warn('Token targeting is disabled.');
if (isTile && !castTile) return ui.notifications.warn('Tile targeting is disabled.');
if (!isToken && !isTile) return ui.notifications.warn('No token or tile found in the area.');

const isSelf = target === token;
const sequence = new Sequence();

// Caster divine light invocation
if (isSelf) {
    sequence.effect()
        .file(closest('eskie.casting.divine.01.center.one_shot.white'))
        .attachTo(token)
        .scaleToObject(1, { considerTokenScale: true })
        .waitUntilFinished(-1000);
} else {
    sequence.effect()
        .file(closest('eskie.casting.divine.01.side.one_shot.white'))
        .attachTo(token)
        .scaleToObject(1, { considerTokenScale: true })
        .rotateTowards(target)
        .animateProperty('spriteContainer', 'position.x', {
            from: -0.5,
            to: 0.05,
            duration: 750,
            gridUnits: true,
            ease: 'easeOutSine',
        })
        .waitUntilFinished(-750);
}

// Apply persistent illumination on activation (restored exclusively on toggle-off)
if (addLight) {
    sequence.thenDo(async () => {
        if (isToken) {
            const rawLight = target.document.toObject?.()?.light ?? target.document.light ?? {};
            const originalLight = foundry.utils?.deepClone ? foundry.utils.deepClone(rawLight) : { ...rawLight };
            await target.document.setFlag(MODULE_ID, 'lightOriginal', {
                label,
                bright: originalLight.bright ?? 0,
                dim: originalLight.dim ?? 0,
                color: originalLight.color ?? null,
                alpha: originalLight.alpha ?? 0.5,
                angle: originalLight.angle ?? 360,
                attenuation: originalLight.attenuation ?? 0.5,
                animation: {
                    type: originalLight.animation?.type ?? null,
                    speed: originalLight.animation?.speed ?? 5,
                    intensity: originalLight.animation?.intensity ?? 5,
                },
            });

            await target.document.update({
                'light.bright': bright,
                'light.dim': dim,
                'light.attenuation': attenuation,
                'light.animation.type': lightAnimation.type,
                'light.animation.speed': lightAnimation.speed,
                'light.animation.intensity': lightAnimation.intensity,
            });
        }

        if (isTile && canvas.scene) {
            const center = empAdapter?.getCenter ? empAdapter.getCenter(target) : target.center;
            await canvas.scene.createEmbeddedDocuments('AmbientLight', [{
                x: center.x,
                y: center.y,
                config: {
                    bright,
                    dim,
                    attenuation,
                    animation: { ...lightAnimation },
                },
                flags: {
                    [MODULE_ID]: {
                        lightEffect: true,
                        label,
                        tileId: target.id,
                    },
                },
            }]);
        }
    });
}

if (isTile) {
    const bounds = empAdapter?.getTileBounds
        ? empAdapter.getTileBounds(target)
        : { width: target.document.width, height: target.document.height };
    const tileRotation = target.document.rotation ?? 0;
    const glowDistance = (((bounds.width + bounds.height) / 2) / 10) + 5;

    // Bright masked illumination overlay on the lit tile
    sequence.effect()
        .name(label)
        .shape('circle', {
            lineSize: 4,
            lineColor: color,
            fillColor: color,
            fillAlpha: 0.7,
            radius: 4,
            gridUnits: true,
            name: 'lightMask',
        })
        .attachTo(target)
        .size(1, { gridUnits: true })
        .fadeIn(2000)
        .fadeOut(1000)
        .opacity(2)
        .persist()
        .tint(color)
        .spriteRotation(tileRotation)
        .belowTokens()
        .mask(target);

    // Soft glowing tile outline
    sequence.effect()
        .name(label)
        .copySprite(target)
        .spriteRotation(-tileRotation)
        .attachTo(target)
        .scaleToObject(1, { considerTokenScale: true })
        .scaleIn(0, 1000, { ease: 'easeOutCubic' })
        .fadeIn(1000)
        .fadeOut(1000)
        .persist()
        .filter('Glow', {
            color,
            distance: glowDistance,
            outerStrength: 2,
            innerStrength: 2,
            knockout: true,
        })
        .belowTiles();

    // Rainbow shimmer above the lit tile
    sequence.effect()
        .name(label)
        .file(closest('eskie.environment.lighting.shine.01.rainbow'))
        .attachTo(target, { bindRotation: false })
        .scaleToObject(2.25, { considerTokenScale: true })
        .fadeIn(1500)
        .fadeOut(1000)
        .persist();
} else if (isToken) {
    // Luminous decorative halo reticle on the lit token
    sequence.effect()
        .name(label)
        .file(closest('eskie.crosshair.reticle.generic_01.white'))
        .attachTo(target, { bindRotation: false })
        .size(1, { gridUnits: true })
        .scaleIn(0, 1000, { ease: 'easeOutCubic' })
        .fadeIn(1000)
        .fadeOut(1000)
        .persist();

    // Rainbow shimmer on the lit token
    sequence.effect()
        .name(label)
        .file(closest('eskie.environment.lighting.shine.01.rainbow'))
        .attachTo(target, { bindRotation: false })
        .scaleToObject(0.8, { considerTokenScale: true })
        .fadeIn(1500)
        .fadeOut(1000)
        .persist();
}

await sequence.play();
