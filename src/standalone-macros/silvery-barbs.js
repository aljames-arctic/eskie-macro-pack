// Standalone Macro: Silvery Barbs
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) return ui.notifications.error("The 'Silvery Barbs' macro requires the 'Sequencer' module to be installed and active!");

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const targets = Array.from(game.user.targets);
const target = targets[0];
if (!target) return ui.notifications.warn('Please select a target (and optionally a second ally target)!');

const ally = targets[1] ?? null;
const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const sequence = new Sequence();

// Caster arcane reaction sigil aimed at the disrupted creature
sequence.effect()
    .file(closest('eskie.casting.arcane.01.side.one_shot.white'))
    .attachTo(token)
    .rotateTowards(target)
    .scaleToObject(1.25, { considerTokenScale: true })
    .spriteOffset({ x: -0.15 }, { gridUnits: true })
    .opacity(0.8);

sequence.wait(750);

// Subtle disorienting rotational wobble on the disrupted target
sequence.motion(target)
    .oscillate({
        period: 500,
        waveform: 'sine',
        rotation: { amplitude: 2 },
        duration: 1500,
    });

// Silvery-blue ribbon siphon swirling around the disrupted target
sequence.effect()
    .file(closest('eskie.aura.token.ribbon.02.blue'))
    .attachTo(target, { bindAlpha: false, bindRotation: false })
    .scaleToObject(1.55, { considerTokenScale: true })
    .filter('ColorMatrix', { brightness: 1.5, saturate: -0.75 })
    .opacity(0.75)
    .rotate(180)
    .zIndex(1)
    .duration(950);

// Silvery twinkling stars shimmering beneath the disrupted target
sequence.effect()
    .file(closest('eskie.star.twinkling_star.02.blue'))
    .attachTo(target, { bindAlpha: false, bindRotation: false })
    .scaleToObject(1.75, { considerTokenScale: true })
    .filter('ColorMatrix', { brightness: 2, saturate: -0.75 })
    .belowTokens();

// Masked inflow draining luck from the disrupted target
sequence.effect()
    .file(closest('jb2a.extras.tmfx.inflow.circle.04'))
    .attachTo(target, { bindAlpha: false, bindRotation: false })
    .scaleToObject(1, { considerTokenScale: true })
    .mask()
    .opacity(0.85)
    .fadeIn(500)
    .fadeOut(500)
    .duration(2000);

// Optional empowerment phase granting advantage to the chosen ally
if (ally) {
    sequence.wait(1000);

    sequence.motion(ally)
        .delay(250)
        .oscillate({
            period: 500,
            waveform: 'sine',
            y: { amplitude: -8 },
            duration: 250,
        });

    sequence.effect()
        .file(closest('eskie.aura.token.ribbon.02.blue'))
        .attachTo(ally, { bindRotation: false })
        .scaleToObject(1.55, { considerTokenScale: true })
        .filter('ColorMatrix', { brightness: 1.5, saturate: -0.75 })
        .opacity(0.75)
        .zIndex(1)
        .duration(950);

    sequence.effect()
        .file(closest('eskie.buff.one_shot.simple.blue'))
        .attachTo(ally, { bindRotation: false })
        .scaleToObject(1, { considerTokenScale: true })
        .filter('ColorMatrix', { brightness: 1.5, saturate: -0.75 });
}

await sequence.play();
