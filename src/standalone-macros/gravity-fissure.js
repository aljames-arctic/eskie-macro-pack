// Standalone Macro: Gravity Fissure
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Gravity Fissure' macro requires the 'Sequencer' module to be installed and active!");
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const targets = Array.from(game.user.targets);
const distance = 100;
const effectDistanceSquares = 2;

const position = await Sequencer.Crosshair.show({
    t: 'ray',
    location: { obj: token, lockToEdge: true },
    distance,
    width: 5,
    icon: { texture: token.document.texture.src ?? '' },
    gridHighlight: true,
    borderAlpha: 0,
});
if (!position || position.cancelled) return;

const gridSize = canvas.grid.size ?? 100;
const gridDistance = canvas.grid.distance ?? 5;
const effectDistance = gridSize * effectDistanceSquares;

const lineStart = position.cachedPosition?.source ?? { x: position.x, y: position.y };
const rad = ((position.direction ?? 0) * Math.PI) / 180;
const fallbackLen = (distance / gridDistance) * gridSize;
const lineEnd = position.cachedPosition?.target ?? {
    x: lineStart.x + (Math.cos(rad) * fallbackLen),
    y: lineStart.y + (Math.sin(rad) * fallbackLen),
};

const lineX = lineEnd.x - lineStart.x;
const lineY = lineEnd.y - lineStart.y;
const lineLength = Math.hypot(lineX, lineY);
const lineLengthSquared = (lineX * lineX) + (lineY * lineY);
if (lineLengthSquared === 0) return;

const snapGridCenter = (pt) => {
    if (canvas.grid.getOffset && canvas.grid.getCenterPoint) {
        return canvas.grid.getCenterPoint(canvas.grid.getOffset(pt));
    }
    if (canvas.grid.getCenterPoint) {
        return canvas.grid.getCenterPoint(pt);
    }
    return {
        x: Math.floor(pt.x / gridSize) * gridSize + (gridSize / 2),
        y: Math.floor(pt.y / gridSize) * gridSize + (gridSize / 2),
    };
};

// Collect every grid space crossed by the ray
const raySpaces = [];
const raySpaceKeys = new Set();
const sampleDistance = Math.max(1, gridSize / 10);
const sampleCount = Math.max(1, Math.ceil(lineLength / sampleDistance));

for (let i = 0; i <= sampleCount; i++) {
    const progress = i / sampleCount;
    const samplePoint = {
        x: lineStart.x + (lineX * progress),
        y: lineStart.y + (lineY * progress),
    };
    const center = snapGridCenter(samplePoint);
    const key = `${Math.round(center.x)},${Math.round(center.y)}`;
    if (raySpaceKeys.has(key)) continue;
    raySpaceKeys.add(key);
    raySpaces.push({ key, x: center.x, y: center.y });
}

// Find closest point on the ray for every target within pull range
const pointArray = [];
for (const target of targets) {
    const targetX = target.center.x - lineStart.x;
    const targetY = target.center.y - lineStart.y;
    const progress = Math.max(0, Math.min(1, ((targetX * lineX) + (targetY * lineY)) / lineLengthSquared));
    const closestPoint = {
        x: lineStart.x + (lineX * progress),
        y: lineStart.y + (lineY * progress),
    };
    const distanceToLine = Math.hypot(closestPoint.x - target.center.x, closestPoint.y - target.center.y);
    if (distanceToLine > effectDistance) continue;

    pointArray.push({ target, closestPoint, distanceToLine, point: null });
}

pointArray.sort((a, b) => a.distanceToLine - b.distanceToLine);

const claimedSpaces = new Set();
for (const entry of pointArray) {
    const available = raySpaces
        .filter((space) => !claimedSpaces.has(space.key))
        .sort((a, b) => {
            const distA = Math.hypot(a.x - entry.closestPoint.x, a.y - entry.closestPoint.y);
            const distB = Math.hypot(b.x - entry.closestPoint.x, b.y - entry.closestPoint.y);
            return distA - distB;
        });

    const selected = available[0];
    if (!selected) continue;

    entry.point = { x: selected.x, y: selected.y };
    claimedSpaces.add(selected.key);
}

