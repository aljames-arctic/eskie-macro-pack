// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { normalizeTargets, TargetInput } from '../../utils/targets.js';

export interface HellishRebukeConfig {
    id?: string;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: HellishRebukeConfig = {
    id: 'hellishRebuke',
    sound: { ...DEFAULT_SOUND_CONFIG },
};

function _addTargetFlameAura(sequence: Sequence, target: Token): void {
    // Ground infernal fire aura beneath the target
    sequence.effect()
        .file(closest('eskie.aura.token.generic.01.redorange'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false, bindRotation: false })
        .scaleToObject(2.1)
        .belowTokens()
        .playbackRate(1.5)
        .filter('ColorMatrix', { saturate: 0.5 });

    // Rising crimson flame ribbon wrapping the target
    sequence.effect()
        .file(closest('eskie.aura.token.ribbon.02.red'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false, bindRotation: false })
        .scaleToObject(1.5)
        .filter('ColorMatrix', { hue: 10 })
        .zIndex(2);
}

function _addTargetBurnImpact(sequence: Sequence, target: Token): void {
    const targetRotation = adapter.getTokenRotation(target);

    // Translucent scorched hit-vibration ghost overlay
    sequence.effect()
        .copySprite(target)
        .spriteRotation(-targetRotation)
        .attachTo(target, { bindRotation: false })
        .scaleToObject(1, { considerTokenScale: true })
        .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
        .opacity(0.5)
        .duration(1750)
        .fadeOut(250);

    // Fire damage burst over the target
    sequence.effect()
        .file(closest('eskie.damage.fire.01.orange'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false })
        .scaleToObject(1, { considerTokenScale: true })
        .zIndex(1);
}

async function create(token: Token, targets: TargetInput, config: HellishRebukeConfig = {}): Promise<Sequence | null> {
    if (!token) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);

    const targetList = normalizeTargets(targets);
    if (targetList.length === 0) return null;

    const sequence = new Sequence();
    applySound(sequence, mConfig.sound);

    // Pass 1: Pointed crimson arcane gesture toward each target
    for (let i = 0; i < targetList.length; i++) {
        const arcaneCast = sequence.effect()
            .file(closest('eskie.casting.arcane.01.side.one_shot.red'))
            .attachTo(token)
            .rotateTowards(targetList[i])
            .scaleToObject(0.5)
            .spriteOffset({ x: -0.25 }, { gridUnits: true })
            .animateProperty('spriteContainer', 'position.x', { from: 0, to: 0.5, duration: 500, gridUnits: true, ease: 'easeOutQuad' })
            .zIndex(1)
            .playbackRate(1.5);

        if (i === targetList.length - 1) {
            arcaneCast.waitUntilFinished(-1000);
        }
    }

    // Pass 2: Fiery retaliatory pulse from the caster
    for (let i = 0; i < targetList.length; i++) {
        const physicalPulse = sequence.effect()
            .file(closest('eskie.casting.physical.02.center.one_shot.red'))
            .attachTo(token)
            .rotateTowards(targetList[i])
            .scaleToObject(1)
            .spriteOffset({ x: 0 }, { gridUnits: true })
            .filter('ColorMatrix', { hue: 25, saturate: 0.5 })
            .zIndex(2);

        if (i === targetList.length - 1) {
            physicalPulse.waitUntilFinished(-750);
        }
    }

    // Pass 3: Engulf all targets concurrently in infernal fire ribbons
    for (const target of targetList) {
        _addTargetFlameAura(sequence, target);
    }

    sequence.wait(100);

    // Pass 4: Trigger burn shudder and fire damage concurrently on all targets
    for (const target of targetList) {
        _addTargetBurnImpact(sequence, target);
    }

    return sequence;
}

async function play(token: Token, targets: TargetInput, config: HellishRebukeConfig = {}): Promise<any> {
    const sequence = await create(token, targets, config);
    if (sequence) return sequence.play();
}

async function stop(_targets?: TargetInput, _config: HellishRebukeConfig = {}): Promise<void> {
    // Transient reaction spell — no persistent effects to end
}

export const hellishRebuke = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('hellishRebuke', 'ranged-target', 'eskie.effect.hellishRebuke', DEFAULT_CONFIG, '0.0.1', 'Hellish Rebuke', { systems: ['dnd5e'] });
