// Standalone Macro: Arms of Hadar
// Original Author: .eskie / EskieMoh#2969
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Arms of Hadar' macro requires the 'Sequencer' module to be installed and active!");
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const id = 'armsOfHadar';
const excludeSelf = true;

let targets = Array.from(game.user.targets);
if (excludeSelf) {
    targets = targets.filter((t) => t.id !== token.id);
}

// Dialog for selection between visual styles (similar to Rage / Mirror Image)
const choice = await Dialog.wait({
    title: 'Arms of Hadar',
    content: "<p style='text-align: center;'>Select a visual style for Arms of Hadar:</p>",
    buttons: {
        v2: {
            icon: '<i class="fas fa-tent" style="color: #8b5cf6;"></i>',
            label: 'Shadow Tentacles (V2)',
            callback: () => 'v2',
        },
        v1: {
            icon: '<i class="fas fa-bahai" style="color: #6b21a8;"></i>',
            label: 'Classic Knockback (V1)',
            callback: () => 'v1',
        },
    },
    default: 'v2',
    close: () => null,
});

if (!choice) return;

const sequence = new Sequence();

if (choice === 'v1') {
    // V1 - Classic JB2A Tendrils with radial target knockback
    sequence
        .effect()
            .name(id)
            .atLocation(token)
            .file(closest('jb2a.ward.rune.dark_purple.01'))
            .scaleToObject(1.85)
            .scaleIn(0, 600, { ease: 'easeOutCubic' })
            .belowTokens()
            .fadeOut(2000)
            .zIndex(0)

        .effect()
            .file(closest('jb2a.arms_of_hadar.dark_purple'))
            .atLocation(token)
            .randomRotation()
            .scaleIn(0, 1500, { ease: 'easeOutCirc' })
            .fadeOut(500)
            .belowTokens()
            .scaleToObject(1.75)
            .zIndex(1)

        .effect()
            .file(closest('jb2a.extras.tmfx.outflow.circle.01'))
            .atLocation(token)
            .filter('ColorMatrix', { brightness: -1 })
            .randomRotation()
            .size(1.5, { gridUnits: true })
            .rotateIn(180, 600, { ease: 'easeOutCubic' })
            .scaleIn(0, 600, { ease: 'easeOutCubic' })
            .belowTokens()
            .zIndex(0.1)

        .effect()
            .file(closest('jb2a.particles.outward.purple.01.02'))
            .scaleIn(0, 1000, { ease: 'easeOutQuint' })
            .delay(500)
            .fadeOut(1000)
            .atLocation(token)
            .duration(1000)
            .size(1.75, { gridUnits: true })
            .animateProperty('spriteContainer', 'position.y', { from: 0, to: -0.5, gridUnits: true, duration: 1000 })
            .filter('ColorMatrix', { brightness: -1 })
            .zIndex(1)

        .wait(1000)

        .effect()
            .file(closest('jb2a.extras.tmfx.border.circle.inpulse.01.fast'))
            .atLocation(token)
            .scaleToObject(1.5)
            .filter('ColorMatrix', { brightness: -1 })
            .waitUntilFinished()

        .effect()
            .delay(150)
            .belowTokens()
            .file(closest('jb2a.impact.ground_crack.dark_red.02'))
            .atLocation(token)
            .size(3.5, { gridUnits: true })
            .filter('ColorMatrix', { hue: -100, brightness: -1 })

        .effect()
            .delay(150)
            .file(closest('jb2a.impact.004.dark_purple'))
            .atLocation(token)
            .scaleToObject(4)
            .filter('ColorMatrix', { hue: -100, brightness: -1 })
            .scaleIn(0, 500, { ease: 'easeOutCirc' })

        .effect()
            .delay(150)
            .file(closest('jb2a.arms_of_hadar.dark_purple'))
            .atLocation(token)
            .randomRotation()
            .scaleIn(0, 750, { ease: 'easeOutCirc' })
            .animateProperty('sprite', 'width', { from: 5.5, to: 0, duration: 1500, delay: 1000, gridUnits: true, ease: 'easeOutCirc' })
            .animateProperty('sprite', 'height', { from: 5.5, to: 0, duration: 1500, delay: 1000, gridUnits: true, ease: 'easeOutCirc' })
            .fadeOut(500)
            .size(6, { gridUnits: true })
            .belowTokens()
            .zIndex(1)
            .duration(2000)

        .thenDo(() => {
            const gridSize = canvas.grid.size ?? 100;
            const tokenCenterX = token.center.x;
            const tokenCenterY = token.center.y;

            targets.forEach((target) => {
                const targetCenterX = target.center.x;
                const targetCenterY = target.center.y;
                const rotation = target.document.rotation ?? 0;
                const width = target.document.width ?? 1;

                const pushDelta = {
                    x: -(gridSize / 2.5) * Math.sign(tokenCenterX - targetCenterX),
                    y: -(gridSize / 2.5) * Math.sign(tokenCenterY - targetCenterY),
                };

                new Sequence()
                    .motion(target)
                    .moveBy(pushDelta, {
                        duration: 750,
                        ease: 'easeOutBack',
                        returnDuration: 1500,
                        easeOut: 'easeOutBack',
                    })
                    .effect()
                    .copySprite(target)
                    .spriteRotation(-rotation)
                    .attachTo(target, { bindAlpha: false })
                    .scaleToObject(width, { considerTokenScale: true })
                    .duration(750)
                    .loopProperty('spriteContainer', 'position.x', { from: -0.05, to: 0.05, duration: 175, pingPong: true, gridUnits: true })
                    .opacity(0.15)
                    .zIndex(0.1)
                    .play();
            });
        });
} else {
    // V2 - Shadow Ripples & Tentacles (Dec 2025 Eskie Effects)
    const tokenWidth = token.document.width ?? 1;

    sequence
        .effect()
            .name(id)
            .file(closest('eskie.environment.water.ripples.floating.03.white'))
            .attachTo(token)
            .size(tokenWidth + 2, { gridUnits: true })
            .belowTokens()
            .duration(900)
            .fadeIn(900)
            .opacity(0.65)
            .scaleOut(0, 900, { ease: 'easeInCubic' })
            .tint('#010101')

        .effect()
            .name(id)
            .file(closest('eskie.casting.arcane.01.center.one_shot.purple'))
            .attachTo(token)
            .scaleToObject(0.8)
            .zIndex(1)
            .waitUntilFinished(-1000)

        .effect()
            .name(id)
            .file(closest('eskie.environment.water.ripples.floating.03.white'))
            .attachTo(token)
            .size(tokenWidth + 4, { gridUnits: true })
            .belowTokens()
            .duration(1500)
            .fadeOut(1500)
            .opacity(0.65)
            .scaleIn(0, 1500, { ease: 'easeOutCubic' })
            .tint('#010101')

        .effect()
            .name(id)
            .file(closest('eskie.objects.biological.tentacle.circle.01.shadow.black'))
            .attachTo(token)
            .size(tokenWidth + 5.75, { gridUnits: true })
            .belowTokens()
            .zIndex(2)

        .wait(250);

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
            .file(closest('eskie.damage.necrotic.01.black'))
            .attachTo(target, { bindAlpha: false, bindVisibility: false })
            .scaleToObject(1.5, { considerTokenScale: true })
            .zIndex(1);
    }
}

await sequence.play();
