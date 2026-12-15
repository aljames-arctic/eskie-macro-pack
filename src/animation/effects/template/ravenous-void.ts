// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { template as templatelib } from '../../../lib/templates.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';

export interface RavenousVoidConfig {
    id?: string;
    radius?: number;
    darkenMap?: boolean;
    template?: MeasuredTemplateDocument;
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: RavenousVoidConfig = {
    id: 'ravenousVoid',
    radius: 20,
    darkenMap: true,
    sound: { ...DEFAULT_SOUND_CONFIG },
};

function computeSceneCoverageRadiusGU(
    origin: { x: number; y: number },
    sceneDimensions: { size: number; sceneRect: { x: number; y: number; width: number; height: number } }
): number {
    const rect = sceneDimensions.sceneRect;
    const left = rect.x;
    const top = rect.y;
    const right = rect.x + rect.width;
    const bottom = rect.y + rect.height;

    const maxPx = Math.max(
        origin.x - left,
        right - origin.x,
        origin.y - top,
        bottom - origin.y
    );

    return (maxPx / sceneDimensions.size) * 2;
}

async function create(token: Token, config: RavenousVoidConfig = {}): Promise<Sequence | null> {
    if (!token) return null;
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, radius, darkenMap, template, sound } = mConfig;

    const cfg = {
        t: 'circle',
        distance: radius,
        radius,
        icon: token.document.texture.src ?? '',
        label: 'Ravenous Void',
        snap: { position: 240 },
        token,
    };

    const [primary, _secondary, center] = await templatelib.getPosition(template, cfg);
    if (!primary && !center) return null;

    const placementPos = center ?? primary;
    const label = `${id} - ${token.id}`;
    const castingLabel = `${id}Casting - ${token.id}`;
    const tintLabel = `${id}Tint - ${token.id}`;
    const tokenCenter = adapter.getCenter(token);
    const tokenWidth = adapter.getTokenDimensions(token).widthUnits;
    const sceneDimensions = adapter.getSceneDimensions(canvas.scene);
    const radiusGU = computeSceneCoverageRadiusGU(tokenCenter ?? placementPos, sceneDimensions);

    const sequence = new Sequence();
    applySound(sequence, sound);

    // Temporary arcane channeling loop that ends as the blackout wave peaks (2550ms)
    sequence.effect()
        .name(castingLabel)
        .file(closest('eskie.casting.arcane.02.side.loop.purple'))
        .attachTo(token)
        .rotateTowards(placementPos)
        .scaleToObject(3)
        .spriteOffset({ x: -tokenWidth }, { gridUnits: true })
        .duration(2550)
        .fadeOut(250)
        .zIndex(1);

    // Persistent dimmed map overlay (terminated exclusively in stop())
    const bg = adapter.getSceneBackground(canvas.scene);
    if (darkenMap && bg?.src) {
        const sceneCenter = adapter.getSceneCenter(canvas.scene);
        sequence.effect()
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
            .persist()
            .fadeIn(2000)
            .fadeOut(2000)
            .filter('ColorMatrix', { brightness: 0 })
            .belowTiles()
            .opacity(0.8)
            .spriteOffset({ x: -bg.offsetX, y: -bg.offsetY });
    }

    // Singularity genesis, star flare, radiant collapse, and expanding blackout wave
    sequence
        .effect()
            .file(closest('eskie.void.01.purple'))
            .atLocation(placementPos)
            .size(1, { gridUnits: true })
            .aboveLighting()
            .scaleIn(0, 2000)
            .duration(3500)

        .effect()
            .delay(2500)
            .file(closest('eskie.star.03.purple'))
            .atLocation(placementPos)
            .scaleToObject(1.25)
            .aboveLighting()
            .animateProperty('sprite', 'scale.x', { from: 0, to: 3.5, duration: 500, ease: 'easeOutCubic' })
            .filter('ColorMatrix', { hue: 15, saturate: 0.5 })
            .zIndex(2)

