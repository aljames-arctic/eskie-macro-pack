// Standalone Macro: Black Powder Boost
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Black Powder Boost' macro requires the 'Sequencer' module to be installed and active!");
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const tokenWidth = token.document?.width ?? 1;
const tokenRotation = token.document?.rotation ?? 0;
const gridSize = canvas.grid?.size ?? 100;

const position = await Sequencer.Crosshair.show({
    t: 'circle',
    distance: tokenWidth * 2.5,
    snap: { position: tokenWidth % 2 === 0 ? 240 : 1 },
    gridHighlight: false,
    borderAlpha: 0,
    label: 'Black Powder Boost',
    icon: token.document?.texture?.src ?? '',
});
if (!position || position.cancelled) return;

const startCenter = token.center ?? {
    x: token.x + (token.w ?? (tokenWidth * gridSize)) / 2,
    y: token.y + (token.h ?? ((token.document?.height ?? 1) * gridSize)) / 2,
};

// Aim muzzle blast opposite the boost trajectory
let offsetX = 0;
let offsetY = 0;
if (startCenter.x < position.x) {
    offsetX = -gridSize * 0.75;
} else if (startCenter.x > position.x) {
    offsetX = gridSize * 0.75;
}

if (startCenter.y < position.y) {
    offsetY = -gridSize * 0.75;
} else if (startCenter.y > position.y) {
    offsetY = gridSize * 0.75;
}

const travelDelta = {
    x: position.x - startCenter.x,
    y: position.y - startCenter.y,
};
const dist = Math.hypot(travelDelta.x, travelDelta.y);

const sequence = new Sequence();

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
        .opacity(0.5)

    // Initial pre-blast hop
    .motion(token)
        .moveBy({ y: -0.5 }, { gridUnits: true, duration: 400, ease: 'easeOutQuint', easeOut: 'easeOutSine' })

    .wait(500)

    // Black powder muzzle blast opposite the travel vector
    .effect()
        .file(closest('jb2a.muzzle_flash.single.01.yellow'))
        .attachTo(token)
        .rotateTowards({ x: startCenter.x + offsetX, y: startCenter.y + offsetY })
        .scaleToObject(4, { considerTokenScale: true })
        .playbackRate(1.5)

    // Recoil arc and dual shudder noise during airborne propulsion
    .motion(token)
        .moveBy({ y: -1 }, { gridUnits: true, duration: 250, ease: 'easeOutCubic', returnDuration: 750, easeOut: 'easeOutSine' })
        .noise({ strength: { x: 10, y: 14 }, frequency: 500, duration: 1500, rotationStrength: 60, fadeOutDuration: 1500 })
        .noise({ strength: 20, frequency: 100, duration: 500 });

// Horizontal flight to destination held until Foundry commits the DB teleport
if (dist >= 1) {
    sequence
        .motion(token)
        .moveBy(travelDelta, { duration: 2000, ease: 'easeOutQuint', return: false })
        .persistUntilUpdate();
}

sequence.wait(1250);

if (dist >= 1) {
    sequence
        .animation()
            .on(token)
            .teleportTo(position, { relativeToCenter: true })
            .opacity(1);
}

await sequence.play();
