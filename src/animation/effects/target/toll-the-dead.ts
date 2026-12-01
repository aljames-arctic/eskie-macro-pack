// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';

export interface TollTheDeadConfig {
    id?: string;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: TollTheDeadConfig = {
    id: 'tollTheDead',
    sound: { ...DEFAULT_SOUND_CONFIG },
};

function hasBlfxAssets(): boolean {
    return Boolean(
        game.modules.get('boss-loot-assets-premium')?.active ||
        game.modules.get('boss-loot-assets-free')?.active
    );
}

async function create(token: Token, target: Token, config: TollTheDeadConfig = {}): Promise<Sequence> {
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { sound } = mConfig;
    const targetRotation = adapter.getTokenRotation(target);

    const sequence = new Sequence();
    applySound(sequence, sound);

    // Necrotic-shifted divine casting sigil extending from caster toward target
    sequence.effect()
        .file(closest('eskie.casting.divine.01.side.one_shot.green'))
        .attachTo(token)
        .scaleToObject(1, { considerTokenScale: true })
        .rotateTowards(target)
        .filter('ColorMatrix', { hue: 75 })
        .waitUntilFinished(-750);

    // Tolling ghostly bell above the target (optional BLFX asset pack guarded cleanly)
    if (hasBlfxAssets()) {
        sequence.effect()
            .file(closest('blfx.misc.audio_animation.bell_alarm.1.loop_fast.color2'))
            .attachTo(target, { bindRotation: false })
            .scaleToObject(1, { considerTokenScale: true })
            .spriteOffset({ x: 0, y: -0.55 }, { gridUnits: true })
            .zIndex(3)
            .fadeIn(500)
            .duration(2000)
            .animateProperty('spriteContainer', 'position.y', { from: -0.25, to: 0, duration: 500, gridUnits: true, ease: 'easeOutCubic' })
            .filter('ColorMatrix', { hue: -100 })
            .fadeOut(500);
    }

    // Sonic shockwave rippling outward from the tolling bell
    sequence.effect()
        .delay(400)
        .file(closest('jb2a.toll_the_dead.blue.shockwave'))
        .attachTo(target, { bindRotation: false })
        .scaleToObject(1, { considerTokenScale: true })
        .spriteOffset({ x: 0, y: -0.55 }, { gridUnits: true })
        .zIndex(2.5)
        .fadeIn(500)
        .filter('ColorMatrix', { hue: -75 })
        .fadeOut(500)
        .opacity(0.8);

    sequence.wait(500);

    // Necrotic damage flash centered on the target
    sequence.effect()
        .file(closest('eskie.damage.necrotic.01.teal'))
        .atLocation(target)
        .scaleToObject(1.5, { considerTokenScale: true })
        .zIndex(2);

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

    return sequence;
}

async function play(token: Token, target: Token, config: TollTheDeadConfig = {}): Promise<any> {
    const sequence = await create(token, target, config);
    if (sequence) return sequence.play();
}

async function stop(_target: Token, _config: TollTheDeadConfig = {}): Promise<void> {
    // Transient necrotic cantrip — no persistent effects to end
}

export const tollTheDead = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('tollTheDead', 'ranged-target', 'eskie.effect.tollTheDead', DEFAULT_CONFIG, '0.0.1', 'Toll the Dead');