        .effect()
            .delay(3000)
            .file(closest('eskie.damage.radiant.01.yellow'))
            .atLocation(placementPos)
            .scaleToObject(3)
            .aboveLighting()
            .filter('ColorMatrix', { hue: 250, saturate: 0.5 })
            .zIndex(3)

        .canvasPan()
            .delay(3000)
            .shake({ duration: 750, strength: 5, rotation: false, fadeOut: 500 })

        .effect()
            .name(tintLabel)
            .atLocation(placementPos)
            .shape('circle', {
                radius: radiusGU,
                gridUnits: true,
                name: 'voidWave',
                fillAlpha: 1,
                fillColor: '#000000',
            })
            .belowTokens()
            .duration(3300)
            .fadeOut(100)
            .filter('Blur', { blurX: 5, blurY: 5 })
            .animateProperty('shapes.voidWave', 'scale.x', { from: 0, to: 1.1, duration: 2000, ease: 'easeInSine' })
            .animateProperty('shapes.voidWave', 'scale.y', { from: 0, to: 1.1, duration: 2000, ease: 'easeInSine' })
            .waitUntilFinished(-750)

        .wait(500)

        .canvasPan()
            .shake({ duration: 10000, strength: 1, rotation: false, fadeOut: 5000 })

        // Persistent gravitational singularity layers (terminated exclusively in stop())
        .effect()
            .name(label)
            .file(closest('jb2a.extras.tmfx.inpulse.circle.04.normal'))
            .atLocation(placementPos)
            .size(15, { gridUnits: true })
            .persist()
            .filter('ColorMatrix', { brightness: 0 })
            .belowTokens()
            .opacity(0.8)
            .playbackRate(1.5)
            .zIndex(2)
            .fadeOut(1000)

        .effect()
            .name(label)
            .file(closest('jb2a.extras.tmfx.inflow.circle.04'))
            .atLocation(placementPos)
            .size(49, { gridUnits: true })
            .belowTiles()
            .persist()
            .filter('ColorMatrix', { brightness: 0 })
            .zIndex(1)
            .opacity(0.5)
            .playbackRate(1.1)
            .fadeOut(1000)

        .effect()
            .name(label)
            .file(closest('eskie.aura.twilight.03.black'))
            .atLocation(placementPos)
            .size(49, { gridUnits: true })
            .belowTiles()
            .persist()
            .fadeOut(1000)

        .effect()
            .name(label)
            .file(closest('eskie.void.01.purple'))
            .atLocation(placementPos)
            .scaleToObject(1.95)
            .belowTokens()
            .zIndex(3)
            .scaleOut(0, 1000)
            .persist();

    return sequence;
}

async function play(token: Token, config: RavenousVoidConfig = {}, options: { type?: string } = {}): Promise<any> {
    if (options?.type === 'aefx') return;
    const sequence = await create(token, config);
    if (sequence) return sequence.play();
}

async function stop(token: Token, config: RavenousVoidConfig = {}): Promise<void> {
    if (!token) return;
    const { id } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const label = `${id} - ${token.id}`;
    const castingLabel = `${id}Casting - ${token.id}`;
    const tintLabel = `${id}Tint - ${token.id}`;

    await Promise.all([
        Sequencer.EffectManager.endEffects({ name: label }),
        Sequencer.EffectManager.endEffects({ name: castingLabel }),
        Sequencer.EffectManager.endEffects({ name: tintLabel }),
    ]);
}

export const ravenousVoid: AnimationEffectModule<RavenousVoidConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('ravenousVoid', 'template', 'eskie.effect.ravenousVoid', DEFAULT_CONFIG, '0.0.1', 'Ravenous Void', { systems: ['dnd5e'] });
adapter.autorec.register(adapter.autorec.CONCENTRATING('ravenousVoid', 'Ravenous Void'), 'effect', 'eskie.effect.ravenousVoid', DEFAULT_CONFIG, '0.0.1', undefined, { systems: ['dnd5e'] });
