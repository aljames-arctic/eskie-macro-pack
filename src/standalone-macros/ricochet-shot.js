// Standalone Macro: Ricochet Shot
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Ricochet Shot' macro requires the 'Sequencer' module to be installed and active!");
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const finalTarget = Array.from(game.user.targets)[0];
if (!finalTarget) return ui.notifications.warn('No target selected.');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

// Configuration
const bounces = 1;
const projectile = 'jb2a.bullet.01.orange';
const delay = -200;
const startTime = 0;

const tokenWidth = token.document?.width ?? 1;
const positions = [];

for (let i = 0; i < bounces; i++) {
    const position = await Sequencer.Crosshair.show({
        t: 'circle',
        distance: tokenWidth * 2.5,
        snap: { position: 0 },
        gridHighlight: false,
        borderAlpha: 0,
        label: `Ricochet Point ${i + 1}`,
        icon: token.document?.texture?.src ?? '',
    });
    if (!position || position.cancelled) break;
    positions.push({ x: position.x, y: position.y });
}

const sequence = new Sequence();

for (let e = 0; e < positions.length + 1; e++) {
    const initialPosition = e === 0 ? token : positions[e - 1];
    const segmentTarget = e === positions.length ? finalTarget : positions[e];

    sequence
        .effect()
            .file(closest(projectile))
            .atLocation(initialPosition)
            .stretchTo(segmentTarget)
            .startTime(startTime)
            .waitUntilFinished(delay);
}

await sequence.play();
