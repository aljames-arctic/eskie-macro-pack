// Standalone Macro: Hex (Toggle)
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Hex' macro requires the 'Sequencer' module to be installed and active!");
}

const targets = Array.from(game.user.targets);
if (targets.length === 0) return ui.notifications.warn('Please select a target!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const id = 'hex';
const persistRune = true;

const isEffectActive = (target) => {
    const label = `${id} - ${target.id}`;
    return (Sequencer.EffectManager.getEffects({ name: label, object: target }) ?? []).length > 0
        || (Sequencer.EffectManager.getEffects({ name: id, object: target }) ?? []).length > 0;
};

if (targets.some((target) => isEffectActive(target))) {
    for (const target of targets) {
        const label = `${id} - ${target.id}`;
        await Sequencer.EffectManager.endEffects({ name: label, object: target });
        await Sequencer.EffectManager.endEffects({ name: id, object: target });
    }
    return;
}

const sequence = new Sequence();

for (const target of targets) {
    const label = `${id} - ${target.id}`;

    // Dark curling miasma enveloping the cursed target
    sequence.effect()
        .name(label)
        .file(closest('eskie.aura.token.generic.01.black'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false })
        .scaleToObject(1)
        .startTime(2250)
        .spriteOffset({ y: -0.05 }, { gridUnits: true })
        .scaleIn(0, 750, { ease: 'easeOutQuint' });

    // Purple warlock curse eye glyph
    sequence.effect()
        .name(label)
        .file(closest('eskie.symbol.eye.01.purple'))
        .attachTo(target)
        .scaleToObject(0.65)
        .scaleIn(0, 500, { ease: 'easeOutQuint' })
        .zIndex(1);

    // Dark purple ward rune beneath the target
    const wardRune = sequence.effect()
        .name(label)
        .file(closest('jb2a.ward.rune.dark_purple.01'))
        .attachTo(target)
        .scaleToObject(1.65)
        .fadeOut(3000)
        .opacity(1)
        .belowTokens()
        .scaleIn(0, 250, { ease: 'easeOutCubic' });

    if (persistRune) {
        wardRune.persist();
    } else {
        wardRune.duration(3500);
    }

    // Shadow outflow ring expanding beneath the target
    sequence.effect()
        .name(label)
        .file(closest('jb2a.extras.tmfx.outflow.circle.04'))
        .attachTo(target)
        .belowTokens()
        .filter('ColorMatrix', { brightness: -1 })
        .opacity(2)
        .scaleToObject(1.35)
        .scaleIn(0, 500, { ease: 'easeOutCubic' })
        .fadeOut(500);
}

await sequence.play();
