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

// Configuration (set maxBounces to a number to cap bounces, or leave null for unbounded)
const maxBounces = scope?.maxBounces ?? null;
const projectile = 'jb2a.bullet.01.orange';
const delay = -200;
const startTime = 0;
const showMarkers = true;
const markerFile = 'jb2a.token_border.circle.static.blue.001';
const markerScale = 0.5;
const markerNamePrefix = 'RicochetShotMarker';
const markerTextStyle = {
    fontSize: 80,
    strokeThickness: 4,
    fill: 'white',
    stroke: '#bddbe8',
};

const tokenWidth = token.document.width;
const positions = [];

if (maxBounces === null || maxBounces > 0) {
    const promptText = maxBounces !== null
        ? `Click to select up to ${maxBounces} position${maxBounces === 1 ? '' : 's'}. Right-click or press Escape to finish.`
        : 'Click to select positions. Right-click or press Escape to finish.';
    ui.notifications.info(promptText);

    let index = 0;
    while (maxBounces === null || index < maxBounces) {
        const labelText = maxBounces !== null
            ? `Ricochet Point ${index + 1}/${maxBounces}`
            : `Ricochet Point ${index + 1}`;
        const position = await Sequencer.Crosshair.show({
            t: 'circle',
            distance: tokenWidth * 2.5,
            snap: { position: 0 },
            gridHighlight: false,
            borderAlpha: 0,
            label: { text: labelText, dx: 0, dy: 50 },
            icon: token.document.texture?.src ?? '',
        });
        if (!position || position.cancelled) break;
        positions.push({ x: position.x, y: position.y });
        index++;

        if (showMarkers) {
            new Sequence()
                .effect()
                .file(closest(markerFile))
                .scale(markerScale)
                .opacity(1)
                .atLocation(position)
                .persist()
                .locally()
                .name(`${markerNamePrefix}${index}`)
                .text(`${index}`, markerTextStyle)
                .play();
        }
    }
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

    if (showMarkers && e < positions.length) {
        const markerName = `${markerNamePrefix}${e + 1}`;
        sequence.thenDo(() => {
            Sequencer.EffectManager.endEffects({ name: markerName });
        });
    }
}

await sequence.play();
