// Standalone Macro: Healing Word
// Original Author: .eskie (EskieMoh#2969)
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) return ui.notifications.error("The 'Healing Word' macro requires the 'Sequencer' module to be installed and active!");

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const targets = Array.from(game.user.targets);
if (targets.length === 0) return ui.notifications.warn('Please select a target!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const color = 'green';
const defaultWord = 'Heal!';

function getColor(c) {
    switch ((c ?? 'green').toLowerCase()) {
        case 'red': return { shoutHue: -60, glowColor: 0xff4444 };
        case 'yellow': return { shoutHue: 0, glowColor: 0xffe14d };
        case 'green': return { shoutHue: 30, glowColor: 0xd3eb6a };
        case 'blue': return { shoutHue: 150, glowColor: 0x4da6ff };
        case 'purple': return { shoutHue: 210, glowColor: 0xc86aff };
        default: return { shoutHue: 30, glowColor: c };
    }
}

let word = defaultWord;
const dialogCls = foundry.applications?.api?.DialogV2;
if (dialogCls?.prompt) {
    word = await dialogCls.prompt({
        window: { title: 'Healing Word' },
        content: '<div class="form-group"><label>What do you say?</label><input type="text" name="word" value="Heal!" autofocus /></div>',
        ok: {
            label: 'Cast!',
            callback: (_event, button) => {
                const input = (button.form ?? button.element)?.querySelector?.('input[name="word"]');
                const val = input?.value?.trim();
                return Boolean(val) ? val : null;
            },
        },
        rejectClose: false,
    });
}

if (!word) return;

const colorVal = getColor(color);
const seq = new Sequence();

// Caster shout emote rising away from the speaker
seq.effect()
    .file(closest('eskie.emote.shout.01'))
    .atLocation(token)
    .scaleToObject(1.25, { considerTokenScale: true })
    .scaleIn(0, 500, { ease: 'easeOutCubic' })
    .filter('ColorMatrix', { hue: colorVal.shoutHue })
    .spriteOffset({ x: 0.3, y: -0.3 }, { gridUnits: true })
    .animateProperty('spriteContainer', 'position.y', { from: 0, to: -0.1, duration: 500, gridUnits: true, ease: 'easeOutCubic' })
    .animateProperty('spriteContainer', 'position.x', { from: 0, to: 0.1, duration: 500, gridUnits: true, ease: 'easeOutCubic' })
    .fadeOut(500)
    .duration(500);

for (const target of targets) {
    const targetWidth = target.document.width ?? 1;
    const targetRotation = target.document.rotation ?? 0;

    const style = {
        fill: '#ffffff',
        fontFamily: 'Helvetica',
        fontSize: 48 * targetWidth,
        strokeThickness: 0,
        fontWeight: 'bold',
    };

    const styleShadow = {
        fill: '#000000',
        fontFamily: 'Helvetica',
        fontSize: 48 * targetWidth,
        strokeThickness: 0,
        fontWeight: 'bold',
    };

    const targetSeq = new Sequence();

    // Radiant pulse and impact flash above the target
    targetSeq.effect()
        .file(closest('eskie.pulse.energy.01.yellow'))
        .attachTo(target, { offset: { y: -0.5 }, bindRotation: false, gridUnits: true })
        .scaleToObject(0.9, { considerTokenScale: true })
        .zIndex(2);

    targetSeq.effect()
        .file(closest(`jb2a.impact.010.${color}`))
        .attachTo(target, { offset: { y: -0.5 }, bindRotation: false, gridUnits: true })
        .scaleToObject(1, { considerTokenScale: true })
        .zIndex(2.1);

    // Blurred drop-shadow text centered on the target
    targetSeq.effect()
        .text(`${word}`, styleShadow)
        .attachTo(target, { offset: { y: 0 }, bindRotation: false, gridUnits: true })
        .animateProperty('sprite', 'scale.x', { from: 1, to: 1.1, duration: 1000, delay: 500, ease: 'easeInOutSine', gridUnits: true })
        .animateProperty('sprite', 'scale.y', { from: 1, to: 1.1, duration: 1000, delay: 500, ease: 'easeInOutSine', gridUnits: true })
        .filter('Blur', { blurX: 5, blurY: 5 })
        .spriteScale(0.45)
        .opacity(0.75)
        .rotateIn(-10, 1000, { ease: 'easeOutElastic' })
        .scaleIn(0, 500, { ease: 'easeOutElastic' })
        .fadeOut(250);

    // Glowing healing word descending into the target
    targetSeq.effect()
        .text(`${word}`, style)
        .attachTo(target, { offset: { y: -0.5 }, bindRotation: false, gridUnits: true })
        .animateProperty('spriteContainer', 'position.y', { from: 0, to: 0.5, duration: 1000, delay: 500, ease: 'easeInOutSine', gridUnits: true })
        .animateProperty('sprite', 'scale.x', { from: 1, to: 0.5, duration: 1000, delay: 500, ease: 'easeInOutSine', gridUnits: true })
        .animateProperty('sprite', 'scale.y', { from: 1, to: 0.5, duration: 1000, delay: 500, ease: 'easeInOutSine', gridUnits: true })
        .filter('Glow', { color: colorVal.glowColor, distance: 5 })
        .rotateIn(-10, 1000, { ease: 'easeOutElastic' })
        .scaleIn(0, 500, { ease: 'easeOutElastic' })
        .zIndex(1)
        .fadeOut(250)
        .waitUntilFinished(-250);

    // Healing energy bursts as the word settles
    targetSeq.effect()
        .file(closest('jb2a.healing_generic.200px.yellow02'))
        .attachTo(target)
        .scaleToObject(0.8, { considerTokenScale: true })
        .zIndex(2);

    targetSeq.effect()
        .file(closest(`eskie.buff.one_shot.health.${color}`))
        .attachTo(target)
        .scaleToObject(1, { considerTokenScale: true });

    // Glowing aura silhouette behind target
    targetSeq.effect()
        .copySprite(target)
        .spriteRotation(-targetRotation)
        .opacity(0.5)
        .attachTo(target)
        .scaleToObject(1, { considerTokenScale: true })
        .filter('Glow', { color: colorVal.glowColor, distance: 20 })
        .duration(1000)
        .fadeIn(500)
        .belowTokens()
        .fadeOut(500, { ease: 'easeInSine' });

    seq.addSequence(targetSeq);
}

await seq.play();
