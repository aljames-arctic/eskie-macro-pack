// Original Author: .eskie
// Modular Conversion: bakanabaka

import { MODULE_ID } from '../../../lib/constants.js';
import { absolutePath, closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { template as templatelib } from '../../../lib/templates.js';
import { adapter } from '../../../adapters/index.js';
import { socket } from '../../../adapters/modules/socketlib/socketlib-module-adapter.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';

export interface MoonlightBridgeConfig {
    id?: string;
    tileImg?: string;
    tileWidth?: number;
    tileHeight?: number;
    distance?: number;
    rotation?: number;
    template?: MeasuredTemplateDocument;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: MoonlightBridgeConfig = {
    id: 'moonlightBridge',
    tileImg: '',
    tileWidth: 25,
    tileHeight: 4,
    distance: 2.5,
    sound: { ...DEFAULT_SOUND_CONFIG },
};

function resolveBridgeRotation(
    primary: { x: number; y: number },
    secondary: { x: number; y: number } | undefined,
    explicitRotation?: number
): number {
    if (explicitRotation !== undefined) return explicitRotation;
    if (!secondary) return 0;
    const dx = secondary.x - primary.x;
    const dy = secondary.y - primary.y;
    if (Math.hypot(dx, dy) < 1) return 0;
    return (Math.atan2(dy, dx) * 180) / Math.PI;
}

function addBridgeGodRay(
    sequence: Sequence,
    label: string,
    tile: any,
    offsetX: number,
    scale: number,
    delay: number
): void {
    const effect = sequence.effect();
    if (delay > 0) effect.delay(delay);

    effect
        .name(label)
        .file(closest('eskie.environment.lighting.god_ray.02.blue'))
        .attachTo(tile)
        .spriteOffset({ x: offsetX }, { gridUnits: true })
        .scaleToObject(scale, { uniform: true })
        .persist()
        .belowTokens()
        .mask()
        .fadeIn(1000, { ease: 'easeOutSine' })
        .filter('ColorMatrix', { hue: 70 })
        .zIndex(0);
}

async function create(token: Token, config: MoonlightBridgeConfig = {}): Promise<Sequence | null> {
    if (!token) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, tileImg, tileWidth, tileHeight, distance, rotation, template, sound } = mConfig;

    if (!tileImg) {
        ui.notifications.warn('Moonlight Bridge: Please configure a bridge tile image path (config.tileImg).');
        return null;
    }

    const cfg = {
        t: 'circle',
        distance,
        icon: token.document.texture.src ?? '',
        label: 'Moonlight Bridge',
        borderAlpha: 0,
        snap: { position: 2 },
        token,
    };
    const [primary, secondary, center] = await templatelib.getPosition(template, cfg);
    if (!primary && !center) return null;

    const placementPos = center ?? primary;
    const tileRotation = resolveBridgeRotation(primary ?? placementPos, secondary, rotation);
    const gridSize = adapter.getGridSize();
    const widthPx = gridSize * tileWidth;
    const heightPx = gridSize * tileHeight;
    const tileOrigin = adapter.getTilePlacementOrigin(placementPos, widthPx, heightPx);
    const label = `${id} - ${token.id}`;

    const tileUpdates = {
        'texture.src': absolutePath(tileImg) ?? tileImg,
        alpha: 0,
        hidden: false,
        x: tileOrigin.x,
        y: tileOrigin.y,
        width: widthPx,
        height: heightPx,
        rotation: tileRotation,
        flags: {
            [MODULE_ID]: {
                moonlightBridge: label,
            },
        },
    };

    const createdTiles = await socket.tile.create(tileUpdates);
    const tileDoc = createdTiles?.[0];
    if (!tileDoc) return null;

    await socket.tile.sync(tileDoc.id);
    const tile = adapter.getPlaceable(tileDoc.id) ?? tileDoc;

    const tokenWidth = adapter.getTokenDimensions(token).widthUnits;
    const sequence = new Sequence();
    applySound(sequence, sound);

    // Caster divine invocation facing the bridge placement
    sequence
        .effect()
            .file(closest('eskie.casting.divine.02.side.one_shot.white'))
            .attachTo(token)
            .rotateTowards(placementPos)
            .scaleToObject(1.75, { considerTokenScale: true })
            .spriteOffset({ x: -0.45 * tokenWidth }, { gridUnits: true })
            .waitUntilFinished(-850)

        // Overhead descending moonlight shaft
        .effect()
            .file(closest('eskie.environment.lighting.god_ray.01.purple'))
            .atLocation(tile)
            .scaleToObject(1.15, { uniform: true })
            .aboveLighting()
            .spriteOffset({ y: -(tileWidth / 10) }, { gridUnits: true })
            .fadeIn(1000)
            .fadeOut(1000)
            .duration(3000)
            .filter('ColorMatrix', { saturate: -0.25, hue: 35 })

        .wait(250)

        // Reveal the bridge tile as a darkened silhouette mask
        .animation()
            .delay(100)
            .on(tile)
            .opacity(1)
            .tint('#000000');

    // Scene background cutout masked to the bridge tile (V13 Scenes & V14 Levels compatible)
    const bg = adapter.getSceneBackground(canvas.scene);
    if (bg.src) {
        const sceneCenter = adapter.getSceneCenter(canvas.scene);
        const sceneDimensions = adapter.getSceneDimensions(canvas.scene);
        sequence
            .effect()
                .name(label)
                .file(closest(bg.src))
                .atLocation(sceneCenter)
                .size(
                    {
                        width: sceneDimensions.sceneRect.width / sceneDimensions.size,
                        height: sceneDimensions.sceneRect.height / sceneDimensions.size,
                    },
                    { gridUnits: true }
                )
                .belowTokens()
                .opacity(1)
                .spriteOffset({ x: -bg.offsetX, y: -bg.offsetY })
                .persist()
                .mask(tile);
    }

    // Three staggered glowing moonlight shafts masked across the bridge span
    addBridgeGodRay(sequence, label, tile, -tileWidth / 3, 0.75, 0);
    addBridgeGodRay(sequence, label, tile, 0, 1, 250);
    addBridgeGodRay(sequence, label, tile, tileWidth / 3, 0.75, 500);

    return sequence;
}

async function play(token: Token, config: MoonlightBridgeConfig = {}): Promise<any> {
    const sequence = await create(token, config);
    if (sequence) return sequence.play();
}

async function stop(token: Token, config: MoonlightBridgeConfig = {}): Promise<void> {
    if (!token) return;
    const { id } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const label = `${id} - ${token.id}`;

    const sceneTiles = Array.from((canvas.scene as any)?.tiles?.values?.() ?? []);
    const tileIds = sceneTiles
        .filter((tileDoc: any) => tileDoc.getFlag?.(MODULE_ID, 'moonlightBridge') === label)
        .map((tileDoc: any) => tileDoc.id)
        .filter(Boolean);

    if (tileIds.length > 0) {
        await socket.tile.destroy(tileIds, { detach: false });
    }

    await Sequencer.EffectManager.endEffects({ name: label });
}

export const moonlightBridge: AnimationEffectModule<MoonlightBridgeConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('moonlightBridge', 'template', 'eskie.effect.moonlightBridge', DEFAULT_CONFIG, '0.0.1', 'Moonlight Bridge', { systems: ['pf2e'] });
