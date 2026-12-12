// Standalone Macro: Interstellar Void
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error('The \'Interstellar Void\' macro requires the \'Sequencer\' module to be installed and active!');
}

const target = Array.from(game.user.targets)[0];
if (!target) return ui.notifications.warn('Please target a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const id = 'interstellarVoid';
const label = `${id} - ${target.id}`;

// Toggle off if already active on the target
const activeEffects = Sequencer.EffectManager.getEffects({ name: label, object: target }) ?? [];
const endedMotions = Sequencer.MotionManager.endMotions(target, { name: label });
if (activeEffects.length > 0 || endedMotions > 0) {
    await Sequencer.EffectManager.endEffects({ name: label, object: target });
    return;
}

const sequence = new Sequence();

// Darkened radial outpulse ring beneath the target
sequence
    .effect()
        .file(closest('jb2a.extras.tmfx.border.circle.outpulse.01.normal'))
        .atLocation(target)
        .scaleToObject(1.75, { considerTokenScale: true })
        .belowTokens()
        .filter('ColorMatrix', { brightness: 0 })

    // Masked black twilight surge enveloping the target silhouette
    .effect()
        .file(closest('eskie.aura.twilight.03.black'))
        .attachTo(target)
        .scaleToObject(1.3, { considerTokenScale: true })
        .opacity(0.75)
        .mask()

    // Delayed violet-shifted freezing cold burst
    .effect()
        .delay(250)
        .file(closest('eskie.damage.cold.01.darkpurple'))
        .attachTo(target)
        .scaleToObject(1.5, { considerTokenScale: true })
        .filter('ColorMatrix', { hue: 35 })
        .zIndex(0)

    // Translucent shivering afterimage overlay while the target remains visible
    .effect()
        .delay(150)
        .copySprite(target)
        .spriteRotation(-target.document.rotation)
        .attachTo(target)
        .scaleToObject(1, { considerTokenScale: true })
        .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
        .opacity(0.25)
        .duration(1000)
        .fadeOut(750)

    // Persistent black twilight void aura around the target
    .effect()
        .name(label)
        .file(closest('eskie.aura.token.twilight.04.black'))
        .attachTo(target)
        .scaleToObject(1.55, { considerTokenScale: true })
        .persist()
        .zIndex(1);

await sequence.play();
