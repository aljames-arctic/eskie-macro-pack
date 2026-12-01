// Original Author: .eskie (EskieMoh#2969)
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';

export interface GuidingBoltConfig {
    id?: string;
    color?: string;
    glowColor?: string;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: GuidingBoltConfig = {
    id: 'Guiding Bolt',
    color: 'yellow',
    glowColor: '#ffe14d',
    sound: { ...DEFAULT_SOUND_CONFIG },
};

function _addPersistentMark(sequence: Sequence, target: Token, label: string, glowColor: string): void {
    const targetRotation = adapter.getTokenRotation(target);

    // Persistent golden radiant shine on the marked target
    sequence.effect()
        .name(label)
        .file(closest('eskie.environment.lighting.shine.01.gold'))
        .attachTo(target)
        .scaleToObject(1.8, { considerTokenScale: true })
        .fadeIn(500)
        .fadeOut(500)
        .persist();

    // Persistent golden glow silhouette behind the marked target (kept on copySprite for PIXI Glow filter)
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

async function create(token: Token, target: Token, config: GuidingBoltConfig = {}): Promise<Sequence> {
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, color, glowColor, sound } = mConfig;
    const label = `${target.name} ${id}`;
    const targetRotation = adapter.getTokenRotation(target);

    const sequence = new Sequence();
    applySound(sequence, sound);

    // Radiant projectile bolt streaking from caster to target
    sequence.effect()
        .file(closest(`jb2a.guiding_bolt.02.${color}`))
        .atLocation(token, { offset: { x: 0, y: 0 }, gridUnits: true })
        .stretchTo(target)
        .scale(0.75)
        .playbackRate(1)
        .waitUntilFinished(-2000);

    // Radiant impact explosion on the target
    sequence.effect()
        .file(closest(`eskie.damage.radiant.01.${color}`))
        .atLocation(target)
        .scaleToObject(1.75, { considerTokenScale: true })
        .zIndex(2)
        .randomRotation();

    // Translucent impact hit-vibration ghost overlay on target
    sequence.effect()
        .copySprite(target)
        .spriteRotation(-targetRotation)
        .attachTo(target)
        .scaleToObject(1, { considerTokenScale: true })
        .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
        .opacity(0.5)
        .duration(1000)
        .fadeOut(250);

    _addPersistentMark(sequence, target, label, glowColor);

    return sequence;
}

async function play(token: Token, target: Token, config: GuidingBoltConfig = {}): Promise<any> {
    const sequence = await create(token, target, config);
    if (sequence) return sequence.play();
}

async function createEffect(target: Token, config: GuidingBoltConfig = {}): Promise<Sequence> {
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, glowColor, sound } = mConfig;
    const label = `${target.name} ${id}`;

    const sequence = new Sequence();
    applySound(sequence, sound);
    _addPersistentMark(sequence, target, label, glowColor);

    return sequence;
}

async function playEffect(target: Token, config: GuidingBoltConfig = {}): Promise<any> {
    const sequence = await createEffect(target, config);
    if (sequence) return sequence.play();
}

async function stop(target: Token, config: GuidingBoltConfig = {}): Promise<void> {
    const { id } = adapter.mergeObject(DEFAULT_CONFIG, config);
    await Sequencer.EffectManager.endEffects({ name: `${target.name} ${id}`, object: target });
}

export const guidingBolt = {
    create,
    play,
    stop,
    effect: {
        create: createEffect,
        play: playEffect,
        stop,
        default_config: DEFAULT_CONFIG,
    },
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('guidingBolt', 'ranged-target', 'eskie.effect.guidingBolt', DEFAULT_CONFIG, '0.0.1', 'Guiding Bolt');
adapter.autorec.register('guidingBolt', 'effect', 'eskie.effect.guidingBolt.effect', DEFAULT_CONFIG, '0.0.1', 'Guiding Bolt');