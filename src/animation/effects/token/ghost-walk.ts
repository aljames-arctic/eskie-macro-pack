// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { smokeMask } from '../../mask/smoke-mask.js';

export interface GhostWalkConfig {
    id?: string;
    changeLight?: boolean;
    color?: string;
    padding?: number;
    hue?: number;
    useMask?: boolean;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: GhostWalkConfig = {
    id: 'ghostWalk',
    changeLight: true,
    color: '#58feb0',
    padding: 1,
    hue: -50,
    useMask: true,
    sound: { ...DEFAULT_SOUND_CONFIG },
};

function hasTokenMaskDependencies(): boolean {
    const hasMatt = Boolean(game.modules.get('monks-active-tiles')?.active);
    const hasAttacher = Boolean(
        game.modules.get('token-attacher')?.active || game.modules.get('multi-token-edit')?.active
    );
    return hasMatt && hasAttacher;
}

async function create(token: Token, config: GhostWalkConfig = {}): Promise<Sequence | null> {
    if (!token) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, changeLight, color, padding, hue, useMask, sound } = mConfig;

    const label = `${id} - ${token.id}`;
    const tokenRotation = adapter.getTokenRotation(token);
    const tintColor = color ?? '#58feb0';
    const effectPadding = padding ?? 1;
    const smokeHue = hue ?? -50;

    const seq = new Sequence();
    applySound(seq, sound);

    // Initial outflow energy pulse during activation
    seq.effect()
        .delay(350)
        .name(label)
        .file(closest('jb2a.extras.tmfx.outflow.circle.01'))
        .attachTo(token, { bindAlpha: false })
        .scaleToObject(1.45, { considerTokenScale: true })
        .randomRotation()
        .belowTokens()
        .opacity(0.45)
        .zIndex(1)
        .tint(tintColor)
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
        .name(label)
        .copySprite(token)
        .spriteRotation(-tokenRotation)
        .attachTo(token, { bindAlpha: false })
        .scaleToObject(1, { considerTokenScale: true })
        .opacity(0.65)
        .tint(tintColor)
        .loopProperty('sprite', 'position.x', { from: 0, to: 0.025, duration: 5000, gridUnits: true, pingPong: true, ease: 'easeOutSine', delay: 3000 })
        .loopProperty('sprite', 'position.x', { from: 0, to: -0.025, duration: 5000, gridUnits: true, pingPong: true, ease: 'easeInSine', delay: 3000 })
        .loopProperty('sprite', 'position.y', { from: 0, to: -0.03, duration: 2500, gridUnits: true, pingPong: true, delay: 3000 })
        .filter('ColorMatrix', { saturate: -0.2, brightness: 1.2 })
        .filter('Blur', { blurX: 0, blurY: 0.8 })
        .fadeIn(1500, { ease: 'easeInSine' })
        .fadeOut(1000)
        .persist()

        .wait(250);

    // Apply eerie ghostly token glow
    if (changeLight) {
        seq.thenDo(async () => {
            const light = {
                dim: 0,
                bright: 1,
                alpha: 0.25,
                luminosity: 0.55,
                color: tintColor,
                animation: {
                    type: 'torch',
                    speed: 4,
                    intensity: 5,
                },
                attenuation: 0.85,
                contrast: 0,
                shadows: 0,
            };
            await token.document.update({ light });
        });
    }

    // Smoke-mask dissolve transition (uses 3-tile video mask via smokeMask when dependencies are active)
    if (useMask && hasTokenMaskDependencies()) {
        const maskSeq = await smokeMask.create(token, {
            id: `${id}Mask`,
            deleteObject: false,
            color: 'blue',
            hue: smokeHue,
        });
        if (maskSeq) seq.addSequence(maskSeq);
    } else {
        seq.effect()
            .file(closest('eskie.smoke.token_mask.01.blue'))
            .attachTo(token, { bindAlpha: false, bindVisibility: false, bindRotation: false })
            .scaleToObject(effectPadding, { considerTokenScale: true })
            .zIndex(2)
            .filter('ColorMatrix', { hue: smokeHue })
            .waitUntilFinished();
    }

    // Persistent spectral outflow aura beneath the ghost form
    seq.effect()
        .name(label)
        .file(closest('jb2a.extras.tmfx.outflow.circle.01'))
        .attachTo(token, { bindAlpha: false })
        .scaleToObject(1.45, { considerTokenScale: true })
        .randomRotation()
        .belowTokens()
        .opacity(0.45)
        .tint(tintColor)
        .fadeIn(1500, { ease: 'easeInSine' })
        .fadeOut(2000)
        .persist()
        .zIndex(1);

    return seq;
}

async function play(token: Token, config: GhostWalkConfig = {}): Promise<any> {
    const seq = await create(token, config);
    if (seq) return seq.play();
}

async function stop(token: Token, config: GhostWalkConfig = {}): Promise<void> {
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, changeLight } = mConfig;
    const label = `${id} - ${token.id}`;

    await new Sequence()
        .animation()
            .on(token)
            .fadeIn(1000)
        .play();

    if (changeLight) {
        await token.document.update({ light: { dim: 0, bright: 0 } });
    }

    await Sequencer.EffectManager.endEffects({ name: label, object: token });
    await Sequencer.EffectManager.endEffects({ name: `${id}Mask - ${token.id}` });
}

export const ghostWalk: AnimationEffectModule<GhostWalkConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('ghostWalk', 'token', 'eskie.effect.ghostWalk', DEFAULT_CONFIG, '0.0.2', 'Ghost Walk', { systems: ['dnd5e'] });
adapter.autorec.register('ghostWalk', 'effect', 'eskie.effect.ghostWalk', DEFAULT_CONFIG, '0.0.2', 'Ghost Walk', { systems: ['dnd5e'] });

