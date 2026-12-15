// Standalone Macro: Gravity Sinkhole
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Gravity Sinkhole' macro requires the 'Sequencer' module to be installed and active!");
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const targets = Array.from(game.user.targets);
const radius = 20;

const position = await Sequencer.Crosshair.show({
    t: 'circle',
    distance: radius,
    icon: { texture: token.document.texture.src ?? '' },
    snap: { position: 240 },
});
if (!position || position.cancelled) return;

const gridSize = canvas.grid.size ?? 100;
const center = { x: position.x, y: position.y };

// Generate concentric grid squares around the sinkhole center for every target
let availableSquares = [];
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
targets.sort((a, b) => {
    const distA = Math.hypot(a.center.x - center.x, a.center.y - center.y);
    const distB = Math.hypot(b.center.x - center.x, b.center.y - center.y);
    return distA - distB;
});

const targetPositions = [];
for (const target of targets) {
    availableSquares.sort((a, b) => {
        if (a.distanceToCenter !== b.distanceToCenter) {
            return a.distanceToCenter - b.distanceToCenter;
        }
        const distA = Math.hypot(a.x - target.center.x, a.y - target.center.y);
        const distB = Math.hypot(b.x - target.center.x, b.y - target.center.y);
        return distA - distB;
    });

    const selected = availableSquares.shift();
    if (!selected) continue;
    targetPositions.push({ target, position: { x: selected.x, y: selected.y } });
}

const hasBlfx = Boolean(
    game.modules.get('boss-loot-assets-premium')?.active
    || game.modules.get('boss-loot-assets-free')?.active
);
const tokenWidth = token.document.width ?? 1;
const sequence = new Sequence();

if (canvas.scene.background?.src) {
    const sceneRect = canvas.dimensions.sceneRect ?? { width: canvas.scene.width, height: canvas.scene.height };
    sequence.effect()
        .file(closest(canvas.scene.background.src))
        .atLocation({ x: canvas.dimensions.width / 2, y: canvas.dimensions.height / 2 })
        .size({ width: sceneRect.width / gridSize, height: sceneRect.height / gridSize }, { gridUnits: true })
        .fadeIn(2000)
        .fadeOut(2250)
        .filter('ColorMatrix', { brightness: 0 })
        .belowTiles()
        .opacity(0.5)
        .spriteOffset({
            x: -(canvas.scene.background.offsetX ?? 0),
            y: -(canvas.scene.background.offsetY ?? 0),
        });
}

sequence
    .effect()
        .file(closest('eskie.casting.arcane.01.side.loop.purple'))
        .attachTo(token)
        .rotateTowards(center)
        .scaleToObject(2)
        .spriteOffset({ x: -0.5 * tokenWidth }, { gridUnits: true })
        .zIndex(1)

    .wait(250)

    .effect()
        .file(closest('jb2a.shatter.dark_red'))
        .atLocation(center)
        .scaleToObject(0.5)
        .filter('ColorMatrix', { hue: -50 })
        .zIndex(4)

    .wait(500);

if (hasBlfx) {
    sequence.effect()
        .file(closest('blfx.spell.impact.flash.color4'))
        .atLocation(center)
        .scaleToObject(0.25)
        .zIndex(1)
        .filter('ColorMatrix', { brightness: 0 })
        .duration(3000)
        .fadeOut(500);
}

sequence
    .effect()
        .file(closest('eskie.void.01.purple'))
        .atLocation(center)
        .scaleToObject(1.95)
        .belowTokens()
        .scaleIn(0, 500, { ease: 'easeOutCubic' })
        .scaleOut(0, 500, { ease: 'easeInBack' })
        .duration(1000)

    .effect()
        .delay(400)
        .file(closest('jb2a.extras.tmfx.border.circle.outpulse.01.fast'))
        .atLocation(center)
        .scaleToObject(1.15)
        .belowTokens()
        .filter('ColorMatrix', { brightness: 0 })
        .opacity(0.5);

const movedTargets = [];

for (const entry of targetPositions) {
    const target = entry.target;
    const dest = entry.position;
    const targetRotation = target.document.rotation ?? 0;
    const delta = { x: dest.x - target.center.x, y: dest.y - target.center.y };
    const travelDist = Math.hypot(delta.x, delta.y);

    if (travelDist >= 1) {
        sequence.motion(target)
            .moveBy(delta, {
                delay: 250,
                duration: 750,
                ease: 'easeInBack',
                return: false,
            })
            .persistUntilUpdate();
        movedTargets.push({ target, dest });
    }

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

    sequence.effect()
        .delay(1000)
        .file(closest('eskie.damage.force.01.lightpurple'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false })
        .scaleToObject(2, { considerTokenScale: true })
        .zIndex(3.5);
}

if (movedTargets.length > 0) {
    sequence.wait(1000);
    for (const moved of movedTargets) {
        sequence.animation()
            .on(moved.target)
            .teleportTo(moved.dest, { relativeToCenter: true })
            .snapToGrid();
    }
}

await sequence.play();
