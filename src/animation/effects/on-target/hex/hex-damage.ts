// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../../lib/filemanager.js';
import { settingsOverride } from '../../../../lib/settings.js';
import { adapter } from '../../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../../utils/sound.js';
import { normalizeTargets, TargetInput } from '../../../utils/targets.js';

export interface HexDamageConfig {
    id?: string;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: HexDamageConfig = {
    id: 'hexDamage',
    sound: { ...DEFAULT_SOUND_CONFIG },
};

function _addTargetHexDamage(sequence: Sequence, target: Token): void {
    const targetRotation = adapter.getTokenRotation(target);

    // Expanding dark aura beneath the cursed target
    sequence.effect()
        .file(closest('eskie.aura.token.generic.01.black'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false })
        .scaleToObject(2.1)
        .startTime(2250)
        .spriteOffset({ y: -0.05 }, { gridUnits: true })
        .scaleIn(0, 750, { ease: 'easeOutQuint' })
        .belowTokens();

    // Translucent hit-vibration ghost overlay
    sequence.effect()
        .copySprite(target)
        .spriteRotation(-targetRotation)
        .attachTo(target)
        .scaleToObject(1, { considerTokenScale: true })
        .loopProperty('sprite', 'position.x', { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true })
        .opacity(0.5)
        .duration(1000)
        .fadeOut(250);

    // Necrotic curse burst
    sequence.effect()
        .file(closest('eskie.damage.necrotic.01.black'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false })
        .scaleToObject(1, { considerTokenScale: true })
        .zIndex(1);

    // Purple hex eye sigil flaring over the target
    sequence.effect()
        .file(closest('eskie.symbol.eye.01.purple'))
        .attachTo(target)
        .scaleToObject(0.65)
        .scaleIn(0, 500, { ease: 'easeOutQuint' })
        .zIndex(2);
}

async function create(_token: Token, targets: TargetInput, config: HexDamageConfig = {}): Promise<Sequence | null> {
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);

    const targetList = normalizeTargets(targets);
    if (targetList.length === 0) return null;

    const sequence = new Sequence();
    applySound(sequence, mConfig.sound);

    for (const target of targetList) {
        _addTargetHexDamage(sequence, target);
    }

    return sequence;
}

async function play(token: Token, targets: TargetInput, config: HexDamageConfig = {}): Promise<any> {
    const sequence = await create(token, targets, config);
    if (sequence) return sequence.play();
}

async function stop(_targets?: TargetInput, _config: HexDamageConfig = {}): Promise<void> {
    // Transient hex damage trigger — no persistent effects to end
}

export const hexDamage = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('hexDamage', 'ranged-target', 'eskie.effect.hex.damage', DEFAULT_CONFIG, '0.0.1', 'Hex (Damage)', { systems: ['dnd5e'] });
