// Standalone Macro: Spray of Stars
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error('The \'Spray of Stars\' macro requires the \'Sequencer\' module to be installed and active!');
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

// Define the angle of your cone (DnD5e cones use 53.13°, PF2e cones use 90°)
const angle = 90;
const distance = 15;

const position = await Sequencer.Crosshair.show({
    t: 'cone',
    location: {
        obj: token,
        lockToEdge: true,
        lockToEdgeDirection: true,
    },
    distance,
    angle,
    label: 'Spray of Stars',
    icon: token.document.texture.src ?? '',
});
if (!position || position.cancelled) return;

const gridSize = canvas.grid.size;
const gridDistance = canvas.dimensions.distance ?? 5;
const dirRad = ((position.direction ?? 0) * Math.PI) / 180;
const distPx = (distance / gridDistance) * gridSize;
const tip = position.cachedPosition?.target ?? {
    x: position.x + (Math.cos(dirRad) * distPx),
    y: position.y + (Math.sin(dirRad) * distPx),
};

const direction = Math.atan2(tip.y - token.center.y, tip.x - token.center.x);
const forwardX = Math.cos(direction);
const forwardY = Math.sin(direction);
const sideX = -Math.sin(direction);
const sideY = Math.cos(direction);

const volleyOffsets = [
    [0, 0],
    [-0.5, 1.5],
    [-0.5, -1.5],
    [-0.25, 0.75],
    [-0.25, -0.75],
];

const volleyPoints = volleyOffsets.map(([forwardOffset, sideOffset]) => ({
    x: tip.x + (forwardX * forwardOffset * gridSize) + (sideX * sideOffset * gridSize),
    y: tip.y + (forwardY * forwardOffset * gridSize) + (sideY * sideOffset * gridSize),
}));

const sequence = new Sequence();

// Divine side cast oriented down the cone center line
sequence
    .effect()
        .file(closest('eskie.casting.divine.01.side.one_shot.white'))
        .attachTo(token)
        .rotateTowards(tip)
        .scaleToObject(1.75, { considerTokenScale: true })
        .spriteOffset({ x: -0.45 * token.document.width }, { gridUnits: true })
        .waitUntilFinished(-850);

// Five concurrent twilight star streaks fanning across the cone
for (let i = 0; i < volleyPoints.length; i++) {
    const volleyPoint = volleyPoints[i];
    const starSeq = new Sequence()
        .effect()
            .delay(10, 50)
            .name(`Star ${i + 1}`)
            .file(closest('eskie.twilight.ranged.01.black'))
            .attachTo(token, { offset: { x: 0.5 }, gridUnits: true, local: true })
            .stretchTo(volleyPoint)
            .scale(0.5)
            .playbackRate(1.1)
            .template({ gridSize: 200, startPoint: 150, endPoint: 0 })
            .randomizeMirrorY()
            .waitUntilFinished(-600)

        .effect()
            .file(closest('eskie.star.02.white'))
            .size(1, { gridUnits: true })
            .atLocation(volleyPoint);

    sequence.addSequence(starSeq);
}

await sequence.play();
