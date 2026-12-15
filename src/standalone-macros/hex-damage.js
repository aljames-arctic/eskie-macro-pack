// Standalone Macro: Hex Damage
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Hex Damage' macro requires the 'Sequencer' module to be installed and active!");
}

const targets = Array.from(game.user.targets);
if (targets.length === 0) return ui.notifications.warn('Please select a target!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const sequence = new Sequence();

for (const target of targets) {
    const targetRotation = target.document.rotation ?? 0;

    // Expanding dark aura beneath the cursed target
    sequence.effect()
        .file(closest('eskie.aura.token.generic.01.black'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false })
        .scaleToObject(2.1)
        .startTime(2250)
        .spriteOffset({ y: -0.05 }, { gridUnits: true })
        .scaleIn(0, 750, { ease: 'easeOutQuint' })
        .belowTokens();

    // Translucent hit-vibration ghost overlay
    sequence.effect()
        .copySprite(target)
        .spriteRotation(-targetRotation)
        .attachTo(target)
        .scaleToObject(1, { considerTokenScale: true })
        .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
        .opacity(0.5)
        .duration(1000)
        .fadeOut(250);

    // Necrotic curse burst
    sequence.effect()
        .file(closest('eskie.damage.necrotic.01.black'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false })
        .scaleToObject(1, { considerTokenScale: true })
        .zIndex(1);

    // Purple hex eye sigil flaring over the target
    sequence.effect()
        .file(closest('eskie.symbol.eye.01.purple'))
        .attachTo(target)
        .scaleToObject(0.65)
        .scaleIn(0, 500, { ease: 'easeOutQuint' })
        .zIndex(2);
}

await sequence.play();
