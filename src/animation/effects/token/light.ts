// Original Author: .eskie
// Modular Conversion: bakanabaka

import { MODULE_ID } from '../../../lib/constants.js';
import { closest } from '../../../lib/filemanager.js';
import { settingsOverride } from '../../../lib/settings.js';
import { adapter } from '../../../adapters/index.js';
import { applySound, DEFAULT_SOUND_CONFIG } from '../../utils/sound.js';

export interface LightAnimationConfig {
    type?: string;
    speed?: number;
    intensity?: number;
}

export interface LightConfig {
    id?: string;
    castToken?: boolean;
    castTile?: boolean;
    addLight?: boolean;
    bright?: number;
    dim?: number;
    attenuation?: number;
    color?: string;
    lightAnimation?: LightAnimationConfig;
    target?: Token | Tile;
    targets?: Token[];
    sound?: SoundConfig;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: LightConfig = {
    id: 'Light',
    castToken: true,
    castTile: true,
    addLight: true,
    bright: 20,
    dim: 40,
    attenuation: 0.75,
    color: '#ffffff',
    lightAnimation: {
        type: 'pulse',
        speed: 2,
        intensity: 2,
    },
    sound: { ...DEFAULT_SOUND_CONFIG },
};

interface StoredOriginalLight {
    label: string;
    bright: number;
    dim: number;
    color: string | null;
    alpha: number;
    angle: number;
    attenuation: number;
    animation: {
        type: string | null;
        speed: number;
        intensity: number;
    };
}

async function resolveTargetPlaceable(token: Token, config: LightConfig): Promise<Token | Tile | null> {
    if (config.target) return config.target;
    if (config.targets?.length) return config.targets[0];

    // Delegate interactive placement reticle strictly to Bakana's Better Crosshairs
    const position = await Sequencer.Crosshair.show({
        t: 'circle',
        distance: 2.5,
        icon: { texture: token.document.texture?.src ?? '' },
        snap: { position: 0 },
    });
    if (!position || position.cancelled) return null;

    // Try collecting a token under the crosshair first
    const collected = Sequencer.Crosshair.collect?.(position)?.[0];
    if (collected) {
        return adapter.isToken(collected) ? collected : (collected.object as Token);
    }

    // Fall back to a tile containing the chosen canvas coordinate
    const tilePlaceables = canvas.tiles?.placeables ?? [];
    const matchedTile = tilePlaceables.find((tile: Tile) => adapter.containsPoint(tile, position));
    if (matchedTile) return matchedTile;

    ui.notifications.warn('No token or tile found in the area.');
    return null;
}

async function restoreTokenLight(targetToken: Token, expectedLabel: string): Promise<void> {
    const stored = targetToken.document.getFlag(MODULE_ID, 'lightOriginal') as StoredOriginalLight | undefined;
    if (!stored) return;
    if (stored.label && stored.label !== expectedLabel) return;

    await targetToken.document.update({
        'light.bright': stored.bright ?? 0,
        'light.dim': stored.dim ?? 0,
        'light.color': stored.color ?? null,
        'light.alpha': stored.alpha ?? 0.5,
        'light.angle': stored.angle ?? 360,
        'light.attenuation': stored.attenuation ?? 0.5,
        'light.animation.type': stored.animation?.type ?? null,
        'light.animation.speed': stored.animation?.speed ?? 5,
        'light.animation.intensity': stored.animation?.intensity ?? 5,
    } as any);
    await targetToken.document.unsetFlag(MODULE_ID, 'lightOriginal');
}

async function removeLightAmbientDocuments(label: string): Promise<void> {
    if (!canvas.scene) return;
    const sceneLights = adapter.getSceneLights(canvas.scene);
    const deleteIds: string[] = [];
    for (const lightDoc of sceneLights) {
        const flagData = lightDoc.flags?.[MODULE_ID];
        if (Boolean(flagData?.lightEffect) && (!flagData.label || flagData.label === label)) {
            deleteIds.push(lightDoc.id);
        }
    }
    if (deleteIds.length > 0) {
        await (canvas.scene as any).deleteEmbeddedDocuments('AmbientLight', deleteIds);
    }
}

async function create(token: Token, config: LightConfig = {}): Promise<Sequence | null> {
    const { target: configTarget, targets: configTargets, ...restConfig } = config;
    const overridden = settingsOverride(restConfig);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, overridden);
    const { id, castToken, castTile, addLight, bright, dim, attenuation, color, lightAnimation, sound } = mConfig;

