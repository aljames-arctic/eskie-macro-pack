// Standalone Macro: Shattering Shot
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Shattering Shot' macro requires the 'Sequencer' module to be installed and active!");
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const radius = 15;
const targets = Array.from(game.user.targets);

const targetPos = await Sequencer.Crosshair.show({
    type: 'circle',
    distance: radius,
    label: 'Shattering Shot',
    icon: token.document?.texture?.src ?? '',
});
if (!targetPos || targetPos.cancelled) return;

const gridDistance = canvas.dimensions?.distance ?? 5;
const diameterUnits = (radius * 2) / gridDistance;

const sequence = new Sequence();

// Lobbed explosive charge, aim flash, and mid-air snipe detonation
sequence
    .effect()
        .file(closest('jb2a.throwable.throw.dynamite.01.orange'))
        .atLocation(token)
        .stretchTo(targetPos)
        .waitUntilFinished(-750)

    .effect()
        .file(closest('eskie.casting.physical.02.center.one_shot.orange'))
        .atLocation(token)
        .startTime(250)
        .rotateTowards(targetPos)
        .scaleToObject(1.25, { considerTokenScale: true })
        .spriteOffset({ x: -0.25 }, { gridUnits: true })
        .zIndex(1)

    .wait(500)

    .effect()
        .file(closest('jb2a.bullet.Snipe.orange'))
        .atLocation(token)
        .stretchTo(targetPos)

    // Layered shrapnel blast matching blast radius
    .effect()
        .delay(100)
        .file(closest('jb2a.explosion.01.orange'))
        .atLocation(targetPos)
        .size(diameterUnits, { gridUnits: true })
        .zIndex(5)

    .effect()
        .delay(100)
        .file(closest('jb2a.explosion.shrapnel.bomb.01.red'))
        .atLocation(targetPos)
        .size(diameterUnits, { gridUnits: true })
        .zIndex(4)
        .filter('ColorMatrix', { saturate: 0.5, hue: 15 })

    .effect()
        .delay(100)
        .file(closest('jb2a.explosion.07.purplepink'))
        .atLocation(targetPos)
        .size(diameterUnits, { gridUnits: true })
        .playbackRate(1.5)
        .zIndex(3)
        .filter('ColorMatrix', { saturate: 0.5, hue: 110 });

// Concurrent hit shudder (.motion()) and fire damage burst on each affected target
for (const target of targets) {
    sequence
        .motion(target)
            .delay(150)
            .noise({ strength: 12, frequency: 20, duration: 400 })
        .effect()
            .delay(150)
            .file(closest('eskie.damage.fire.01.orange'))
            .atLocation(target)
            .scaleToObject(1.5, { considerTokenScale: true })
            .zIndex(2);
}

await sequence.play();
