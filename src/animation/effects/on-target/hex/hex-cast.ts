// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../../lib/filemanager.js';
import { settingsOverride } from '../../../../lib/settings.js';
import { adapter } from '../../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../../utils/sound.js';

export interface HexCastConfig {
    id?: string;
    duration?: number;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: HexCastConfig = {
    id: 'hex',
    duration: 3500,
    sound: { ...DEFAULT_SOUND_CONFIG },
};

async function create(target: Token, config: HexCastConfig = {}): Promise<Sequence | null> {
    if (!target) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, duration, sound } = mConfig;

    const seq = new Sequence();
    applySound(seq, sound);

    // Dark curling miasma enveloping the cursed target
    seq.effect()
        .name(id)
        .file(closest('eskie.aura.token.generic.01.black'))
        .attachTo(target, { bindAlpha: false, bindVisibility: false })
        .scaleToObject(1)
        .startTime(2250)
        .spriteOffset({ y: -0.05 }, { gridUnits: true })
        .scaleIn(0, 750, { ease: 'easeOutQuint' });

    // Purple warlock curse eye glyph
    seq.effect()
        .name(id)
        .file(closest('eskie.symbol.eye.01.purple'))
        .attachTo(target)
        .scaleToObject(0.65)
        .scaleIn(0, 500, { ease: 'easeOutQuint' })
        .zIndex(1);

    // Dark purple ward rune beneath the target (persists when duration < 0)
    const wardRune = seq.effect()
        .name(id)
        .file(closest('jb2a.ward.rune.dark_purple.01'))
        .attachTo(target)
        .scaleToObject(1.65)
        .fadeOut(3000)
        .opacity(1)
        .belowTokens()
        .scaleIn(0, 250, { ease: 'easeOutCubic' });

    if (duration >= 0) {
        wardRune.duration(duration);
    } else {
        wardRune.persist();
    }

    // Shadow outflow ring expanding beneath the target
    seq.effect()
        .name(id)
        .file(closest('jb2a.extras.tmfx.outflow.circle.04'))
        .attachTo(target)
        .belowTokens()
        .filter('ColorMatrix', { brightness: -1 })
        .opacity(2)
        .scaleToObject(1.35)
        .scaleIn(0, 500, { ease: 'easeOutCubic' })
        .fadeOut(500);

    return seq;
}

async function play(target: Token, config: HexCastConfig = {}): Promise<any> {
    const seq = await create(target, config);
    if (seq) return seq.play();
}

async function stop(target: Token, config: HexCastConfig = {}): Promise<void> {
    if (!target) return;
    const { id } = adapter.mergeObject(DEFAULT_CONFIG, config);
    await Sequencer.EffectManager.endEffects({ name: id, object: target });
}

export const hexCast: AnimationEffectModule<HexCastConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('hexed', 'effect', 'eskie.effect.hex.cast', DEFAULT_CONFIG, '0.0.2', 'Hexed', { systems: ['dnd5e'] });
