// Standalone Macro: Eldritch Blast
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Eldritch Blast' macro requires the 'Sequencer' module to be installed and active!");
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const targets = Array.from(game.user.targets);
if (targets.length === 0) return ui.notifications.warn('Please select a target!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const sequence = new Sequence();

// Pass 1: Play side arcane cast sigils concurrently toward all targets
for (let i = 0; i < targets.length; i++) {
    const castEffect = sequence.effect()
        .file(closest('eskie.casting.arcane.01.side.one_shot.purple'))
        .attachTo(token)
        .rotateTowards(targets[i])
        .scaleToObject(1)
        .spriteOffset({ x: 0 }, { gridUnits: true })
        .zIndex(1)
        .playbackRate(1.5);

    if (i === targets.length - 1) {
        castEffect.waitUntilFinished(-500);
    }
}

// Pass 2: Fire Eldritch Blast beam(s) concurrently toward all targets
for (let i = 0; i < targets.length; i++) {
    const beamEffect = sequence.effect()
        .file(closest('jb2a.eldritch_blast.purple'))
        .atLocation(token)
        .scale(0.5)
        .stretchTo(targets[i], { randomOffset: 0.25 })
        .startTime(1000)
        .playbackRate(2)
        .template({ gridSize: 200, startPoint: 50, endPoint: 200 })
        .zIndex(1);

    if (i === targets.length - 1) {
        beamEffect.waitUntilFinished(-1500);
    }
}

// Pass 3: Apply force impact, shudder, and eldritch tendrils concurrently on all targets
for (const target of targets) {
    const targetRotation = target.document.rotation ?? 0;

    sequence.effect()
        .copySprite(target)
        .spriteRotation(-targetRotation)
        .attachTo(target)
        .scaleToObject(1, { considerTokenScale: true })
        .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
        .opacity(0.5)
        .duration(1000)
        .fadeOut(250);

    sequence.effect()
        .file(closest('eskie.damage.force.01.lightpurple'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false })
        .scaleToObject(1, { considerTokenScale: true })
        .zIndex(0)
        .filter('ColorMatrix', { brightness: 0 });

    sequence.effect()
        .file(closest('eskie.objects.biological.tentacle.circle.01.shadow.black'))
        .attachTo(target)
        .scaleToObject(2.5)
        .belowTokens()
        .startTime(300)
        .opacity(0.75)
        .randomRotation()
        .zIndex(2)
        .duration(800)
        .fadeOut(500, { ease: 'easeOutSine' });
}

await sequence.play();
