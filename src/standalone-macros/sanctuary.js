// Standalone Macro: Sanctuary
// Original Author: .eskie (EskieMoh#2969)
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) return ui.notifications.error("The 'Sanctuary' macro requires the 'Sequencer' module to be installed and active!");

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const targets = Array.from(game.user.targets);
if (targets.length === 0) return ui.notifications.warn('Please select a target!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const id = 'Sanctuary';
const glowColor = '#ffffff';

// Toggle off active persistent Sanctuary effects on targeted tokens
const activeTargets = targets.filter((target) => {
    const label = `${target.name} ${id}`;
    return Sequencer.EffectManager.getEffects({ name: label, object: target }).length > 0;
});

if (activeTargets.length > 0) {
    for (const target of activeTargets) {
        const label = `${target.name} ${id}`;
        await Sequencer.EffectManager.endEffects({ name: label, object: target });
    }
    return ui.notifications.info('Ended Sanctuary.');
}

const sequence = new Sequence();

// Divine white casting sigil on the caster
sequence.effect()
    .file(closest('eskie.casting.divine.01.center.one_shot.white'))
    .attachTo(token)
    .scaleToObject(1.25, { considerTokenScale: true });

for (const target of targets) {
    const label = `${target.name} ${id}`;
    const targetRotation = target.document.rotation ?? 0;

    // Overhead white god ray illuminating the warded target
    sequence.effect()
        .name(label)
        .file(closest('eskie.environment.lighting.god_ray.02.white'))
        .attachTo(target, { bindRotation: false })
        .scaleToObject(3, { considerTokenScale: true })
        .fadeIn(1000, { ease: 'easeInCubic' })
        .fadeOut(1500, { ease: 'easeInSine' })
        .opacity(0.45)
        .spriteOffset({ y: -0.35 }, { gridUnits: true })
        .aboveLighting()
        .persist();

    // Desaturated luminous butterflies orbiting the warded target
    sequence.effect()
        .name(label)
        .file(closest('jb2a.butterflies.single.blue'))
        .attachTo(target, { bindRotation: false })
        .scaleToObject(1.5, { considerTokenScale: true })
        .fadeIn(1000, { ease: 'easeInCubic' })
        .fadeOut(1500, { ease: 'easeInSine' })
        .persist()
        .filter('ColorMatrix', { brightness: 1.35, saturate: -1 });

    // Desaturated protective ground ring underneath the warded target
    sequence.effect()
        .name(label)
        .file(closest('jb2a.bless.200px.loop.blue'))
        .attachTo(target)
        .scaleToObject(1.5, { considerTokenScale: true })
        .opacity(0.5)
        .fadeIn(1000, { ease: 'easeInCubic' })
        .fadeOut(1500, { ease: 'easeInSine' })
        .persist()
        .belowTokens()
        .filter('ColorMatrix', { brightness: 1.35, saturate: -1 });

    // Persistent white glow outline behind the warded target
    sequence.effect()
        .name(label)
        .copySprite(target)
        .spriteRotation(-targetRotation)
        .attachTo(target, { bindAlpha: false, bindVisibility: false })
        .belowTokens()
        .scaleToObject(1, { considerTokenScale: true })
        .filter('Glow', { color: glowColor, distance: 4, outerStrength: 4, innerStrength: 0, knockout: true })
        .fadeIn(500)
        .fadeOut(500)
        .persist()
        .zIndex(1);
}

await sequence.play();
