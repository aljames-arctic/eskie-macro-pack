// Original Author: EskieMoh#2969
// Updater: @bakanabaka
import { closest } from "../../../lib/filemanager.js";
import { settingsOverride } from "../../../lib/settings.js";
import { applySound, DEFAULT_SOUND_CONFIG } from "../../utils/sound.js";
import { resolveMotionTarget, endEffectsAndMotions } from "../../utils/motion.js";

import { adapter } from "../../../adapters/index.js";
const DEFAULT_CONFIG = {
    id: "speakWithDead",
    sound: {
        ...DEFAULT_SOUND_CONFIG,
        enable: false,
        file: "psfx.magic-signs.circle.v1.necromancy.complete",
        volume: 0.5,
    }
};

/**
 * Creates the animation sequence for Speak With Dead.
 * @param {object} token - The token token.
 * @param {object} config - Configuration options.
 * @param {string} config.id - A unique ID for the effect to manage persistence.
 * @returns {Sequence} The animation sequence.
 */
function create(token: Token, config: any = {}) {
    config = settingsOverride(config);
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { id, sound } = mConfig;
    const label = `${id} - ${token.id}`;

    let sequence = new Sequence();
    applySound(sequence, sound);
    sequence
        // Animation effects
        .addSequence(_addMagicCircleEffects(token, label))
        .wait(500)
        // Simplified corner flame effects
        .addSequence(_addCornerFlameEffects(token, label, 0.5, 0.5, 2)) // Bottom Right Flame
        .addSequence(_addCornerFlameEffects(token, label, -0.5, 0.5, 2)) // Bottom Left Flame
        .addSequence(_addCornerFlameEffects(token, label, -0.5, -0.5, 1)) // Top Left Flame
        .addSequence(_addCornerFlameEffects(token, label, 0.5, -0.5, 1)) // Top Right Flame
        .addSequence(_addTokenVisualEffects(token, label));

    return sequence;
}

/**
 * Helper function to add the magic circle effects to the sequence.
 * @param {Sequence} sequence - The main animation sequence.
 * @param {object} token - The token token.
 * @param {string} id - The unique ID for the effect to manage persistence.
 */
function _addMagicCircleEffects(token: Token, id: any) {
    let sequence = new Sequence();
    sequence
        .effect()
        .name(id)
        .atLocation(token, { ignoreMotion: true })
        .file(closest(`jb2a.magic_signs.circle.02.necromancy.loop.blue`))
        .scaleToObject(1.25)
        .scaleIn(0, 600, { ease: "easeOutCubic" })
        .filter("ColorMatrix", { hue: -65 })
        .loopProperty('sprite', "rotation", { from: 0, to: -360, duration: 60000 })
        .belowTokens()
        .fadeOut(2000)
        .zIndex(0)
        .persist()

        .effect()
        .name(id)
        .atLocation(token, { ignoreMotion: true })
        .file(closest(`jb2a.magic_signs.circle.02.necromancy.loop.green`))
        .scaleToObject(1.25)
        .scaleIn(0, 600, { ease: "easeOutCubic" })
        .belowTokens(true)
        .filter("ColorMatrix", { saturate: -1, brightness: 2 })
        .filter("Blur", { blurX: 5, blurY: 5 })
        .loopProperty('sprite', "rotation", { from: 0, to: -360, duration: 60000 })
        .zIndex(1)
        .duration(1200)
        .fadeIn(200, { ease: "easeOutCirc", delay: 500 })
        .fadeOut(300, { ease: "linear" });
    return sequence;
}

/**
 * Helper function to add various token-related visual effects to the sequence.
 * @param {Sequence} sequence - The main animation sequence.
 * @param {object} token - The token token.
 * @param {string} label - The unique ID for the effect to manage persistence.
 */
