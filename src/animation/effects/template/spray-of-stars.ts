// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { template as templatelib } from '../../../lib/templates.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';

export interface SprayOfStarsConfig {
    id?: string;
    angle?: number;
    distance?: number;
    template?: MeasuredTemplateDocument;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: SprayOfStarsConfig = {
    id: 'sprayOfStars',
    angle: 90,
    distance: 15,
    sound: { ...DEFAULT_SOUND_CONFIG },
};

const VOLLEY_OFFSETS: ReadonlyArray<readonly [number, number]> = [
    [0, 0],
    [-0.5, 1.5],
    [-0.5, -1.5],
    [-0.25, 0.75],
    [-0.25, -0.75],
];

function computeVolleyPoints(
    tip: { x: number; y: number },
    direction: number,
    gridSize: number
): Array<{ x: number; y: number }> {
    const forwardX = Math.cos(direction);
    const forwardY = Math.sin(direction);
    const sideX = -Math.sin(direction);
    const sideY = Math.cos(direction);

    return VOLLEY_OFFSETS.map(([forwardOffset, sideOffset]) => ({
        x: tip.x + (forwardX * forwardOffset * gridSize) + (sideX * sideOffset * gridSize),
        y: tip.y + (forwardY * forwardOffset * gridSize) + (sideY * sideOffset * gridSize),
    }));
}

async function create(token: Token, config: SprayOfStarsConfig = {}): Promise<Sequence | null> {
    if (!token) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { angle, distance, template, sound } = mConfig;

    const cfg = {
        t: 'cone',
        type: 'cone',
        location: {
            obj: token,
            lockToEdge: true,
            lockToEdgeDirection: true,
        },
        distance,
        angle,
        label: 'Spray of Stars',
        icon: token.document.texture.src ?? '',
        token,
    };

    const [primary, secondary, center] = await templatelib.getPosition(template, cfg);
    if (!primary && !center) return null;

    const tip = secondary ?? center ?? primary;
    const tokenCenter = adapter.getCenter(token);
    const gridSize = adapter.getGridSize();
    const tokenWidth = adapter.getTokenDimensions(token).widthUnits;
    const direction = Math.atan2(tip.y - tokenCenter.y, tip.x - tokenCenter.x);
    const volleyPoints = computeVolleyPoints(tip, direction, gridSize);

    const sequence = new Sequence();
    applySound(sequence, sound);

    // Divine side cast oriented down the cone center line
    sequence
        .effect()
            .file(closest('eskie.casting.divine.01.side.one_shot.white'))
            .attachTo(token)
            .rotateTowards(tip)
            .scaleToObject(1.75, { considerTokenScale: true })
            .spriteOffset({ x: -0.45 * tokenWidth }, { gridUnits: true })
            .waitUntilFinished(-850);

    // Five concurrent twilight star streaks fanning across the cone
    for (let i = 0; i < volleyPoints.length; i++) {
        const volleyPoint = volleyPoints[i];
        const starSeq = new Sequence()
            .effect()
                .delay(10, 50)
                .name(`Star ${i + 1}`)
                .file(closest('eskie.twilight.ranged.01.black'))
                .attachTo(token, { offset: { x: 0.5 }, gridUnits: true, local: true })
                .stretchTo(volleyPoint)
                .scale(0.5)
                .playbackRate(1.1)
                .template({ gridSize: 200, startPoint: 150, endPoint: 0 })
                .randomizeMirrorY()
                .waitUntilFinished(-600)

            .effect()
                .file(closest('eskie.star.02.white'))
                .size(1, { gridUnits: true })
                .atLocation(volleyPoint);

        sequence.addSequence(starSeq);
    }

    return sequence;
}

async function play(token: Token, config: SprayOfStarsConfig = {}): Promise<any> {
    const sequence = await create(token, config);
    if (sequence) return sequence.play();
}

async function stop(_token: Token, _config: SprayOfStarsConfig = {}): Promise<void> {
    // Transient cone volley effect — no persistent effects or motions to end
}

export const sprayOfStars: AnimationEffectModule<SprayOfStarsConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('sprayOfStars', 'template', 'eskie.effect.sprayOfStars', DEFAULT_CONFIG, '0.0.1', 'Spray of Stars', { systems: ['pf2e'] });
