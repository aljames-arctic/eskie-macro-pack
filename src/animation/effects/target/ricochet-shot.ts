// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';

export interface RicochetShotConfig {
    id?: string;
    bounces?: number;
    projectile?: string;
    delay?: number;
    startTime?: number;
    positions?: Array<{ x: number; y: number }>;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: RicochetShotConfig = {
    id: 'ricochetShot',
    bounces: 1,
    projectile: 'jb2a.bullet.01.orange',
    delay: -200,
    startTime: 0,
    sound: { ...DEFAULT_SOUND_CONFIG },
};

async function create(token: Token, target: Token, config: RicochetShotConfig = {}): Promise<Sequence | null> {
    if (!token || !target) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { bounces, projectile, delay, startTime, sound } = mConfig;

    const bounceCount = bounces ?? 1;
    const projectileFile = projectile ?? 'jb2a.bullet.01.orange';
    const bounceDelay = delay ?? -200;
    const effectStartTime = startTime ?? 0;

    let positions: Array<{ x: number; y: number }> = [];
    if (Array.isArray(mConfig.positions)) {
        positions = mConfig.positions;
    } else {
        const { widthUnits } = adapter.getTokenDimensions(token);
        for (let i = 0; i < bounceCount; i++) {
            const position = await Sequencer.Crosshair.show({
                t: 'circle',
                distance: widthUnits * 2.5,
                snap: { position: 0 },
                gridHighlight: false,
                borderAlpha: 0,
                label: `Ricochet Point ${i + 1}`,
                icon: token.document.texture?.src ?? '',
            });
            if (!position || position.cancelled) break;
            positions.push({ x: position.x, y: position.y });
        }
    }

    const sequence = new Sequence();
    applySound(sequence, sound);

    // Chain each ricochet segment into a single Sequence from caster through bounce waypoints to final target
    for (let e = 0; e < positions.length + 1; e++) {
        const initialPosition = e === 0 ? token : positions[e - 1];
        const segmentTarget = e === positions.length ? target : positions[e];

        sequence
            .effect()
                .file(closest(projectileFile))
                .atLocation(initialPosition)
                .stretchTo(segmentTarget)
                .startTime(effectStartTime)
                .waitUntilFinished(bounceDelay);
    }

    return sequence;
}

async function play(token: Token, target: Token, config: RicochetShotConfig = {}): Promise<any> {
    const sequence = await create(token, target, config);
    if (sequence) return sequence.play();
}

async function stop(_token: Token, _target?: Token, _config: RicochetShotConfig = {}): Promise<void> {
    // Transient ranged projectile effect
}

export const ricochetShot = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('ricochetShot', 'ranged-target', 'eskie.effect.ricochetShot', DEFAULT_CONFIG, '0.0.1', 'Ricochet Shot');
