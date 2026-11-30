// Original Author: derkreigs
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { resolveMotionTarget, endEffectsAndMotions } from '../../utils/motion.js';

export interface ActiveEffectConfig {
    id?: string;
    color?: string;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: ActiveEffectConfig = {
    id: 'activeEffectName',
    color: 'yellow',
    sound: { ...DEFAULT_SOUND_CONFIG },
};

async function create(target: Token, config: ActiveEffectConfig = {}): Promise<Sequence> {
    config = settingsOverride(config);
    const { id, color, sound } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const label = `${target.name} ${id}`;

    const sequence = new Sequence();
    applySound(sequence, sound);

    const motionTarget = resolveMotionTarget(target);
    if (motionTarget) {
        // Persistent hover / oscillation / sway uses .motion() + .persist()
        sequence
            .motion(motionTarget)
            .name(label)
            .oscillate({ period: 2000, waveform: 'sine', y: { amplitude: 12, phase: 1.5 * Math.PI } })
            .persist();
    }

    sequence
        .effect()
            .name(label)
            .file(closest(`jb2a.bless.200px.loop.${color}`))
            .attachTo(target)
            .scaleToObject(1.5, { considerTokenScale: true })
            .persist();

    return sequence;
}

async function play(target: Token, config: ActiveEffectConfig = {}): Promise<any> {
    const sequence = await create(target, config);
    if (sequence) return sequence.play();
}

async function stop(target: Token, config: ActiveEffectConfig = {}): Promise<void> {
    const { id } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const label = `${target.name} ${id}`;
    // Always terminate BOTH persistent effects and persistent motions in stop()
    await endEffectsAndMotions(target, label);
}

export const activeEffectExample: AnimationEffectModule<ActiveEffectConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('activeEffectName', 'effect', 'eskie.effect.activeEffectExample', DEFAULT_CONFIG, '0.0.1', 'Active Effect Name');
