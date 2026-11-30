import { tokenMaskEffect, normalizeMaskConfig } from "./token-mask.js";

import { adapter } from "../../adapters/index.js";
const DEFAULT_CONFIG = {
    id: 'BurningTokenMask',
    deleteObject: false,
    speed: 'fast',
    color: 'orange',
    rotation: 0
};

async function create(object: any, config: any = {}) {
    config = normalizeMaskConfig(config, 'eskie.mask.burn');
    const { id, deleteObject, speed, color, rotation } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const tokenOverlay = `eskie.burn.token_mask.${color}.no_base.${speed}.01`;
    const revealOverlay = `eskie.texture_mask.tile_base.burn.01.${speed}`;
    return tokenMaskEffect.create(object, { id, deleteObject, tokenOverlay, revealOverlay, rotation });
}

async function play(object: any, config: any = {}) {
    const seq = await create(object, config);
    if (seq) return seq.play();
}

async function stop(object: any, config: any = {}) {
    config = normalizeMaskConfig(config, 'eskie.mask.burn');
    const { id, deleteObject, speed, color, rotation } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const tokenOverlay = `eskie.burn.token_mask.${color}.no_base.${speed}.01`;
    const revealOverlay = `eskie.texture_mask.tile_base.burn.01.${speed}`;
    return tokenMaskEffect.stop(object, { id, deleteObject, tokenOverlay, revealOverlay, rotation });
}

export const burnMask = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