function _addTokenVisualEffects(token: Token, label: any) {
    const tokenWidth = adapter.getTokenDimensions(token).widthUnits;
    const gridSize = adapter.getGridSize();
    const motionToken = resolveMotionTarget(token);

    let sequence = new Sequence();
    sequence
        // Token effect
        .effect()
        .name(label)
        .delay(1000)
        .file(closest("eskie.attack.ranged.arrow.01.physical.heavy.purpleblack"))
        .atLocation(token, { offset: { y: -0.75 * tokenWidth }, gridUnits: true })
        .scaleToObject(2)
        .rotate(-90)
        .filter("ColorMatrix", { hue: -65 })
        .fadeIn(250)
        .filter("Blur", { blurX: 1, blurY: 50 })
        .zIndex(2)

        .effect()
        .name(label)
        .delay(100)
        .file(closest("jb2a.particles.outward.blue.01.03"))
        .atLocation(token)
        .scaleToObject(1.1)
        .filter("ColorMatrix", { saturate: -1, brightness: 2 })
        .animateProperty('spriteContainer', 'position.y', { from: 0, to: -0.75, duration: 500, ease: "easeOutCubic", gridUnits: true })
        .animateProperty('sprite', 'width', { from: 1, to: 0.5, duration: 100, ease: "easeOutCubic", gridUnits: true })
        .animateProperty('sprite', 'height', { from: 1, to: 1.5, duration: 500, ease: "easeOutCubic", gridUnits: true })
        .fadeOut(500)
        .duration(500)
        .zIndex(2)

        .effect()
        .name(label)
        .delay(100)
        .file(closest("jb2a.detect_magic.circle.blue"))
        .atLocation(token, { ignoreMotion: true })
        .scaleToObject(1.25)
        .filter("ColorMatrix", { hue: -65 })
        .fadeOut(3500)
        .zIndex(1.5)

        .effect()
        .name(label)
        .file(closest("jb2a.token_border.circle.static.blue.012"))
        .attachTo(token, { bindAlpha: false, bindRotation: false })
        .scaleToObject(1.85, { considerTokenScale: true })
        .fadeIn(4000)
        .opacity(0.5)
        .filter("ColorMatrix", { hue: -65 })
        .zIndex(1.1)
        .persist()

        .effect()
        .name(label)
        .delay(100)
        .copySprite(token)
        .spriteRotation(-token.document.rotation)
        .attachTo(token, { bindAlpha: false, bindRotation: false, ignoreMotion: true })
        .scaleToObject(0.95, { considerTokenScale: true })
        .opacity(0.5)
        .belowTokens()
        .filter("ColorMatrix", { brightness: -1 })
        .filter("Blur", { blurX: 5, blurY: 10 })
        .zIndex(1.1)
        .persist()

        .effect()
        .name(label)
        .delay(2000)
        .file(closest("jb2a.spirit_guardians.blue.spirits"))
        .attachTo(token, { offset: { y: 0 }, gridUnits: true, bindAlpha: false, bindRotation: false, ignoreMotion: true })
        .scaleToObject(1.35, { considerTokenScale: true })
        .persist()
        .filter("ColorMatrix", { hue: -65 })
        .opacity(0.65)
        .fadeIn(1000)
        .zIndex(0.1)

        .effect()
        .name(label)
        .delay(3000)
        .file(closest("jb2a.magic_signs.rune.necromancy.complete.blue"))
        .attachTo(token, { offset: { y: (-0.77 * tokenWidth) + 0.2 }, gridUnits: true, bindAlpha: false, bindRotation: false })
        .scaleToObject(0.4, { considerTokenScale: true })
        .persist()
        .filter("ColorMatrix", { hue: -65 })
        .opacity(1)
        .zIndex(2)

        .effect()
        .name(label)
        .delay(3000)
        .file(closest("jb2a.magic_signs.rune.necromancy.complete.blue"))
        .attachTo(token, { offset: { y: -0.55 * tokenWidth }, gridUnits: true, bindAlpha: false, bindRotation: false, ignoreMotion: true })
        .scaleToObject(0.4, { considerTokenScale: true })
        .persist()
        .opacity(0.5)
        .belowTokens()
        .filter("ColorMatrix", { brightness: -1 })
        .filter("Blur", { blurX: 5, blurY: 10 })
        .zIndex(2);

    if (motionToken) {
        // Original lifted 0 -> -0.2 GU over 2000ms (delay 2100), tilted +15°/-15° overlapping,
        // then ping-ponged 0 -> +0.05 GU every 2500ms (oscillating between -0.2 and -0.15 GU).
        sequence
            .motion(motionToken)
            .name(label)
            .zIndex(0.2)
            .moveBy(
                [
                    { v: { x: 0, y: 0 } },
                    { v: { x: 0, y: -0.2 }, duration: 2000, inEase: "easeInSine" },
                    { v: { x: 0, y: -0.175 }, duration: 1250, inEase: "easeInSine" },
                ],
                { gridUnits: true, delay: 2100, returnDuration: 500, ease: "easeOutSine" }
            )
            .rotateBy(15, { duration: 1000, delay: 2600, ease: "easeInOutBack", return: false })
            .rotateBy(-15, { duration: 1000, delay: 3100, ease: "easeInOutBack", return: false })
            .oscillate({
                period: 5000,
                waveform: "sine",
                delay: 5350,
                fadeOutDuration: 500,
                y: { amplitude: 0.025 * gridSize },
            })
            .persist();
    }

    return sequence;
}

