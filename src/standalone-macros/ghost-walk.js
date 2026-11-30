// Standalone Macro: Ghost Walk (Toggle)
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Ghost Walk' macro requires the 'Sequencer' module to be installed and active!");
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const changeLight = true;
const color = '#58feb0';
const padding = 1;
const hue = -50;
const ghostEffectName = `${token.name} Ghost Walk`;
const maskEffectName = `ghostWalkMask - ${token.id}`;
const tokenRotation = token.document?.rotation ?? 0;

// Top-level Run-1 Start / Run-2 Stop Toggle Check
const isPlaying = (Sequencer.EffectManager.getEffects({ name: ghostEffectName, object: token }) ?? []).length > 0;

if (isPlaying) {
    await new Sequence()
        .animation()
            .on(token)
            .fadeIn(1000)
        .play();

    if (changeLight) {
        await token.document.update({ light: { dim: 0, bright: 0 } });
    }

    await Sequencer.EffectManager.endEffects({ name: ghostEffectName, object: token });
    await Sequencer.EffectManager.endEffects({ name: maskEffectName });
    return;
}

const hasMaskDeps = Boolean(
    game.modules.get('monks-active-tiles')?.active
    && (game.modules.get('token-attacher')?.active || game.modules.get('multi-token-edit')?.active)
);
const smokeMaskApi = game.modules.get('eskie-macros')?.api?.animation?.mask?.smoke;

const sequence = new Sequence();

// Initial outflow energy pulse during activation
sequence
    .effect()
        .delay(350)
        .name(ghostEffectName)
        .file(closest('jb2a.extras.tmfx.outflow.circle.01'))
        .attachTo(token, { bindAlpha: false })
        .scaleToObject(1.45, { considerTokenScale: true })
        .randomRotation()
        .belowTokens()
        .opacity(0.45)
        .zIndex(1)
        .tint(color)
        .fadeIn(1500, { ease: 'easeInSine' })
        .fadeOut(1500)
        .duration(5000)

    .wait(500)

    // Hide solid token as ghostly form emerges
    .animation()
        .delay(250)
        .on(token)
        .opacity(0)

    // Persistent translucent ghostly token sprite (kept on copySprite for ColorMatrix + Blur filters)
    .effect()
        .delay(250)
        .name(ghostEffectName)
        .copySprite(token)
        .spriteRotation(-tokenRotation)
        .attachTo(token, { bindAlpha: false })
        .scaleToObject(1, { considerTokenScale: true })
        .opacity(0.65)
        .tint(color)
        .loopProperty('sprite', 'position.x', { from: 0, to: 0.025, duration: 5000, gridUnits: true, pingPong: true, ease: 'easeOutSine', delay: 3000 })
        .loopProperty('sprite', 'position.x', { from: 0, to: -0.025, duration: 5000, gridUnits: true, pingPong: true, ease: 'easeInSine', delay: 3000 })
        .loopProperty('sprite', 'position.y', { from: 0, to: -0.03, duration: 2500, gridUnits: true, pingPong: true, delay: 3000 })
        .filter('ColorMatrix', { saturate: -0.2, brightness: 1.2 })
        .filter('Blur', { blurX: 0, blurY: 0.8 })
        .fadeIn(1500, { ease: 'easeInSine' })
        .fadeOut(1000)
        .persist()

    .wait(250);

if (changeLight) {
    sequence.thenDo(async () => {
        const light = {
            dim: 0,
            bright: 1,
            alpha: 0.25,
            luminosity: 0.55,
            color,
            animation: { type: 'torch', speed: 4, intensity: 5 },
            attenuation: 0.85,
            contrast: 0,
            shadows: 0,
        };
        await token.document.update({ light });
    });
}

// Smoke-mask dissolve transition (uses eskie.mask.smoke when installed with mask deps, else direct overlay)
if (hasMaskDeps && smokeMaskApi?.create) {
    const maskSeq = await smokeMaskApi.create(token, {
        id: 'ghostWalkMask',
        deleteObject: false,
        color: 'blue',
        hue,
    });
    if (maskSeq) sequence.addSequence(maskSeq);
} else {
    sequence
        .effect()
            .file(closest('eskie.smoke.token_mask.01.blue'))
            .attachTo(token, { bindAlpha: false, bindVisibility: false, bindRotation: false })
            .scaleToObject(padding, { considerTokenScale: true })
            .zIndex(2)
            .filter('ColorMatrix', { hue })
            .waitUntilFinished();
}

// Persistent spectral outflow aura beneath the ghost form
sequence
    .effect()
        .name(ghostEffectName)
        .file(closest('jb2a.extras.tmfx.outflow.circle.01'))
        .attachTo(token, { bindAlpha: false })
        .scaleToObject(1.45, { considerTokenScale: true })
        .randomRotation()
        .belowTokens()
        .opacity(0.45)
        .tint(color)
        .fadeIn(1500, { ease: 'easeInSine' })
        .fadeOut(2000)
        .persist()
        .zIndex(1);

await sequence.play();