    const target = await resolveTargetPlaceable(token, { target: configTarget, targets: configTargets });
    if (!target) return null;

    const isToken = adapter.isToken(target);
    const isTile = adapter.isTile(target);

    if (isToken && !castToken) {
        ui.notifications.warn('Token targeting is disabled.');
        return null;
    }

    if (isTile && !castTile) {
        ui.notifications.warn('Tile targeting is disabled.');
        return null;
    }

    if (!isToken && !isTile) {
        ui.notifications.warn('No token or tile found in the area.');
        return null;
    }

    const label = `${token.name} ${id}`;
    const isSelf = target === token;
    const sequence = new Sequence();
    applySound(sequence, sound);

    // Caster divine light invocation
    if (isSelf) {
        sequence.effect()
            .file(closest('eskie.casting.divine.01.center.one_shot.white'))
            .attachTo(token)
            .scaleToObject(1, { considerTokenScale: true })
            .waitUntilFinished(-1000);
    } else {
        sequence.effect()
            .file(closest('eskie.casting.divine.01.side.one_shot.white'))
            .attachTo(token)
            .scaleToObject(1, { considerTokenScale: true })
            .rotateTowards(target)
            .animateProperty('spriteContainer', 'position.x', {
                from: -0.5,
                to: 0.05,
                duration: 750,
                gridUnits: true,
                ease: 'easeOutSine',
            })
            .waitUntilFinished(-750);
    }

    // Apply persistent scene / token illumination on activation (restored exclusively in stop())
    if (addLight) {
        sequence.thenDo(async () => {
            if (isToken) {
                const docObj = target.document.toObject?.() as Record<string, any> | undefined;
                const currentLight = adapter.deepClone(docObj?.light ?? (target.document as any).light ?? {});
                const stored: StoredOriginalLight = {
                    label,
                    bright: currentLight.bright ?? 0,
                    dim: currentLight.dim ?? 0,
                    color: currentLight.color ?? null,
                    alpha: currentLight.alpha ?? 0.5,
                    angle: currentLight.angle ?? 360,
                    attenuation: currentLight.attenuation ?? 0.5,
                    animation: {
                        type: currentLight.animation?.type ?? null,
                        speed: currentLight.animation?.speed ?? 5,
                        intensity: currentLight.animation?.intensity ?? 5,
                    },
                };

                await target.document.setFlag(MODULE_ID, 'lightOriginal', stored);
                await target.document.update({
                    'light.bright': bright,
                    'light.dim': dim,
                    'light.attenuation': attenuation,
                    'light.animation.type': lightAnimation.type,
                    'light.animation.speed': lightAnimation.speed,
                    'light.animation.intensity': lightAnimation.intensity,
                } as any);
            }

            if (isTile && canvas.scene) {
                const center = adapter.getCenter(target);
                await (canvas.scene as any).createEmbeddedDocuments('AmbientLight', [{
                    x: center.x,
                    y: center.y,
                    config: {
                        bright,
                        dim,
                        attenuation,
                        animation: {
                            type: lightAnimation.type,
                            speed: lightAnimation.speed,
                            intensity: lightAnimation.intensity,
                        },
                    },
                    flags: {
                        [MODULE_ID]: {
                            lightEffect: true,
                            label,
                            tileId: target.id,
                        },
                    },
                }]);
            }
        });
    }

