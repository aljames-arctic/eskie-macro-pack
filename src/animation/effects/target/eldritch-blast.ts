// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';
import { normalizeTargets, TargetInput } from '../../utils/targets.js';

export interface EldritchBlastConfig {
    id?: string;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: EldritchBlastConfig = {
    id: 'eldritchBlast',
    sound: { ...DEFAULT_SOUND_CONFIG },
};

function _addTargetImpact(sequence: Sequence, target: Token): void {
    const targetRotation = adapter.getTokenRotation(target);

    // Translucent force-impact ghost vibration overlay
    sequence.effect()
        .copySprite(target)
        .spriteRotation(-targetRotation)
        .attachTo(target)
        .scaleToObject(1, { considerTokenScale: true })
        .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
        .opacity(0.5)
        .duration(1000)
        .fadeOut(250);

    // Darkened force impact flash
    sequence.effect()
        .file(closest('eskie.damage.force.01.lightpurple'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false })
        .scaleToObject(1, { considerTokenScale: true })
        .zIndex(0)
        .filter('ColorMatrix', { brightness: 0 });

    // Shadowy eldritch tentacle burst beneath the target
    sequence.effect()
        .file(closest('eskie.objects.biological.tentacle.circle.01.shadow.black'))
        .attachTo(target)
        .scaleToObject(2.5)
        .belowTokens()
        .startTime(300)
        .opacity(0.75)
        .randomRotation()
        .zIndex(2)
        .duration(800)
        .fadeOut(500, { ease: 'easeOutSine' });
}

async function create(token: Token, targets: TargetInput, config: EldritchBlastConfig = {}): Promise<Sequence | null> {
    if (!token) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);

    const targetList = normalizeTargets(targets);
    if (targetList.length === 0) return null;

    const sequence = new Sequence();
    applySound(sequence, mConfig.sound);

    // Pass 1: Play side arcane cast sigils concurrently toward all targets
    for (let i = 0; i < targetList.length; i++) {
        const castEffect = sequence.effect()
            .file(closest('eskie.casting.arcane.01.side.one_shot.purple'))
            .attachTo(token)
            .rotateTowards(targetList[i])
            .scaleToObject(1)
            .spriteOffset({ x: 0 }, { gridUnits: true })
            .zIndex(1)
            .playbackRate(1.5);

        if (i === targetList.length - 1) {
            castEffect.waitUntilFinished(-500);
        }
    }

    // Pass 2: Fire Eldritch Blast beam(s) concurrently toward all targets
    for (let i = 0; i < targetList.length; i++) {
        const beamEffect = sequence.effect()
            .file(closest('jb2a.eldritch_blast.purple'))
            .atLocation(token)
            .scale(0.5)
            .stretchTo(targetList[i], { randomOffset: 0.25 })
            .startTime(1000)
            .playbackRate(2)
            .template({ gridSize: 200, startPoint: 50, endPoint: 200 })
            .zIndex(1);

        if (i === targetList.length - 1) {
            beamEffect.waitUntilFinished(-1500);
        }
    }

    // Pass 3: Apply force impact, shudder, and eldritch tendrils concurrently on all targets
    for (const target of targetList) {
        _addTargetImpact(sequence, target);
    }

    return sequence;
}

async function play(token: Token, targets: TargetInput, config: EldritchBlastConfig = {}): Promise<any> {
    const sequence = await create(token, targets, config);
    if (sequence) return sequence.play();
}

async function stop(_targets?: TargetInput, _config: EldritchBlastConfig = {}): Promise<void> {
    // Transient ranged cantrip — no persistent effects to end
}

export const eldritchBlast = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('eldritchBlast', 'ranged-target', 'eskie.effect.eldritchBlast', DEFAULT_CONFIG, '0.0.1', 'Eldritch Blast', { systems: ['dnd5e'] });
