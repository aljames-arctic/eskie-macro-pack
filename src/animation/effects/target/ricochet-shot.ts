// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { positions as posUtil } from '../../utils/positions.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';

export interface RicochetShotConfig {
    id?: string;
    maxBounces?: number | null;
    projectile?: string;
    delay?: number;
    startTime?: number;
    positions?: Array<{ x: number; y: number }>;
    showMarkers?: boolean;
    markerScale?: number;
    markerTextStyle?: Record<string, unknown>;
    markerNamePrefix?: string;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: RicochetShotConfig = {
    id: 'ricochetShot',
    maxBounces: null,
    projectile: 'jb2a.bullet.01.orange',
    delay: -200,
    startTime: 0,
    showMarkers: true,
    markerScale: 0.125,
    markerTextStyle: {
        fontSize: 20,
        strokeThickness: 1,
        fill: 'white',
        stroke: '#bddbe8',
    },
    markerNamePrefix: 'RicochetShotMarker',
    sound: { ...DEFAULT_SOUND_CONFIG },
};

async function create(token: Token, target: Token, config: RicochetShotConfig = {}): Promise<Sequence | null> {
    if (!token || !target) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { sound } = mConfig;

    const maxBounces = mConfig.maxBounces ?? null;
    const projectileFile = mConfig.projectile ?? 'jb2a.bullet.01.orange';
    const bounceDelay = mConfig.delay ?? -200;
    const effectStartTime = mConfig.startTime ?? 0;
    const showMarkers = mConfig.showMarkers ?? true;
    const markerScale = mConfig.markerScale ?? 0.125;
    const markerTextStyle = mConfig.markerTextStyle ?? DEFAULT_CONFIG.markerTextStyle;
    const markerNamePrefix = mConfig.markerNamePrefix ?? 'RicochetShotMarker';

    let bouncePositions: Array<{ x: number; y: number }> = [];
    const usedMarkerSelection = !Array.isArray(mConfig.positions);
    if (Array.isArray(mConfig.positions)) {
        bouncePositions = mConfig.positions;
    } else {
        const { widthUnits } = adapter.getTokenDimensions(token);
        const selected = await posUtil.selectMultiple({
            maxPositions: maxBounces,
            allowEmpty: true,
            showMarkers,
            markerScale,
            textStyle: markerTextStyle,
            localOnly: true,
            markerNamePrefix,
            crosshair: {
                t: 'circle',
                distance: widthUnits * 2.5,
                snap: { position: 0 },
                gridHighlight: false,
                borderAlpha: 0,
                icon: token.document.texture?.src ?? '',
            },
            getCrosshairLabel: (index: number) => ({
                text: maxBounces !== null
                    ? `Ricochet Point ${index}/${maxBounces}`
                    : `Ricochet Point ${index}`,
                dx: 0,
                dy: 50,
            }),
        });
        bouncePositions = selected ?? [];
    }

    const sequence = new Sequence();

    if (showMarkers && usedMarkerSelection && bouncePositions.length > 0) {
        sequence.thenDo(() => {
            posUtil.clearMarkers(markerNamePrefix);
        });
    }

    applySound(sequence, sound);

    // Chain each ricochet segment into a single Sequence from caster through bounce waypoints to final target
    for (let e = 0; e < bouncePositions.length + 1; e++) {
        const initialPosition = e === 0 ? token : bouncePositions[e - 1];
        const segmentTarget = e === bouncePositions.length ? target : bouncePositions[e];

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

async function stop(_token: Token, _target?: Token, config: RicochetShotConfig = {}): Promise<void> {
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const markerNamePrefix = mConfig.markerNamePrefix ?? 'RicochetShotMarker';
    await posUtil.clearMarkers(markerNamePrefix);
}

export const ricochetShot = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('ricochetShot', 'ranged-target', 'eskie.effect.ricochetShot', DEFAULT_CONFIG, '0.0.4', 'Ricochet Shot', { systems: ['pf2e'] });