    // Persistent luminous overlays tailored to Tile vs Token targets
    if (isTile) {
        const bounds = adapter.getTileBounds(target);
        const tileRotation = adapter.getTileRotation(target);
        const glowDistance = (((bounds.width + bounds.height) / 2) / 10) + 5;

        // Bright masked illumination overlay on the lit tile
        sequence.effect()
            .name(label)
            .shape('circle', {
                lineSize: 4,
                lineColor: color,
                fillColor: color,
                fillAlpha: 0.7,
                radius: 4,
                gridUnits: true,
                name: 'lightMask',
            })
            .attachTo(target)
            .size(1, { gridUnits: true })
            .fadeIn(2000)
            .fadeOut(1000)
            .opacity(2)
            .persist()
            .tint(color)
            .spriteRotation(tileRotation)
            .belowTokens()
            .mask(target);

        // Soft glowing tile outline (kept on copySprite for PIXI Glow filter)
        sequence.effect()
            .name(label)
            .copySprite(target)
            .spriteRotation(-tileRotation)
            .attachTo(target)
            .scaleToObject(1, { considerTokenScale: true })
            .scaleIn(0, 1000, { ease: 'easeOutCubic' })
            .fadeIn(1000)
            .fadeOut(1000)
            .persist()
            .filter('Glow', {
                color,
                distance: glowDistance,
                outerStrength: 2,
                innerStrength: 2,
                knockout: true,
            })
            .belowTiles();

        // Rainbow shimmer above the lit tile
        sequence.effect()
            .name(label)
            .file(closest('eskie.environment.lighting.shine.01.rainbow'))
            .attachTo(target, { bindRotation: false })
            .scaleToObject(2.25, { considerTokenScale: true })
            .fadeIn(1500)
            .fadeOut(1000)
            .persist();
    } else if (isToken) {
        // Luminous decorative halo reticle on the lit token
        sequence.effect()
            .name(label)
            .file(closest('eskie.crosshair.reticle.generic_01.white'))
            .attachTo(target, { bindRotation: false })
            .size(1, { gridUnits: true })
            .scaleIn(0, 1000, { ease: 'easeOutCubic' })
            .fadeIn(1000)
            .fadeOut(1000)
            .persist();

        // Rainbow shimmer on the lit token
        sequence.effect()
            .name(label)
            .file(closest('eskie.environment.lighting.shine.01.rainbow'))
            .attachTo(target, { bindRotation: false })
            .scaleToObject(0.8, { considerTokenScale: true })
            .fadeIn(1500)
            .fadeOut(1000)
            .persist();
    }

    return sequence;
}

async function play(token: Token, config: LightConfig = {}): Promise<any> {
    const sequence = await create(token, config);
    if (sequence) return sequence.play();
}

async function stop(token: Token, config: LightConfig = {}): Promise<void> {
    const { target, targets: _targets, ...restConfig } = config;
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, restConfig);
    const { id, addLight } = mConfig;
    const label = `${token.name} ${id}`;

    // End persistent Sequencer visuals
    if (target) {
        await Sequencer.EffectManager.endEffects({ name: label, object: target });
    } else {
        await Sequencer.EffectManager.endEffects({ name: label });
    }

    // Restore original token illumination and remove created tile AmbientLight documents
    if (addLight) {
        if (target && adapter.isToken(target)) {
            await restoreTokenLight(target, label);
        } else {
            const candidateTokens: Token[] = [
                token,
                ...(canvas.tokens?.placeables ?? []),
            ];
            const visited = new Set<string>();
            for (const candidate of candidateTokens) {
                if (!candidate?.id || visited.has(candidate.id)) continue;
                visited.add(candidate.id);
                await restoreTokenLight(candidate, label);
            }
        }

        await removeLightAmbientDocuments(label);
    }
}

export const light: AnimationEffectModule<LightConfig> = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('light', 'token', 'eskie.effect.light', DEFAULT_CONFIG, '0.0.1', 'Light', { systems: ['dnd5e', 'pf2e', 'misc'] });
