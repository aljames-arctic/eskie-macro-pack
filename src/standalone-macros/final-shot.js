// Standalone Macro: Final Shot
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Final Shot' macro requires the 'Sequencer' module to be installed and active!");
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const target = Array.from(game.user.targets)[0];
if (!target) return ui.notifications.warn('Please target a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const tintMap = true;
const gridSize = canvas.grid?.size ?? 100;
const tokenWidth = token.document?.width ?? 1;
const distance = gridSize * 0.75;

const tokenCenter = token.center ?? {
    x: token.x + (token.w ?? (tokenWidth * gridSize)) / 2,
    y: token.y + (token.h ?? ((token.document?.height ?? 1) * gridSize)) / 2,
};
const targetCenter = target.center ?? {
    x: target.x + (target.w ?? ((target.document?.width ?? 1) * gridSize)) / 2,
    y: target.y + (target.h ?? ((target.document?.height ?? 1) * gridSize)) / 2,
};

const dx = tokenCenter.x - targetCenter.x;
const dy = tokenCenter.y - targetCenter.y;
const length = Math.hypot(dx, dy);
const recoilDelta = length > 0
    ? { x: (dx / length) * distance, y: (dy / length) * distance }
    : { x: 0, y: 0 };

const sequence = new Sequence();

// Warm golden cinematic map tint during charge-up and shot
const bgSrc = canvas.scene?.background?.src ?? '';
if (tintMap && bgSrc) {
    sequence
        .effect()
            .file(closest(bgSrc))
            .atLocation({ x: canvas.dimensions.width / 2, y: canvas.dimensions.height / 2 })
            .size({ width: canvas.scene.width / gridSize, height: canvas.scene.height / gridSize }, { gridUnits: true })
            .duration(3000)
            .fadeIn(2250)
            .fadeOut(500)
            .filter('ColorMatrix', { brightness: 1, saturate: 0 })
            .tint('#ac8239')
            .belowTiles()
            .spriteOffset({
                x: -(canvas.scene.background.offsetX ?? 0),
                y: -(canvas.scene.background.offsetY ?? 0),
            });
}

// Gathering energy strands, chamber charge flash, and muzzle brake vents
sequence
    .effect()
        .delay(250)
        .file(closest('jb2a.energy_strands.in.blue.01'))
        .atLocation(token)
        .rotateTowards(target)
        .size(tokenWidth * 2, { gridUnits: true })
        .spriteScale({ x: 0.75 })
        .spriteOffset({ x: -0.25 }, { gridUnits: true })
        .filter('ColorMatrix', { brightness: 0 })

    .effect()
        .file(closest('jb2a.cast_generic.ice.01.blue'))
        .atLocation(token)
        .rotateTowards(target)
        .size(tokenWidth * 1.5, { gridUnits: true })
        .playbackRate(1.5)
        .spriteScale({ x: 0.75 })
        .spriteOffset({ x: -0.1 }, { gridUnits: true })
        .filter('ColorMatrix', { saturate: 2, hue: 200 })
        .zIndex(1)
        .waitUntilFinished(-200)

    .effect()
        .startTime(250)
        .file(closest('eskie.casting.physical.03.side.one_shot.red'))
        .attachTo(token)
        .rotateTowards(target)
        .scaleToObject(1.5, { considerTokenScale: true })
        .spriteOffset({ x: -0.25 }, { gridUnits: true })
        .zIndex(2)

    .effect()
        .file(closest('jb2a.template_line_piercing.generic.01.orange'))
        .atLocation(token)
        .rotateTowards(target)
        .size({ width: tokenWidth, height: tokenWidth / 2 }, { gridUnits: true })
        .spriteOffset({ x: -1, y: 0.5 }, { gridUnits: true })
        .filter('ColorMatrix', { saturate: 0.5, hue: -20 })
        .rotate(90)

    .effect()
        .file(closest('jb2a.template_line_piercing.generic.01.orange'))
        .atLocation(token)
        .rotateTowards(target)
        .size({ width: tokenWidth, height: tokenWidth / 2 }, { gridUnits: true })
        .spriteOffset({ x: -1, y: -0.5 }, { gridUnits: true })
        .filter('ColorMatrix', { saturate: 0.5, hue: -20 })
        .rotate(-90)

    .effect()
        .file(closest('jb2a.template_line_piercing.generic.01.orange'))
        .atLocation(token)
        .rotateTowards(target)
        .size({ width: tokenWidth, height: tokenWidth / 2 }, { gridUnits: true })
        .spriteOffset({ x: -3.25, y: 0 }, { gridUnits: true })
        .spriteScale({ x: 3 })
        .filter('ColorMatrix', { saturate: 0.5, hue: -20 })
        .rotate(-180)

    .wait(750);

// Heavy caster recoil kickback and shudder via .motion()
const recoilMotion = sequence.motion(token);
if (length > 0) {
    recoilMotion.moveBy(recoilDelta, {
        duration: 250,
        returnDuration: 750,
        ease: 'easeOutCubic',
        easeOut: 'easeInSine',
    });
}
recoilMotion.noise({
    strength: { x: 20, y: 24 },
    frequency: 500,
    duration: 2500,
    rotationStrength: 70,
    fadeOutDuration: 1500,
});

// Backblast velocity cone, camera shake, and triple-layered snipe beam
sequence
    .effect()
        .file(closest('eskie.velocity.01.white'))
        .atLocation(token, { ignoreMotion: true })
        .rotateTowards(target)
        .scaleToObject(5, { considerTokenScale: true })
        .spriteOffset({ x: -3 * tokenWidth, y: 0 }, { gridUnits: true })
        .filter('ColorMatrix', { brightness: 0 })
        .opacity(0.25)

    .canvasPan()
        .shake({ duration: 500, strength: 4, rotation: false, fadeOut: 500 })

    .effect()
        .file(closest('jb2a.bullet.Snipe.orange'))
        .atLocation(token, { ignoreMotion: true })
        .stretchTo(target)
        .randomizeMirrorY()
        .scale(2.5)
        .zIndex(1)

    .effect()
        .file(closest('jb2a.bullet.Snipe.orange'))
        .atLocation(token, { ignoreMotion: true })
        .stretchTo(target)
        .randomizeMirrorY()
        .scale(2.5)
        .spriteOffset({ x: 0.2, y: -0.115 }, { gridUnits: true })
        .zIndex(0.9)

    .effect()
        .file(closest('jb2a.bullet.Snipe.orange'))
        .atLocation(token, { ignoreMotion: true })
        .stretchTo(target)
        .randomizeMirrorY()
        .scale(2.5)
        .spriteOffset({ x: 0.2, y: 0.115 }, { gridUnits: true })
        .zIndex(0.9)

    .effect()
        .file(closest('jb2a.ranged.01.projectile.01.dark_purple'))
        .atLocation(token, { ignoreMotion: true })
        .stretchTo(target)
        .scale(1.75)
        .playbackRate(1.5)
        .filter('ColorMatrix', { saturate: 2, hue: 100 })

    // Target hit shudder via .motion()
    .motion(target)
        .delay(250)
        .noise({ strength: 12, frequency: 20, duration: 400 })

    // Critical impact flash on target
    .effect()
        .file(closest('eskie.damage.critical.01.red'))
        .atLocation(target)
        .scaleToObject(4, { considerTokenScale: true })
        .randomRotation();

await sequence.play();