/**
 * Helper function to add a single corner flame effect to the sequence.
 * @param {Sequence} sequence - The main animation sequence.
 * @param {object} token - The token token.
 * @param {string} id - The unique ID for the effect to manage persistence.
 * @param {number} xOffset - The x-offset for the flame position.
 * @param {number} yOffset - The y-offset for the flame position.
 * @param {number} smokeZIndex - The zIndex for the smoke effect.
 */
function _addCornerFlameEffects(token: Token, id: any, xOffset: any, yOffset: any, smokeZIndex: any) {
    let sequence = new Sequence();
    sequence
        .effect()
        .name(id)
        .atLocation(token, { offset: { x: xOffset, y: yOffset }, gridUnits: true, ignoreMotion: true })
        .file(closest("jb2a.impact.008.blue"))
        .filter("ColorMatrix", { hue: -65 })
        .scaleToObject(1)
        .zIndex(1)

        .effect()
        .name(id)
        .atLocation(token, { offset: { x: xOffset, y: yOffset }, gridUnits: true, ignoreMotion: true })
        .file(closest("jb2a.flames.01.blue"))
        .belowTokens()
        .filter("ColorMatrix", { hue: -65 })
        .scaleToObject(0.5)
        .scaleIn(0, 500, { ease: "easeOutCubic" })
        .randomizeMirrorX()
        .persist()

        .effect()
        .name(id)
        .delay(250)
        .atLocation(token, { offset: { x: xOffset, y: yOffset - 0.35 }, gridUnits: true, ignoreMotion: true })
        .file(closest("eskie.smoke.05.black"))
        .scaleToObject(0.8)
        .opacity(0.4)
        .tint("#6ff087")
        .fadeIn(500)
        .zIndex(smokeZIndex)
        .scaleIn(0, 500, { ease: "easeOutCubic" })
        .randomizeMirrorX()
        .persist();
    return sequence;
}

/**
 * Plays the Speak With Dead animation.
 * @param {object} token - The token token.
 * @param {object} config - Configuration options.
 * @param {string} config.id - A unique ID for the effect to manage persistence.
 */
async function play(token: Token, config: any = {}) {
    config = settingsOverride(config);
    const sequence = create(token, config);
    await preload(config);
    return sequence.play();
}

async function preload(config: any) {
    const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);
    const { sound } = mConfig;

    let files = [
        closest("jb2a.magic_signs.circle.02.necromancy.loop.blue"),
        closest("jb2a.magic_signs.circle.02.necromancy.loop.green"),
        closest("jb2a.particles.outward.blue.01.03"),
        closest("jb2a.detect_magic.circle.blue"),
        closest("eskie.attack.ranged.arrow.01.physical.heavy.purpleblack"),
        closest("jb2a.token_border.circle.static.blue.012"),
        closest("jb2a.spirit_guardians.blue.spirits"),
        closest("jb2a.magic_signs.rune.necromancy.complete.blue"),
        closest("jb2a.impact.008.blue"),
        closest("jb2a.flames.01.blue"),
        closest("eskie.smoke.05.black")
    ]
    if (sound.enable) files.push(closest(sound.file));

    return Sequencer.Preloader.preloadForClients(files, false);
}

/**
 * Stops the Speak With Dead animation and cleans up effects.
 * @param {object} token - The token token.
 * @param {object} config - Configuration options.
 * @param {string} config.id - A unique ID for the effect to manage persistence.
 */
async function stop(token: Token, config: any = {}) {
    const { id } = adapter.mergeObject(DEFAULT_CONFIG, config);
    const label = `${id} - ${token.id}`;
    return Promise.all([
        endEffectsAndMotions(token, label),
        Sequencer.EffectManager.endEffects({ name: label })
    ]);
}

export const speakWithDead = {
    create,
    play,
    stop,
    default_config: DEFAULT_CONFIG,
};

adapter.autorec.register("speakWithDead", "effect", "eskie.effect.speakWithDead", DEFAULT_CONFIG, "0.0.1", "Speak with Dead", { systems: ['dnd5e', 'pf2e'], systemNames: { pf2e: 'Talking Corpse' } });