const tokenWidth = token.document.width ?? 1;
const sequence = new Sequence();

if (canvas.scene.background?.src) {
    const sceneRect = canvas.dimensions.sceneRect ?? { width: canvas.scene.width, height: canvas.scene.height };
    sequence.effect()
        .file(closest(canvas.scene.background.src))
        .atLocation({ x: canvas.dimensions.width / 2, y: canvas.dimensions.height / 2 })
        .size({ width: sceneRect.width / gridSize, height: sceneRect.height / gridSize }, { gridUnits: true })
        .fadeIn(500)
        .fadeOut(4000)
        .duration(5000)
        .filter('ColorMatrix', { brightness: 0 })
        .belowTiles()
        .opacity(0.6)
        .spriteOffset({
            x: -(canvas.scene.background.offsetX ?? 0),
            y: -(canvas.scene.background.offsetY ?? 0),
        });
}

sequence
    .canvasPan()
        .shake({ duration: 1000, strength: 0.5, rotation: false, fadeOut: 500 })

    .effect()
        .file(closest('jb2a.aura_themed.01.inward.loop.metal.01.grey'))
        .attachTo(token)
        .rotateTowards(lineEnd)
        .scaleToObject(3)
        .spriteScale({ x: 0.35, y: 1 })
        .spriteOffset({ x: -0.1 * tokenWidth }, { gridUnits: true })
        .fadeIn(750)
        .fadeOut(250)
        .duration(1000)

    .effect()
        .file(closest('eskie.casting.arcane.02.side.one_shot.purple'))
        .attachTo(token)
        .rotateTowards(lineEnd)
        .scaleToObject(1.5)
        .spriteOffset({ x: -0.25 * tokenWidth }, { gridUnits: true })
        .zIndex(1)
        .waitUntilFinished(-1400);

const movedTargets = [];

for (const entry of pointArray) {
    if (!entry.point) continue;

    const target = entry.target;
    const dest = entry.point;
    const targetRotation = target.document.rotation ?? 0;
    const delta = { x: dest.x - target.center.x, y: dest.y - target.center.y };
    const travelDist = Math.hypot(delta.x, delta.y);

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

    if (travelDist >= 1) {
        sequence.motion(target)
            .moveBy(delta, {
                delay: 750,
                duration: 750,
                ease: 'easeOutExpo',
                return: false,
            })
            .persistUntilUpdate();
        movedTargets.push({ target, dest });
    }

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

    sequence.effect()
        .delay(750)
        .file(closest('jb2a.shatter.dark_red'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false })
        .scaleToObject(2, { considerTokenScale: true })
        .filter('ColorMatrix', { hue: -50 })
        .startTime(1500)
        .zIndex(4);
}

sequence
    .wait(500)

    .canvasPan()
        .delay(300)
        .shake({ duration: 500, strength: 5, rotation: false, fadeOut: 500 })

    .effect()
        .file(closest('eskie.environment.portal.tear.01.center.one_shot.full.purple'))
        .atLocation(lineStart)
        .rotateTowards(lineEnd)
        .size({ width: 2.5, height: 16 }, { gridUnits: true })
        .belowTokens()
        .spriteOffset({ x: 4.5, y: 0.15 }, { gridUnits: true })
        .playbackRate(1.25)
        .spriteRotation(90)

    .effect()
        .file(closest('eskie.environment.portal.tear.01.center.one_shot.full.purple'))
        .atLocation(lineStart)
        .rotateTowards(lineEnd)
        .size({ width: 2.5, height: 16 }, { gridUnits: true })
        .belowTokens()
        .spriteOffset({ x: 14.5, y: -0.15 }, { gridUnits: true })
        .playbackRate(1.25)
        .spriteRotation(270);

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
