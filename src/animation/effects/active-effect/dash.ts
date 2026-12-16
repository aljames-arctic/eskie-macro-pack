
import { closest } from '../../../lib/filemanager.js';
import { matt } from '../../utils/matt-tiles.js';

import { adapter } from "../../../adapters/index.js";
import { applySound, DEFAULT_SOUND_CONFIG } from "../../utils/sound.js";
export const DEFAULT_CONFIG = {
    id: 'Cunning Action',
    sound: { ...DEFAULT_SOUND_CONFIG },
};

function create(token: Token, config: any = {}) {
    const { id, sound } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const label = `${id} - ${token.id}`;

    const sequenceOn = new Sequence();
    applySound(sequenceOn, sound);
    sequenceOn
        .effect()
            .name(label)
            .file(closest("eskie.smoke.03.black"))
            .attachTo(token)
            .scaleToObject(2)
            .belowTokens()
            .opacity(0.5)
            .tint("#696969")
        .effect()
            .name(label)
            .file(closest("eskie.buff.one_shot.simple.blue"))
            .attachTo(token)
            .scaleToObject(1)
            .filter("ColorMatrix", { saturate: -1, brightness: 2 })
            .opacity(1)
        .wait(200)
        .effect()
            .name(label)
            .file(closest("jb2a.wind_stream.200.white"))
            .attachTo(token)
            .scaleToObject(1.15, { considerTokenScale: true })
            .fadeIn(500)
            .fadeOut(500)
            .mask()
            .playbackRate(1.5)
            .rotate(90)
            .persist()
            .opacity(0.5);
    
    return sequenceOn;
}

async function play(token: Token, config: any = {}) {
    const mergedConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const effectFunction = `eskie.effect.dash.macro.movement`;
    const code = `${effectFunction}(token.object, tile.object)`;
    await matt.movement.start(token, code, mergedConfig);
    const sequence = create(token, config);
    if (sequence) return sequence.play();
}

async function stop(token: Token, config: any = {}) {
    const { id, sound } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const label = matt.getLabel(id, token);
    matt.movement.stop(token, label);
    Sequencer.EffectManager.endEffects({ name: label, object: token });
}

async function movement(token: Token, tile: Tile, config: any = {}) {
    function travelSequence(config: any = {}) {
        const { rotation, travelTime, label } = config;
        const tokenWidth = adapter.getTokenDimensions(token).widthUnits;
        
        const SequenceMATT = new Sequence()
        .effect()
            .file(closest("eskie.smoke.01.black"))
            .atLocation(token)
            .spriteRotation(rotation)
            .scaleToObject(1.75, {considerTokenScale: true})
            .belowTokens()
            .opacity(0.5)
            .tint("#696969")

        .effect()
            .file(closest("eskie.particle.04.white"))
            .atLocation(token)
            .spriteRotation(rotation)
            .scaleToObject(1.35, {considerTokenScale: true})
            .playbackRate(1.5)
            .zIndex(1)
            .playIf(travelTime > 250)

        .effect()
            .name(`${label} - Trail`)
            .file(closest("eskie.trail.token.generic.02.black"))
            .attachTo(token)
            .rotateTowards(tile, {attachTo: false})
            .scaleToObject(1.5, {considerTokenScale: true})
            .spriteOffset({x: -(1.5 * tokenWidth)}, {gridUnits:true})
            .opacity(1)
            .persist()
            .timeRange(250, 750)
            .fadeOut(500, {ease:"easeOutQuint"})
            .filter("ColorMatrix", {saturate:3})
            .playIf(travelTime > 250)

        .wait(Math.max(travelTime - 250, 250))

        .thenDo(async () => {
            Sequencer.EffectManager.endEffects({ name: `${label} - Trail` });
        });
        
        return SequenceMATT;
    }

    if (!token || !tile) return;
    const mergedConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const configured = await matt.movement.configure(token, tile, mergedConfig);
    if (!configured) return;
    const { rotation, travelTime, label } = configured;
    return travelSequence({ tile, rotation, travelTime, label }).play();
}


export const dash = {
    create,
    play,
    stop,
    macro: {
        movement,
    },
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register("dash", "effect", "eskie.effect.dash", DEFAULT_CONFIG, "0.0.1", "Dash", { systems: ['dnd5e', 'misc'] });