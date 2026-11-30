import { tokenMaskEffect, normalizeMaskConfig } from "./token-mask.js";

import { adapter } from "../../adapters/index.js";
const DEFAULT_CONFIG = {
    id: 'SmokeTokenMask',
    deleteObject: false,
    color: 'blue',
    rotation: 0,
    hue: undefined
};

async function create(object: any, config: any = {}) {
    config = normalizeMaskConfig(config, 'eskie.mask.smoke');
    const { id, deleteObject, color, rotation, hue } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const tokenOverlay = `eskie.smoke.token_mask.01.${color}`;
    const revealOverlay = `eskie.texture_mask.tile_base.smoke.01`;
    return tokenMaskEffect.create(object, { id, deleteObject, tokenOverlay, revealOverlay, rotation, hue });
}

async function play(object: any, config: any = {}) {
    const seq = await create(object, config);
    if (seq) return seq.play();
}

async function stop(object: any, config: any = {}) {
    config = normalizeMaskConfig(config, 'eskie.mask.smoke');
    const { id, deleteObject, color, rotation, hue } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const tokenOverlay = `eskie.smoke.token_mask.01.${color}`;
    const revealOverlay = `eskie.texture_mask.tile_base.smoke.01`;
    return tokenMaskEffect.stop(object, { id, deleteObject, tokenOverlay, revealOverlay, rotation, hue });
}

export const smokeMask = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};