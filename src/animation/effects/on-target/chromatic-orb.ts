// Original Author: .eskie
// Modular Conversion: bakanabaka

import { closest } from "../../../lib/filemanager.js";
import { adapter } from "../../../adapters/index.js";
import { applySound, DEFAULT_SOUND_CONFIG } from "../../utils/sound.js";

const DEFAULT_CONFIG = {
    id: "chromatic-orb",
    damageType: "fire",
    sound: {
        cast: { ...DEFAULT_SOUND_CONFIG },
        impact: { ...DEFAULT_SOUND_CONFIG }
    }
};

async function create(token: Token, target: Token, config: any = {}) {
    const mergedConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, damageType, sound } = mergedConfig;

    const colorMapping = {
        acid: {color: "green", orb: "yellow", hue: 20, impact: "green"},
        cold: {color: "blue", orb: "blue", hue: 0, impact: "blue"},
        fire: {color: "orange", orb: "yellow", hue: -15, impact: "orange"},
        lightning: {color: "purple", orb: "green", hue: 180, impact: "pinkpurple"},
        poison: {color: "green", orb: "green", hue: -20, impact: "green"},
        thunder: {color: "white", orb: "white", hue: 0, impact: "blue"},
    };

    const {color, orb, hue, impact} = (colorMapping as Record<string, any>)[damageType] ?? colorMapping.fire;

    const srcCenter = adapter.getCenter(token);
    const tgtCenter = adapter.getCenter(target);
    const gridSize = adapter.getGridSize();

    // Calculate distance in grid units
    const distance = Math.hypot(tgtCenter.x - srcCenter.x, tgtCenter.y - srcCenter.y) / gridSize;

    const effectDuration = 800 + (100 * distance);
    const effectOffsetX = Math.round((Math.random() - 0.5) * (gridSize / 2));
    const effectOffsetY = Math.round((Math.random() - 0.5) * (gridSize / 2));

    let seq = new Sequence();
    applySound(seq, sound.cast);
    applySound(seq, sound.impact, effectDuration + 2000);
    seq = seq
        .addNamedLocation("position", { x: tgtCenter.x + effectOffsetX, y: tgtCenter.y + effectOffsetY })

        .effect()
            .file(closest("jb2a.aura_themed.01.orbit.complete.metal.01.grey"))
            .atLocation(token)
            .scaleToObject(1.75)
            .fadeIn(500)
            .animateProperty('sprite', 'width', { from: 0, to: -1, duration: 1500, gridUnits:true, ease: "easeOutCubic"})
            .animateProperty('sprite', 'height', { from: 0, to: -1, duration: 1500, gridUnits:true, ease: "easeOutCubic"})
            .startTime(5500)
            .zIndex(1)

        .effect()
            .file(closest("jb2a.moonbeam.01.complete.rainbow"))
            .atLocation(token)
            .scaleToObject(1.5)
            .fadeIn(500)
            .animateProperty('sprite', 'width', { from: 0, to: -1, duration: 1500, gridUnits:true, ease: "easeOutCubic"})
            .animateProperty('sprite', 'height', { from: 0, to: -1, duration: 1500, gridUnits:true, ease: "easeOutCubic"})
            .playbackRate(1.25)
            .fadeOut(250)
            .duration(2500)

        .wait(1500)

        .effect()
            .file(closest(`jb2a.impact.002.${impact}`))
            .atLocation(token)
            .scaleToObject(1)
            .zIndex(3)

        .effect()
            .file(closest(`jb2a.markers.light_orb.loop.${orb}`))
            .atLocation(token)
            .scaleIn(0, 500, {ease:"easeOutBack"})
            .moveTowards("position", {delay:500, ease: "easeInBack"})
            .scaleToObject(1)
            .filter("ColorMatrix", { hue: hue, saturate: 1 })
            .fadeIn(250)
            .duration(effectDuration)
            .zIndex(2)

        .effect()
            .file(closest("jb2a.moonbeam.01.loop.rainbow"))
            .atLocation(token)
            .moveTowards("position", {delay:500, ease: "easeInBack"})
            .scaleToObject(0.45)
            .fadeIn(250)
            .duration(effectDuration)
            .zIndex(1)
            .waitUntilFinished(-100)

        .effect()
            .file(closest(`eskie.damage.${damageType}.01.${color}`))
            .atLocation("position")
            .size(1, {gridUnits:true});
    
    return seq;
}

async function play(token: Token, target: Token, config: any = {}) {
    const seq = await create(token, target, config);
    if (seq) { return seq.play(); }
}

export const chromaticOrb = {
    create,
    play,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register("chromaticOrb", "ranged-target", "eskie.effect.chromaticOrb", DEFAULT_CONFIG, "0.0.1", "Chromatic Orb", { systems: ['dnd5e'] });
