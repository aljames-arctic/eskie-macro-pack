// Original Author: .eskie / EskieMoh#2969
// Modular Conversion: bakanabaka

import { adapter } from '../../../adapters/index.js';

import { armsOfHadarV1 as v1, DEFAULT_CONFIG as config_v1, ArmsOfHadarV1Config } from './arms-of-hadar/arms-of-hadar-v1.js';
import { armsOfHadarV2 as v2, DEFAULT_CONFIG as config_v2, ArmsOfHadarV2Config } from './arms-of-hadar/arms-of-hadar-v2.js';

export interface ArmsOfHadarConfig {
    version?: number;
    config_v1?: ArmsOfHadarV1Config;
    config_v2?: ArmsOfHadarV2Config;
    [key: string]: unknown;
}

const DEFAULT_CONFIG: ArmsOfHadarConfig = {
    version: 2,
    config_v1,
    config_v2,
};

function getVersion(config: ArmsOfHadarConfig = {}) {
    const { version } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { version: _v, config_v1: overridesV1, config_v2: overridesV2, ...sharedConfig } = config;

    const map = [
        { fn: v1, cfg: adapter.mergeObject(config_v1, adapter.mergeObject(sharedConfig, overridesV1 ?? {})) },
        { fn: v2, cfg: adapter.mergeObject(config_v2, adapter.mergeObject(sharedConfig, overridesV2 ?? {})) },
    ];

    if (version > map.length || version <= 0) return null;
    return map[version - 1];
}

async function create(token: Token, config: ArmsOfHadarConfig = {}): Promise<Sequence | null> {
    const selected = getVersion(config);
    if (!selected) return null;
    return selected.fn.create(token, selected.cfg);
}

async function play(token: Token, config: ArmsOfHadarConfig = {}): Promise<any> {
    const selected = getVersion(config);
    if (!selected) return;
    return selected.fn.play(token, selected.cfg);
}

async function stop(token: Token, config: ArmsOfHadarConfig = {}): Promise<void> {
    const selected = getVersion(config);
    if (selected) {
        await selected.fn.stop?.(token, selected.cfg);
        return;
    }
    await v1.stop?.(token, config_v1);
    await v2.stop?.(token, config_v2);
}

export const armsOfHadar = {
    create,
    play,
    stop,
    v1,
    v2,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register('armsOfHadar', 'template', 'eskie.effect.armsOfHadar', DEFAULT_CONFIG, '1.0.0', 'Arms of Hadar', { systems: ['dnd5e'] });
