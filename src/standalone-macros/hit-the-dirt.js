// Standalone Macro: Hit the Dirt
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Hit the Dirt' macro requires the 'Sequencer' module to be installed and active!");
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const label = `Hit the Dirt - ${token.id}`;
const tokenRotation = token.document.rotation ?? 0;

// Toggle / re-entrant persistent effect handling: end prone state and stand back up if active
const activeEffects = Sequencer.EffectManager.getEffects({ name: label, object: token }) ?? [];
if ((activeEffects?.length ?? 0) > 0) {
    const appliedDelta = token.document?.getFlag?.('eskie-macros', 'hitTheDirtRotateDelta') ?? 90;
    await Sequencer.EffectManager.endEffects({ name: label, object: token });
    await new Sequence()
        .animation()
            .on(token)
            .rotate(tokenRotation - appliedDelta)
        .play();
    return;
}

async function getPosition(templateDoc, config = {}) {
    if (templateDoc) {
        let primary;
        if (templateDoc.documentName === 'Region' || templateDoc.shapes) {
            const shape = templateDoc.shapes?.[0];
            primary = { x: shape?.x ?? 0, y: shape?.y ?? 0 };
        } else {
            const farpoint = templateDoc.object?.ray?.B;
            primary = { x: farpoint?.x ?? templateDoc.x, y: farpoint?.y ?? templateDoc.y };
        }
        return primary;
    } else {
        const position = await Sequencer.Crosshair.show(config);
        if (!position || position.cancelled) return null;
        return position;
    }
}

const tokenWidth = token.document?.width ?? 1;
const cfg = {
    t: 'circle',
    distance: tokenWidth * 2.5,
    radius: tokenWidth * 2.5,
    size: tokenWidth,
    snap: { position: tokenWidth % 2 === 0 ? 240 : 1 },
    gridHighlight: false,
    borderAlpha: 0,
    icon: 'icons/magic/control/silhouette-fall-slip-prone.webp',
    label: 'Hit The Dirt!',
    tag: 'Hit The Dirt!',
    drawIcon: true,
    drawOutline: true,
    rememberControlled: true,
};

const position = await getPosition(scope?.template, cfg);
if (!position) return;

const gridSize = canvas.grid?.size ?? 100;
const startCenter = token.center ?? {
    x: token.x + (token.w ?? (tokenWidth * gridSize)) / 2,
    y: token.y + (token.h ?? ((token.document?.height ?? 1) * gridSize)) / 2,
};
const diveDelta = {
    x: position.x - startCenter.x,
    y: position.y - startCenter.y,
};
const rotateDelta = startCenter.x < position.x ? 90 : -90;

const sequence = new Sequence();

// Departure dirt dust cloud at launch location
sequence.effect()
    .delay(100)
    .file(closest('eskie.smoke.03.tan'))
    .atLocation(token, { ignoreMotion: true })
    .scaleToObject(1.25, { considerTokenScale: true })
    .belowTokens()
    .opacity(0.5);

// Motion shadow tracking underneath the diving character
sequence.effect()
    .copySprite(token)
    .spriteRotation(-tokenRotation)
    .atLocation(token, { ignoreMotion: true })
    .scaleToObject(0.9, { considerTokenScale: true })
    .moveTowards(position, { delay: 100, rotate: false, ease: 'easeOutQuint' })
    .duration(1500)
    .belowTokens()
    .filter('ColorMatrix', { saturate: -1, brightness: 0 })
    .filter('Blur', { blurX: 5, blurY: 10 })
    .opacity(0.5);

// Target dirt impact puff as token lands
sequence.effect()
    .delay(850)
    .file(closest('eskie.smoke.01.tan'))
    .atLocation(position)
    .rotateTowards(token, { ignoreMotion: true })
    .scaleToObject(1.5, { considerTokenScale: true })
    .belowTokens()
    .spriteOffset({ x: -1 }, { gridUnits: true })
    .zIndex(0)
    .spriteRotation(180)
    .opacity(0.5);

// Quick reactive dive parabolic trajectory and directional prone tilt via .motion()
sequence.motion(token)
    .moveBy(diveDelta, { delay: 100, duration: 1100, ease: 'easeOutQuint', return: false })
    .moveBy(
        [
            { v: { x: 0, y: 0 } },
            { v: { x: 0, y: -0.8 }, duration: 550, inEase: 'easeOutQuint' },
            { v: { x: 0, y: 0 }, duration: 550, inEase: 'easeOutQuad' },
        ],
        { delay: 100, gridUnits: true, return: false }
    )
    .rotateBy(rotateDelta, { delay: 100, duration: 500, ease: 'easeOutCubic', return: false })
    .persistUntilUpdate();

sequence.wait(1200);

// Commit final position and directional prone tilt to token document
sequence.animation()
    .on(token)
    .teleportTo(position, { relativeToCenter: true })
    .rotate(tokenRotation + rotateDelta);

sequence.thenDo(async () => {
    await token.document?.setFlag?.('eskie-macros', 'hitTheDirtRotateDelta', rotateDelta);
});

// Persistent tracking effect for prone state & macro toggle support
sequence.effect()
    .name(label)
    .attachTo(token)
    .persist()
    .private();

await sequence.play();
