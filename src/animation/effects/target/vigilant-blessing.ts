// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';

const DEFAULT_CONFIG = {
    id: 'vigilantBlessing',
    darkMap: true,
    sound: { ...DEFAULT_SOUND_CONFIG }
};

function _buildSequence(recipient: Token, config: any = {}) {
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, darkMap, sound } = mConfig;

    const label = `${id} - ${recipient.id}`;
    const seq = new Sequence();
    applySound(seq, sound);

    const bg = adapter.getSceneBackground(canvas?.scene);
    if (darkMap && bg?.src) {
        const dims = adapter.getSceneDimensions(canvas?.scene);
        seq.effect()
            .name(label)
            .file(closest(bg.src))
            .atLocation(adapter.getSceneCenter(canvas?.scene))
            .size({ width: dims.width / dims.size, height: dims.height / dims.size }, { gridUnits: true })
            .fadeIn(750)
            .fadeOut(750)
            .duration(4000)
            .filter('ColorMatrix', { brightness: 0 })
            .belowTokens()
            .opacity(0.5)
            .spriteOffset({ x: -bg.offsetX, y: -bg.offsetY });
    }

    const { widthUnits: recipientWidth } = adapter.getTokenDimensions(recipient);

    seq.effect()
        .file(closest('jb2a.healing_generic.03.burst.bluepurple'))
        .attachTo(recipient, { offset: { y: -0.5 * recipientWidth }, gridUnits: true })
        .scaleToObject(1.25, { considerTokenScale: true })
        .fadeIn(500)
        .fadeOut(1000)
        .opacity(1)
        .filter('ColorMatrix', { saturate: -0.5, hue: -50 })
        .rotate(180)
        .zIndex(2);

    seq.effect()
        .delay(1000)
        .file(closest('jb2a.healing_generic.03.burst.bluepurple'))
        .attachTo(recipient)
        .scaleToObject(2.2, { considerTokenScale: true })
        .fadeIn(500)
        .fadeOut(1000)
        .opacity(1)
        .belowTokens()
        .startTime(1000)
        .filter('ColorMatrix', { saturate: -0.5, hue: -50 })
        .zIndex(1);

    seq.effect()
        .delay(1000)
        .file(closest('jb2a.twinkling_stars.points08.white'))
        .attachTo(recipient, { offset: { y: -0.5 * recipientWidth }, gridUnits: true })
        .scaleToObject(0.65, { considerTokenScale: true })
        .scaleIn(0, 500, { ease: 'easeOutCubic' })
        .duration(3500)
        .fadeOut(1000)
        .zIndex(1);

    seq.wait(1100);

    const starOffsets = [
        { x: -0.25, y: 0.25 },
        { x: 0.25, y: 0.25 },
        { x: -0.25, y: -0.25 },
        { x: 0.25, y: -0.25 }
    ];

    starOffsets.forEach((offset, idx) => {
        seq.effect()
            .delay(idx * 150)
            .file(closest('eskie.star.twinkling_star.01.white'))
            .attachTo(recipient, { offset, randomOffset: 0.3, gridUnits: true })
            .scaleToObject(0.55, { considerTokenScale: true })
            .zIndex(1)
            .randomizeMirrorX()
            .randomizeMirrorY();
    });

    seq.effect()
        .file(closest('eskie.buff.one_shot.simple.blue'))
        .attachTo(recipient)
        .scaleToObject(1, { considerTokenScale: true })
        .filter('ColorMatrix', { saturate: -1, brightness: 2 });

    seq.effect()
        .file(closest('eskie.symbol.constellation.symbol_only.01.sun.white'))
        .atLocation(recipient)
        .scaleToObject(2, { considerTokenScale: true })
        .fadeIn(1000)
        .filter('ColorMatrix', { brightness: 0 })
        .opacity(0.5)
        .duration(4500)
        .fadeOut(1000)
        .belowTokens()
        .zIndex(0);

    return seq;
}

async function create(token: Token, target: Token, config: any = {}) {
    if (!token || !target) return;
    return _buildSequence(target, config);
}

async function play(token: Token, target: Token, config: any = {}) {
    const seq = await create(token, target, config);
    if (seq) return seq.play();
}

async function createEffect(token: Token, config: any = {}) {
    if (!token) return;
    return _buildSequence(token, config);
}

async function playEffect(token: Token, config: any = {}) {
    const seq = await createEffect(token, config);
    if (seq) return seq.play();
}

async function stopTarget(token: Token, target: Token, config: any = {}) {
    if (!target) return;
    const recipient = target;
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id } = mConfig;
    Sequencer.EffectManager.endEffects({ name: `${id} - ${recipient.id}`, object: recipient });
}

async function stopEffect(token: Token, config: any = {}) {
    if (!token) return;
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id } = mConfig;
    Sequencer.EffectManager.endEffects({ name: `${id} - ${token.id}`, object: token });
}

async function stop(token: Token, target: Token, config: any = {}) {
    if (!target) return;
    const recipient = target;
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id } = mConfig;
    Sequencer.EffectManager.endEffects({ name: `${id} - ${recipient.id}`, object: recipient });
}

export const vigilantBlessing = {
    create,
    play,
    stop,
    target: {
        create,
        play,
        stop: stopTarget,
        default_config: DEFAULT_CONFIG
    },
    effect: {
        create: createEffect,
        play: playEffect,
        stop: stopEffect,
        default_config: DEFAULT_CONFIG
    },
    default_config: DEFAULT_CONFIG
};

adapter.autorec.register('vigilantBlessing', 'ranged-target', 'eskie.effect.vigilantBlessing.target', DEFAULT_CONFIG, '0.0.1', 'Vigilant Blessing', { systems: ['dnd5e'] });
adapter.autorec.register('vigilantBlessing', 'effect', 'eskie.effect.vigilantBlessing.effect', DEFAULT_CONFIG, '0.0.1', 'Vigilant Blessing', { systems: ['dnd5e'] });
