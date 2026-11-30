// Original Author: ...
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { template as templatelib } from '../../../lib/templates.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { resolveMotionTarget, endEffectsAndMotions } from '../../utils/motion.js';

export interface TemplateEffectConfig {
    id?: string;
    radius?: number;
    template?: MeasuredTemplateDocument;
    targets?: Token[];
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: TemplateEffectConfig = {
    id: 'templateEffectName',
    radius: 15,
    targets: [],
    sound: { ...DEFAULT_SOUND_CONFIG },
};

async function create(token: Token, config: TemplateEffectConfig = {}): Promise<Sequence | null> {
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { radius, template, sound } = mConfig;

    // 1. Template / Crosshair Position Extraction (delegated to Bakana's Better Crosshairs)
    const cfg = {
        radius,
        label: 'Template Effect Name',
        icon: token.document.texture?.src ?? '',
    };
    const [primary, _secondary, center] = await templatelib.getPosition(template, cfg);
    if (!primary && !center) return null;
    const position = center ?? primary;

    const sequence = new Sequence();
    applySound(sequence, sound);

    // 2. Base Cast / Template Animation
    sequence
        .effect()
            .file(closest('...'))
            .atLocation(token)
            .rotateTowards(position);

    // 3. Concurrent Multi-Target Animation
    // Extract targets from config (provided by wrappers/AA) or fall back to game.user.targets
    const targets: Token[] = mConfig.targets?.length ? mConfig.targets : Array.from(game.user.targets);

    for (const target of targets) {
        // IMPORTANT: Create a NEW isolated Sequence for each target so `.wait()` delays
        // run concurrently, rather than stacking cumulatively across all targets!
        const targetSeq = new Sequence().wait(1000);

        // Use sequence.motion(motionTarget) for direct token hit shudder / movement / rotation
        const motionTarget = resolveMotionTarget(target);
        if (motionTarget) {
            targetSeq
                .motion(motionTarget)
                .noise({ strength: 12, frequency: 20, duration: 400 });
        }

        targetSeq
            .effect()
                .file(closest('...'))
                .atLocation(target)
                .scaleToObject(1.5, { considerTokenScale: true });

        sequence.addSequence(targetSeq);
    }

    return sequence;
}

async function play(token: Token, config: TemplateEffectConfig = {}): Promise<any> {
    const sequence = await create(token, config);
    if (sequence) return sequence.play();
}

async function stop(_token: Token, config: TemplateEffectConfig = {}): Promise<void> {
    // If the template effect persists effects/motions on targets, clean up both here
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const targets: Token[] = mConfig.targets?.length ? mConfig.targets : Array.from(game.user.targets);
    for (const target of targets) {
        await endEffectsAndMotions(target, `${target.name} TemplateEffectName`);
    }
}

// 4. Root Method Requirement
// Template effects MUST export .create, .play, .stop, and .default_config at the root level!
export const templateName: AnimationEffectModule<TemplateEffectConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

// Register with 'template' trigger
adapter.autorec.register('templateEffectName', 'template', 'eskie.effect.templateName', DEFAULT_CONFIG, '0.0.1', 'Template Name');
