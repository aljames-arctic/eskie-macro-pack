// Original Author: .eskie (EskieMoh#2969)
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';

export interface BlessConfig {
    id?: string;
    color?: string;
    darkMap?: boolean;
    persist?: boolean;
    sound?: {
        cast?: SoundConfig;
        target?: SoundConfig;
    };
    [key: string]: unknown;
}

const DEFAULT_CONFIG: BlessConfig = {
    id: 'bless',
    color: 'yellow',
    darkMap: true,
    persist: true,
    sound: {
        cast: { ...DEFAULT_SOUND_CONFIG },
        target: { ...DEFAULT_SOUND_CONFIG },
    },
};

function createCaster(token: Token, config: BlessConfig = {}): Sequence {
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { color, darkMap, sound } = mConfig;

    const sequence = new Sequence();
    applySound(sequence, sound.cast);

    // Darken the scene background while divine light descends on the caster
    const bg = adapter.getSceneBackground(canvas.scene);
    if (darkMap && bg?.src) {
        const dims = adapter.getSceneDimensions(canvas.scene);
        sequence.effect()
            .file(closest(bg.src))
            .atLocation(adapter.getSceneCenter(canvas.scene))
            .size({ width: dims.width / dims.size, height: dims.height / dims.size }, { gridUnits: true })
            .fadeIn(1000)
            .fadeOut(2500)
            .filter('ColorMatrix', { brightness: 0 })
            .belowTiles()
            .opacity(0.5)
            .spriteOffset({ x: -bg.offsetX, y: -bg.offsetY });
    }

    // Divine casting sigil centered on the caster
    sequence.effect()
        .file(closest(`eskie.casting.divine.01.center.one_shot.${color}`))
        .attachTo(token)
        .scaleToObject(1.25, { considerTokenScale: true });

    // Overhead divine god ray column illuminating the caster
    sequence.effect()
        .file(closest(`eskie.environment.lighting.god_ray.02.${color}`))
        .atLocation(token)
        .size(18, { gridUnits: true })
        .fadeIn(1000, { ease: 'easeInCubic' })
        .fadeOut(1500, { ease: 'easeInSine' })
        .opacity(0.8)
        .spriteOffset({ y: -3 }, { gridUnits: true })
        .aboveLighting()
        .duration(2500);

    return sequence;
}

async function playCaster(token: Token, config: BlessConfig = {}): Promise<any> {
    const sequence = createCaster(token, config);
    if (sequence) return sequence.play();
}

function createTarget(target: Token, config: BlessConfig = {}): Sequence {
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, color, persist, sound } = mConfig;
    const label = `${id} - ${target.name}`;

    const sequence = new Sequence();
    applySound(sequence, sound.target);

    // Radiant bless ring intro underneath each blessed target
    const intro = sequence.effect()
        .file(closest(`jb2a.bless.200px.intro.${color}`))
        .attachTo(target)
        .scaleToObject(1.65, { considerTokenScale: true })
        .startTime(500)
        .belowTokens();

    // Persistent active-effect aura loop when enabled
    if (persist) {
        intro.waitUntilFinished(-500);
        sequence.effect()
            .name(label)
            .file(closest(`jb2a.bless.200px.loop.${color}`))
            .attachTo(target)
            .scaleToObject(1.65, { considerTokenScale: true })
            .belowTokens()
            .fadeIn(500)
            .fadeOut(500)
            .persist();
    }

    return sequence;
}

async function playTarget(target: Token, config: BlessConfig = {}): Promise<any> {
    const sequence = createTarget(target, config);
    if (sequence) return sequence.play();
}

async function stopTarget(target: Token, config: BlessConfig = {}): Promise<void> {
    const { id } = adapter.mergeObject(DEFAULT_CONFIG, config);
    await Sequencer.EffectManager.endEffects({ name: `${id} - ${target.name}`, object: target });
}

function create(token: Token, targets: Token[], config: BlessConfig = {}): Sequence {
    const sequence = createCaster(token, config);
    for (const target of targets) {
        sequence.addSequence(createTarget(target, config));
    }
    return sequence;
}

async function play(token: Token, targets: Token[], config: BlessConfig = {}): Promise<any> {
    const sequence = create(token, targets, config);
    if (sequence) return sequence.play();
}

async function stop(targets: Token[], config: BlessConfig = {}): Promise<void> {
    for (const target of targets) {
        await stopTarget(target, config);
    }
}

export const bless = {
    create,
    play,
    stop,
    cast: {
        create: createCaster,
        play: playCaster,
        default_config: DEFAULT_CONFIG,
    },
    effect: {
        create: createTarget,
        play: playTarget,
        stop: stopTarget,
        default_config: DEFAULT_CONFIG,
    },
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('bless', 'token', 'eskie.effect.bless.cast', DEFAULT_CONFIG, '0.0.2', 'Bless');
adapter.autorec.register('bless', 'effect', 'eskie.effect.bless.effect', DEFAULT_CONFIG, '0.0.2', 'Bless');