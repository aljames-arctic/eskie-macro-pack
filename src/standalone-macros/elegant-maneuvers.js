// Standalone Macro: Elegant Maneuver
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) return ui.notifications.error("The 'Elegant Maneuver' macro requires the 'Sequencer' module to be installed and active!");

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;
const tokenRotation = token.document.rotation ?? 0;

const sequence = new Sequence();

// Golden translucent afterimage trail following the token's flourish
sequence.effect()
    .copySprite(token)
    .spriteRotation(-tokenRotation)
    .atLocation(token)
    .scaleToObject(1, { considerTokenScale: true })
    .duration(500)
    .fadeOut(500)
    .repeats(16, 100, 100)
    .belowTokens()
    .opacity(0.25)
    .tint('#fed401')
    .filter('ColorMatrix', { brightness: 1.5 });

// Dual-axis figure-8 flourish motion on the token
sequence.motion(token)
    .delay(50)
    .oscillate({
        period: 250,
        waveform: 'sine',
        y: { amplitude: -8 },
        duration: 500,
    })
    .oscillate({
        period: 500,
        waveform: 'sine',
        x: { amplitude: 24 },
        duration: 500,
    });

// Golden ground smoke burst underneath the token
sequence.effect()
    .file(closest('eskie.smoke.07.white'))
    .atLocation(token)
    .scaleToObject(2.5, { considerTokenScale: true })
    .belowTokens()
    .opacity(0.2)
    .tint('#fed401')
    .filter('ColorMatrix', { brightness: 2 });

// Rising crimson rose petals drifting upward around the token
sequence.effect()
    .file(closest('eskie.nature.flower.particle.01.red'))
    .attachTo(token)
    .scaleToObject(1.5, { considerTokenScale: true })
    .fadeIn(250, { ease: 'easeOutQuint' })
    .fadeOut(1000, { ease: 'easeOutSine' })
    .playbackRate(1.75)
    .animateProperty('spriteContainer', 'position.y', { from: 0, to: -0.25, duration: 1400, gridUnits: true, ease: 'easeOutSine' })
    .duration(3500);

// Golden-shifted swirling ribbon aura around the token
sequence.effect()
    .file(closest('eskie.aura.token.ribbon.02.teal'))
    .attachTo(token)
    .scaleToObject(1.55, { considerTokenScale: true })
    .filter('ColorMatrix', { brightness: 1.5, hue: 220 })
    .opacity(0.6)
    .zIndex(1);

await sequence.play();
