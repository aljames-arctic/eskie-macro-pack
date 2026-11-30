// Original Author: EskieMoh#2969
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';

export interface MistyStepConfig {
    id?: string;
    size?: number;
    icon?: string;
    label?: string;
    tag?: string;
    drawIcon?: boolean;
    drawOutline?: boolean;
    interval?: number;
    rememberControlled?: boolean;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: MistyStepConfig = {
    id: 'mistyStep',
    size: 1,
    icon: 'icons/magic/movement/trail-streak-impact-blue.webp',
    label: 'Misty Step',
    tag: 'Misty Step',
    drawIcon: true,
    drawOutline: true,
    interval: -1,
    rememberControlled: true,
    sound: { ...DEFAULT_SOUND_CONFIG },
};

async function create(token: Token, config: MistyStepConfig = {}): Promise<Sequence | null> {
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { icon, label, tag, drawIcon, drawOutline, rememberControlled, sound } = mConfig;

    const crosshairConfig = {
        size: token.document.width,
        icon,
        label,
        tag,
        drawIcon,
        drawOutline,
        interval: token.document.width % 2 === 0 ? 1 : -1,
        rememberControlled,
    };

    const position = await Sequencer.Crosshair.show(crosshairConfig);
    if (!position || position.cancelled) return null;

    const sequence = new Sequence();
    applySound(sequence, sound);

    sequence
        .animation()
            .delay(800)
            .on(token)
            .fadeOut(200)

        .effect()
            .file(closest('jb2a.misty_step.01.blue'))
            .atLocation(token)
            .scaleToObject(2, { considerTokenScale: true })
            .waitUntilFinished(-2000)

        .animation()
            .on(token)
            .teleportTo(position, { relativeToCenter: true })
            .snapToGrid()
            .waitUntilFinished(200)

        .effect()
            .file(closest('jb2a.misty_step.02.blue'))
            .atLocation(token)
            .scaleToObject(2, { considerTokenScale: true })

        .animation()
            .delay(1400)
            .on(token)
            .fadeIn(200);

    return sequence;
}

async function play(token: Token, config: MistyStepConfig = {}): Promise<any> {
    const sequence = await create(token, config);
    if (sequence) return sequence.play();
}

async function stop(_token: Token, _config: MistyStepConfig = {}): Promise<void> {
    // Transient teleportation effect — no persistent effects or motions to end
}

export const mistyStep: AnimationEffectModule<MistyStepConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('mistyStep', 'token', 'eskie.effect.mistyStep', DEFAULT_CONFIG, '0.0.1', 'Misty Step');
