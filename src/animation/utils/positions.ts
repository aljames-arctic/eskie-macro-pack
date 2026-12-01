import { adapter } from '../../adapters/index.js';
import { closest } from '../../lib/filemanager.js';

/**
 * Utility to prompt the user to select multiple locations on the canvas,
 * optionally placing persistent numbered markers at each location.
 */

export interface PositionPoint {
    x: number;
    y: number;
}

export interface SelectPositionsConfig {
    maxPositions?: number | null;
    allowEmpty?: boolean;
    markerFile?: string;
    markerScale?: number;
    markerNamePrefix?: string;
    showMarkers?: boolean;
    hideFromPlayers?: boolean;
    localOnly?: boolean;
    textStyle?: Record<string, unknown>;
    crosshair?: Record<string, unknown>;
    getCrosshairLabel?: (index: number) => string | { text: string; dx?: number; dy?: number };
    [key: string]: unknown;
}

const DEFAULT_POSITION_CONFIG: SelectPositionsConfig = {
    maxPositions: null,
    allowEmpty: false,
    markerFile: 'jb2a.token_border.circle.static.blue.001',
    markerScale: 0.5,
    markerNamePrefix: 'Marker',
    showMarkers: true,
    hideFromPlayers: true,
    localOnly: false,
    textStyle: {
        fontSize: 80,
        strokeThickness: 4,
        fill: 'white',
        stroke: '#bddbe8',
    },
    crosshair: {
        label: { text: 'Select Point', dx: 0, dy: 50 },
    },
};

async function selectMultiple(config: SelectPositionsConfig = {}): Promise<PositionPoint[] | null> {
    const mergedConfig: SelectPositionsConfig = adapter.mergeObject(DEFAULT_POSITION_CONFIG, config);

    const maxPositions = mergedConfig.maxPositions ?? null;
    const allowEmpty = mergedConfig.allowEmpty ?? false;
    const markerFile = mergedConfig.markerFile ?? 'jb2a.token_border.circle.static.blue.001';
    const markerScale = mergedConfig.markerScale ?? 0.5;
    const markerNamePrefix = mergedConfig.markerNamePrefix ?? 'Marker';
    const showMarkers = mergedConfig.showMarkers ?? true;
    const hideFromPlayers = mergedConfig.hideFromPlayers ?? true;
    const localOnly = mergedConfig.localOnly ?? false;
    const textStyle = mergedConfig.textStyle ?? DEFAULT_POSITION_CONFIG.textStyle;
    const crosshair = mergedConfig.crosshair ?? DEFAULT_POSITION_CONFIG.crosshair;
    const getCrosshairLabel = mergedConfig.getCrosshairLabel;

    const selected: PositionPoint[] = [];
    if (maxPositions !== null && maxPositions <= 0) {
        return allowEmpty ? selected : null;
    }

    const promptText = maxPositions !== null
        ? `Click to select up to ${maxPositions} position${maxPositions === 1 ? '' : 's'}. Right-click or press Escape to finish.`
        : 'Click to select positions. Right-click or press Escape to finish.';
    ui.notifications.info(promptText);

    let index = 0;
    while (maxPositions === null || index < maxPositions) {
        const stepCrosshair = getCrosshairLabel
            ? { ...crosshair, label: getCrosshairLabel(index + 1) }
            : crosshair;
        const cross = await Sequencer.Crosshair.show(stepCrosshair);

        if (!cross || cross.cancelled) break;
        selected.push({ x: cross.x, y: cross.y });
        index++;

        if (showMarkers) {
            const marker = new Sequence()
                .effect()
                .file(closest(markerFile))
                .scale(markerScale)
                .opacity(1)
                .atLocation(cross)
                .persist()
                .name(`${markerNamePrefix}${index}`)
                .text(`${index}`, textStyle);

            if (localOnly) {
                marker.locally();
            } else if (hideFromPlayers) {
                marker.forUsers(game.users.filter(u => u.isGM));
            }
            marker.play();
        }
    }

    if (selected.length === 0) {
        if (allowEmpty) return selected;
        ui.notifications.warn('No positions were selected.');
        return null;
    }

    return selected;
}

/**
 * Clears persistent markers created by selectMultiple.
 *
 * @param {string} [prefix='Marker'] The prefix used when creating the markers.
 */
async function clearMarkers(prefix: string = 'Marker'): Promise<void> {
    const effects = Sequencer.EffectManager.getEffects().filter((e: any) => e.data?.name?.startsWith(prefix));
    if (effects.length > 0) {
        await Sequencer.EffectManager.endEffects({ effects });
    }
}

/**
 * Clears a specific marker by its exact name.
 *
 * @param {string} name The exact name of the marker effect.
 */
async function clearMarker(name: string): Promise<void> {
    await Sequencer.EffectManager.endEffects({ name });
}

export const positions = {
    selectMultiple,
    clearMarkers,
    clearMarker,
};
