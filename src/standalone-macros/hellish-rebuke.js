// Standalone Macro: Hellish Rebuke
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Hellish Rebuke' macro requires the 'Sequencer' module to be installed and active!");
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const targets = Array.from(game.user.targets);
if (targets.length === 0) return ui.notifications.warn('Please select a target!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const sequence = new Sequence();

// Pass 1: Pointed crimson arcane gesture toward each target
for (let i = 0; i < targets.length; i++) {
    const arcaneCast = sequence.effect()
        .file(closest('eskie.casting.arcane.01.side.one_shot.red'))
        .attachTo(token)
        .rotateTowards(targets[i])
        .scaleToObject(0.5)
        .spriteOffset({ x: -0.25 }, { gridUnits: true })
        .animateProperty('spriteContainer', 'position.x', { from: 0, to: 0.5, duration: 500, gridUnits: true, ease: 'easeOutQuad' })
        .zIndex(1)
        .playbackRate(1.5);

    if (i === targets.length - 1) {
        arcaneCast.waitUntilFinished(-1000);
    }
}

// Pass 2: Fiery retaliatory pulse from the caster
for (let i = 0; i < targets.length; i++) {
    const physicalPulse = sequence.effect()
        .file(closest('eskie.casting.physical.02.center.one_shot.red'))
        .attachTo(token)
        .rotateTowards(targets[i])
        .scaleToObject(1)
        .spriteOffset({ x: 0 }, { gridUnits: true })
        .filter('ColorMatrix', { hue: 25, saturate: 0.5 })
        .zIndex(2);

    if (i === targets.length - 1) {
        physicalPulse.waitUntilFinished(-750);
    }
}

// Pass 3: Engulf all targets concurrently in infernal fire ribbons
for (const target of targets) {
    sequence.effect()
        .file(closest('eskie.aura.token.generic.01.redorange'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false, bindRotation: false })
        .scaleToObject(2.1)
        .belowTokens()
        .playbackRate(1.5)
        .filter('ColorMatrix', { saturate: 0.5 });

    sequence.effect()
        .file(closest('eskie.aura.token.ribbon.02.red'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false, bindRotation: false })
        .scaleToObject(1.5)
        .filter('ColorMatrix', { hue: 10 })
        .zIndex(2);
}

sequence.wait(100);

// Pass 4: Trigger burn shudder and fire damage concurrently on all targets
for (const target of targets) {
    const targetRotation = target.document.rotation ?? 0;

    sequence.effect()
        .copySprite(target)
        .spriteRotation(-targetRotation)
        .attachTo(target, { bindRotation: false })
        .scaleToObject(1, { considerTokenScale: true })
        .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
        .opacity(0.5)
        .duration(1750)
        .fadeOut(250);

    sequence.effect()
        .file(closest('eskie.damage.fire.01.orange'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false })
        .scaleToObject(1, { considerTokenScale: true })
        .zIndex(1);
}

await sequence.play();
