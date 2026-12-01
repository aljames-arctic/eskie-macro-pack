// Standalone Macro: Vicious Mockery
// Original Author: .eskie (EskieMoh#2969)
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) return ui.notifications.error("The 'Vicious Mockery' macro requires the 'Sequencer' module to be installed and active!");

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const targets = Array.from(game.user.targets);
if (targets.length === 0) return ui.notifications.warn('Please select at least one target!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const sequence = new Sequence();

// Purple-tinted shout emote rising from the caster
sequence.effect()
    .file(closest('eskie.emote.shout.01'))
    .atLocation(token)
    .scaleToObject(1.25, { considerTokenScale: true })
    .scaleIn(0, 500, { ease: 'easeOutCubic' })
    .filter('ColorMatrix', { hue: 210 })
    .spriteOffset({ x: 0.3, y: -0.3 }, { gridUnits: true })
    .animateProperty('spriteContainer', 'position.y', { from: 0, to: -0.1, duration: 500, gridUnits: true, ease: 'easeOutCubic' })
    .animateProperty('spriteContainer', 'position.x', { from: 0, to: 0.1, duration: 500, gridUnits: true, ease: 'easeOutCubic' })
    .fadeOut(500)
    .duration(500)
    .waitUntilFinished(-250);

// Expanding purple soundwave beneath the caster
sequence.effect()
    .file(closest('jb2a.soundwave.02.purple'))
    .atLocation(token)
    .scaleToObject(1.5, { considerTokenScale: true })
    .startTime(2000)
    .belowTokens();

const faces = [
    { delay: 0, offset: { x: 0.3, y: 0.1 }, rotation: 15 },
    { delay: 100, offset: { x: -0.35, y: -0.1 }, rotation: -25 },
    { delay: 200, offset: { x: 0.15, y: -0.35 }, rotation: 15 },
];

for (const target of targets) {
    const targetRotation = target.document.rotation ?? 0;

    // Psychic damage burst attached to the target
    sequence.effect()
        .file(closest('eskie.damage.psychic.01.pink'))
        .attachTo(target)
        .scaleToObject(0.8, { considerTokenScale: true })
        .zIndex(0);

    // Translucent psychic-shock ghost vibration overlay
    sequence.effect()
        .copySprite(target)
        .spriteRotation(-targetRotation)
        .attachTo(target)
        .scaleToObject(1, { considerTokenScale: true })
        .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
        .opacity(0.5)
        .duration(1000)
        .fadeOut(250);

    // Three staggered mocking evil-face glyphs around the target
    for (const face of faces) {
        const eff = sequence.effect();
        if (face.delay > 0) eff.delay(face.delay);
        eff.file(closest('eskie.symbol.evil_face.01.purple'))
            .attachTo(target, { offset: face.offset, gridUnits: true, bindRotation: false })
            .scaleToObject(1, { considerTokenScale: true })
            .spriteRotation(face.rotation)
            .zIndex(1);
    }
}

await sequence.play();
