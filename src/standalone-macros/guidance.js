// Standalone Macro: Guidance
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) return ui.notifications.error("The 'Guidance' macro requires the 'Sequencer' module to be installed and active!");

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const target = Array.from(game.user.targets)[0] ?? token;
const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const id = 'Guidance';
const label = `${target.name} ${id}`;

// Toggle off active persistent Guidance effect on target
const activeEffects = Sequencer.EffectManager.getEffects({ name: label, object: target }) ?? [];
if (activeEffects.length > 0) {
    await Sequencer.EffectManager.endEffects({ name: label, object: target });
    return ui.notifications.info(`Ended Guidance on ${target.name}.`);
}

const sequence = new Sequence();

// Divine casting sigil extending from the caster toward the target
const castEffect = sequence.effect()
    .file(closest('eskie.casting.divine.01.side.one_shot.yellow'))
    .attachTo(token)
    .scaleToObject(1, { considerTokenScale: true });

if (token !== target) {
    castEffect.rotateTowards(target);
}

castEffect
    .animateProperty('spriteContainer', 'position.x', { from: -0.5, to: 0.05, duration: 750, gridUnits: true, ease: 'easeOutSine' })
    .waitUntilFinished(-750);

// Golden buff pulse around the guided target
sequence.effect()
    .file(closest('eskie.buff.one_shot.simple.orange'))
    .attachTo(target, { bindRotation: false })
    .scaleToObject(1, { considerTokenScale: true })
    .playbackRate(1.5)
    .filter('ColorMatrix', { hue: 27 });

// Radiant golden impact spark on target
sequence.effect()
    .file(closest('jb2a.impact.002.yellow'))
    .attachTo(target)
    .scaleToObject(0.8, { considerTokenScale: true })
    .zIndex(2);

// Transient star ward glyph settling on target
sequence.effect()
    .name(label)
    .file(closest('jb2a.ward.star.yellow.01'))
    .attachTo(target)
    .scaleToObject(0.8, { considerTokenScale: true })
    .fadeIn(500)
    .fadeOut(500)
    .duration(1500);

// Persistent golden shine signifying active Guidance
sequence.effect()
    .name(label)
    .file(closest('eskie.environment.lighting.shine.01.gold'))
    .attachTo(target)
    .scaleToObject(1.8, { considerTokenScale: true })
    .fadeIn(1000)
    .fadeOut(500)
    .persist();

await sequence.play();
