---
name: discord-effect-converter
description: Instructions for converting legacy Discord animations into the modern modular format in src/animation/effects. Make sure to use this skill whenever you are asked to "update scripts in the new-submissions folder" or convert any Discord animation scripts.
compatibility: Foundry VTT V13+ / Sequencer 4.3.1+
---

# Discord Animation to Modular Format Conversion

When asked to update scripts in the `new-submissions` folder or to convert Discord animations to the modular format, execute the following transformations. You MUST reference the template files in the `references/` directory to understand the exact target structure:
- For standard or token animations, read `references/template_token.ts`. Save these as TypeScript (`.ts`) to `src/animation/effects/token/`, `target/`, or `on-target/`.
- For active effects, read `references/template_active_effect.ts`. Save these as TypeScript (`.ts`) to `src/animation/effects/active-effect/`.

> [!NOTE]
> If a legacy script utilizes a position or crosshair (`Sequencer.Crosshair.show` or `sequence.crosshair(...)`) to place effects at, it is considered a **template-driven** effect (unless it is a pure token movement/teleport or targeted projectile with waypoints). You MUST read `references/template_template.ts` to understand its unique structure. Save template-driven effects to `src/animation/effects/template/`.

## Code Style

*   **Apply Style Guide:** Ensure that all generated or updated code adheres strictly to the project's coding conventions. You MUST refer to the `style-guide` skill (located in `.agent/skills/style-guide/SKILL.md`) and apply its rules (e.g., 4-space indentation, semicolons, single quotes, 1TBS brace style, single-line if-statements, nullish coalescing `??` for defaults, standard logger) to the resulting module file.
*   **TypeScript Source:** All modular animation files in `src/animation/` MUST be written in TypeScript (`.ts`) using ambient types from `src/types/global.d.ts` (`Token`, `Tile`, `Actor`, `MeasuredTemplateDocument`, `Sequence`, `SoundConfig`, `AnimationEffectModule`, etc.) with zero `import type` statements and zero implicit `any`.

## General Transformations

*   **Modular Structure:** Encapsulate the animation logic within an `async function create(...)` function. This function MUST return a `Sequence` object (or `null` if cancelled/invalid).
*   **Root Exports:** The final module MUST export an object containing `create`, `play`, `stop`, and `default_config` at its root level. The `create` method is absolutely mandatory because the Automated Animations and Boss Loot FX integrations directly call `animation.create(token, config)`!
*   **Toggle Logic (Tagger):** Do NOT use `Tagger` to manage toggling features on/off inside the module's `create` function. The `create` function should solely generate the Sequence to turn the effect on. Use the `stop` function to end the effect. Never undo persistent visibility/opacity/effects inside `.thenDo()` within `create()`.
*   **Parameter Handling:**
    *   **Token & Active Effects:** Pass the casting token as `token` (or `source`).
        *   If the animation only affects a single target, pass it as `target`. Signature: `(token: Token, target: Token, config: MyConfig = {})`.
        *   If the animation affects multiple targets, pass them as an array `targetTokens`. Signature: `(token: Token, targetTokens: Token[], config: MyConfig = {})`.
        *   Pass configurations as `config`.
    *   **Template Effects:** Template effects only receive two arguments: `(token: Token, config: MyConfig = {})`. Target tokens MUST be extracted via `mConfig.targets?.length ? mConfig.targets : Array.from(game.user.targets)`.
*   **Template Positioning & Crosshairs Delegation (Bakana's Better Crosshairs):**
    *   NEVER embed manual Sequencer crosshair loops (`sequence.crosshair(...)`) or callbacks (`Sequencer.Crosshair.CALLBACKS.SHOW/PLACED/CANCEL`) or spawn manual `'... Crosshair'` visual effects. Crosshair reticles, shapes, and cursor tracking are handled exclusively by **Bakana's Better Crosshairs (BBC)**.
    *   Resolve coordinates via `templatelib.getPosition(template, cfg)` from `src/lib/templates.ts` (for single-placement template/movement effects) or clean declarative `await Sequencer.Crosshair.show(crosshairConfig)` (for multi-waypoint interactive flows like ricochet bounces). Always return `null` early if cancelled or missing.
*   **Multi-Target Timing:** When iterating over multiple targets with a delay (e.g., waiting 2 seconds before striking each), do NOT chain `.wait()` sequentially on the main sequence. You MUST create a new isolated Sequence for each target (`const targetSeq = new Sequence().wait(1000)`) and add it to the main sequence using `sequence.addSequence(targetSeq)`. This prevents cumulative, compounding delays.
*   **File Relocation:** Place the newly converted `.ts` file under `src/animation/effects/<category>/` (or `src/animation/summon/` for summons) and remove/exclude any staging submission folder from final commits.
*   **Module Integration:** Update `src/animation/effects/index.ts` (and any category barrel `index.ts`) to import and export the new modular animation, register its Auto-Recognition entry via `adapter.autorec.register(...)`, and add its localized label key to `lang/en.json` under `EMP.effects`.
*   **Standalone Macro Parity:** Create a matching standalone `.js` macro in `src/standalone-macros/` and register it alphabetically in `KNOWN_STANDALONE_MACROS` in `src/lib/standalone-macros.ts`.
*   **Variable Renaming:** Rename global variables like `targets` to `target` (for single-target) or `targetTokens` (for multi-target) to fit the modular function signature.
*   **Image Path Conversion:** You MUST wrap EVERY argument passed to `.file(...)` with the `closest(...)` function, regardless of whether it is an image, video, http link, or Sequencer database path. For example, `.file('https://i.imgur.com/image.png')` MUST become `.file(closest('https://i.imgur.com/image.png'))`. Make sure to import `closest` from `../../../lib/filemanager.js` (adjusting the relative path as necessary).
*   **Effect Comments:** Add descriptive comments explaining the visual or functional purpose of each effect or sequence chunk.
*   **Standard Configuration Pattern:**
    *   Every animation MUST have a global `const DEFAULT_CONFIG` object defined at the top level of the file (with a matching exported TypeScript config interface).
    *   If a legacy script has a local `default_config` (inside `create` or `play`), you MUST move it to the global namespace as `DEFAULT_CONFIG`.
    *   This `DEFAULT_CONFIG` MUST be exported as `default_config` in the root export object of every animation module.
    *   **Exclusion**: Index or collection files (`index.ts`) that only group and re-export other animations do NOT need to define or export a `default_config` of their own.
    *   If the export object contains nested API objects (e.g., `cast`, `target`), ensure `default_config` is present in those as well if they utilize it.
    *   Inside `create`, `play`, and `stop`, use `adapter.mergeObject(DEFAULT_CONFIG, config)` (imported from `../../../adapters/index.js`) for safe, non-inplace configuration management.
    *   Example: `const mConfig = adapter.mergeObject(DEFAULT_CONFIG, config);`
*   **Helper Functions:** Extract complex sequences of effects into smaller, logically grouped helper functions (e.g., `_castSpellEffects(sequence, token)`).
*   **Sound Configuration Pattern (Default Addition):**
    *   EVERY converted or new animation MUST include a `sound` section in `DEFAULT_CONFIG` by default (even if currently unconfigured), ready for user and GM audio customization.
    *   Import `{ applySound, DEFAULT_SOUND_CONFIG }` from `'../../utils/sound.js'` (adjusting the relative path as necessary).
    *   In `DEFAULT_CONFIG`, include a default sound section using `DEFAULT_SOUND_CONFIG` (do NOT redundantly re-specify `enable: false` or `file: ''` when spreading `DEFAULT_SOUND_CONFIG`):
        ```typescript
        sound: { ...DEFAULT_SOUND_CONFIG }
        ```
    *   **Standard Sound Properties Contract**:
        1. `enable` (boolean): Canonical boolean flag (`true`/`false`). Never use `enabled`.
        2. `file` (string): Sequencer database key or audio file path.
        3. `delay` (number): Start delay in ms.
        4. `volume` (number): Playback volume (0.0 to 1.0, default 0.5).
        5. `fadeIn` (number): Audio fade-in duration in ms.
        6. `fadeOut` (number): Audio fade-out duration in ms.
        7. `startTime` / `endTime` / `timeRange`: Audio timestamp clipping in ms.
        8. `repeats`: Repeat count or `[count, delayMin, delayMax]`.
    *   **Existing Sound Paths vs Unconfigured Animations**:
        *   If the legacy script already had established sound effects, populate the `file` path, set `enable: true`, and preserve volume/delay. If multiple sounds are warranted (e.g. `intro` / `outro` or `charge` / `impact`), define named sub-objects or an array in `sound`.
        *   If the legacy script did NOT have sound effects, do NOT recommend or invent specific sounds. Simply provide `sound: { ...DEFAULT_SOUND_CONFIG }`.
    *   **Apply Sound via Sequence Helper**:
        *   Pass the sequence and sound config directly into `applySound`:
            ```typescript
            applySound(sequence, sound);
            ```
        *   For multi-sound animations, pass the corresponding sound sub-object at the appropriate point in the sequence: `applySound(sequence, sound.charge);`.
    *   **Settings Override**:
        *   Import `{ settingsOverride }` from `'../../../lib/settings.js'` and call `config = settingsOverride(config);` at the start of `create` (and `play`, if it merges config) so global audio settings override disabled sounds.

## Sequencer `.motion()` Translation Guidance (Sequencer 4.3.1+)

Translate token, tile, and drawing physical animations directly to `sequence.motion(placeable)` **during initial conversion** so we never have to revisit converted modules later to migrate them off `.effect().copySprite()`.

### When to Use `sequence.motion(...)` (Translate Immediately)

Convert the legacy pattern to `.motion()` whenever a script moves, rotates, scales, fades, tints, oscillates, or shakes a live `Token`, `Tile`, or `Drawing` directly:

| Legacy `.effect()` / `.animation()` Pattern | Translate Directly To `sequence.motion(...)` |
| :--- | :--- |
| `.animation().on(token).opacity(0)` + `.effect().copySprite(token).animateProperty('spriteContainer', 'position.x/y', ...)` + `.opacity(1)` | `sequence.motion(motionToken).moveBy(...)` (token stays visible; attached effects track it automatically) |
| Windup → hold → lunge → recover melee/recoil choreography | `.moveBy([{ v: { x: 0, y: 0 } }, { v: windup, duration, inEase, hold }, { v: lunge, duration, inEase }, { v: { x: 0, y: 0 }, duration, inEase }], { return: false })` |
| Knockback, pull, or recoil along the attacker↔target axis | `.moveBy(dist, { awayFrom: source, gridUnits: true, duration, ease, returnDuration, easeOut })` (or `{ x, y }` pixel delta) |
| Parabolic leap, dive, or boost jump followed by `.teleportTo(dest)` | Parallel horizontal `.moveBy(computeCenterDelta(token, dest), { duration, ease, return: false })` + vertical arc keyframe `.moveBy([...], { gridUnits: true, return: false })` + `.persistUntilUpdate()` + `.wait(duration)` + `.animation().on(token).teleportTo(dest, { relativeToCenter: true })` |
| Prone tilt, weapon swing turn, dodge lean, or spin | `.rotateBy(deg, { duration, ease, returnDuration?, easeOut? })` or `.rotateTo(...)` |
| Scale pop, enlarge/reduce visual growth, bounce squash | `.scaleTo(...)` / `.scaleBy(...)` |
| Continuous hover, float, fly, levitate, drunk sway, emote bob (`loopProperty(..., { pingPong: true })`) | `.oscillate({ period: 2 * pingPongDuration, waveform: 'sine' \| 'triangle' \| 'square', y: { amplitude, phase: 1.5 * Math.PI } })` (with `.persist()` for ongoing states) |
| Hit shudder, explosion shake, shock jitter, roar vibration | `.noise({ strength: px \| { x, y }, frequency: ms, duration: ms, rotationStrength?, fadeOutDuration? })` (or `strengthScaledToObject`) |
| Simple token fade or solid tint flash without PIXI filters | `.fadeTo(...)` / `.fadeBy(...)` / `.tintTo(color, { duration, ... })` |

### When to KEEP `.effect().copySprite(...)` (Do NOT Force `.motion()`)

Keep an effect layer on `.effect().copySprite(target)` (with `.spriteRotation(-adapter.getTokenRotation(target))`) whenever it requires capabilities that `MotionSection` intentionally does not provide:

1. **PIXI Filters on the Sprite**: `Glow`, `Blur`, `ColorMatrix` (desaturation, silhouettes, hue shifts, brightness dimming), `Outline`, `Bevel`, etc.
2. **Ground Shadows Beneath Moving/Flying/Leaping Tokens**: Keep the dark blurred shadow on `.effect().copySprite(token)` with `.belowTokens()` and pass `{ ignoreMotion: true }` on `.atLocation(token, { ignoreMotion: true })` (and on departure ground decals) so the shadow stays anchored on the ground rather than lifting with the token's motion delta.
3. **Multiple Clones, Afterimages, or Ghost Splits**: Mirror Image duplicates, Sandevistan afterimages, dash trails, or overlays where multiple copies of the token appear simultaneously.
4. **Polygon / Texture Masks**: `.mask()` dissolves and shatter/burn/tear effects (`eskie.mask.*`).

### Mandatory `.motion()` Conversion Contracts & Normalization

Apply these rules both when translating legacy `.copySprite()` scripts AND when adapting newer Discord scripts that already call `.motion()`:

1. **Concrete Placeable Guard (Trap-Proxy & Region Safety)**:
   - Import `{ resolveMotionTarget, computeCenterDelta, endEffectsAndMotions }` from `../../utils/motion.js`.
   - Always normalize targets via `const motionToken = resolveMotionTarget(token);` and wrap the motion section in `if (motionToken) { sequence.motion(motionToken)... }`. Never pass unguarded targets or synthetic trap proxies directly to `sequence.motion()`.
   - Always use `sequence.motion(motionToken)` rather than `.motion().on(token)` or deprecated `.animation().on(token).motion(...)`.
2. **Center-Invariant Coordinates (`moveBy` over Literal `moveTo`)**:
   - Sequencer's `.moveTo({ x, y })` treats literal `{ x, y }` coordinates as **top-left** document coordinates! Legacy/Discord scripts often write `.moveTo({ x: position.x - canvas.grid.size / 2, ... })` which breaks for Large/Huge tokens (`width > 1`).
   - Always convert literal coordinate `.moveTo(...)` calls into center-invariant `.moveBy(computeCenterDelta(token, destCenter), opts)` or relative `.moveBy({ x, y }, { gridUnits: true, ... })` / `.moveBy(dist, { awayFrom / towards, gridUnits: true, ... })`.
3. **Default `return: true` & Parallel Stacking**:
   - Every track defaults to `return: true` (animate out, then return to rest). Set `return: false` explicitly when holding at the destination or using keyframes that already return to `{ x: 0, y: 0 }`. Never combine `return: false` with `returnDuration` or `returnValues`.
   - Calling the same track method twice on one `.motion()` runs both in **parallel (additive)** — ideal for combining horizontal travel + vertical parabolic bounce, or stacking two `.noise()` layers, but NEVER for sequential stages (use a keyframe array `[{ v: ... }, ...]` for sequential stages).
   - Single-target tracks MUST specify a positive `duration > 0`. Keyframe arrays MUST specify either a track-level `duration` OR a positive per-key `duration` on every keyframe after index `0` (never both, and never on index `0`).
4. **No `.rotateTowards()` on Motion**:
   - `MotionSection` only supports `.rotateTo()` and `.rotateBy()`. Keep `.rotateTowards()` exclusively on `.effect()`.
5. **`.oscillate()` & `.noise()` Validation**:
   - `.oscillate()` requires `period > 0`, `waveform` (`'sine' | 'triangle' | 'square'`), at least one axis (`x`/`y`/`rotation`/`scale`/`alpha`), non-negative `phase >= 0` (use `1.5 * Math.PI` instead of `-Math.PI / 2`), and XOR(`amplitude`, `strengthScaledToObject`) on `x`/`y`.
   - `.noise()` requires `frequency > 0`, XOR(`strength`, `strengthScaledToObject`), and **must NOT pass `gridUnits`**.
6. **Persistence, DB Handoff (`.persistUntilUpdate()`), and `stop()` Cleanup**:
   - **Indefinite persistent motions (`.persist()`)**: Give the motion the same `.name(label)` as companion persistent effects and clean up in `stop()` via `await endEffectsAndMotions(token, label)` (because `Sequencer.EffectManager.endEffects()` does NOT end motions!).
   - **Visual travel before DB `teleportTo` / `rotate` (`.persistUntilUpdate()`)**:
     - Every track in a `.persistUntilUpdate()` motion MUST set `return: false`.
     - **NEVER** call `.waitUntilFinished()` on a `.persist()` or `.persistUntilUpdate()` section (it deadlocks!). Use `.wait(outwardDuration)` before `.animation().on(token).teleportTo(...)`.
     - **No-Op Update Guard**: Only attach `.persistUntilUpdate()` (and perform `teleportTo`) when the destination actually changes the token's document `x`, `y`, or `rotation` (e.g., `const dist = Math.hypot(delta.x, delta.y); if (dist >= 1)` or snapped coordinate comparison), otherwise Foundry emits no `updateToken` hook and the motion remains stuck indefinitely.

## API Updates

Ensure the script uses the latest Foundry VTT API patterns:

*   Replace `target.data.name` with `target.name`.
*   Replace `target.document.data.width` with `target.document.width`.
*   Delegate canvas/geometry math to `adapter`: `adapter.getGridSize()`, `adapter.getSceneDimensions()`, `adapter.getSceneCenter()`, `adapter.getSceneBackground(canvas.scene)`, `adapter.getCenter(target)`, `adapter.getTokenRotation(token)`, `adapter.getTokenDimensions(token)`, `adapter.getDistance(a, b)`.
*   Replace `warpgate.crosshairs.show` with `templatelib.getPosition(...)` or `Sequencer.Crosshair.show(...)` (never attach manual crosshair callbacks).
*   Change the `t` property in crosshairs configuration from `'line'` to `'ray'` for valid measured template types.
*   Replace deprecated `.from()` methods with `.copySprite()`.
*   **`scaleToObject` Convention:** Every `.scaleToObject(...)` call MUST include `{ considerTokenScale: true }` as its options argument when matching token scale (e.g. `.scaleToObject(1, { considerTokenScale: true })`). Never pass `token.document.texture.scaleX` as the scale value — this is already accounted for by `considerTokenScale`.
*   Replace `warpgate.buttonDialog(buttonData)` with `adapter.buttonDialog(buttonData)`. When converting, **replace any numeric `value` fields with descriptive string identifiers** that reflect the semantic meaning of that choice (e.g., `{ label: 'Hybrid Form', value: 'hybrid' }`). Since `DialogV2` always returns strings, this also eliminates any type-mismatch issues.

## Bug Fixes

*   Use `adapter.getSceneBackground(canvas.scene)` to safely resolve background textures across Foundry V13 Scenes and V14+ Levels.
*   Counter-rotate every `.copySprite(token)` effect with `.spriteRotation(-adapter.getTokenRotation(token))` so rotated tokens are not double-rotated.

## Attribution

*   **Original Author:** Include a comment at the top of the file crediting the original author of the animation.
*   **Updater:** Add a comment at the top of the file crediting `bakanabaka` as the author of the modular conversion.
*   **README Credits:** Check if the original author is already listed in the `README.md` under "Animation Contributors". If they are a new contributor, you MUST add their name to the list in alphabetical order (if possible, or at the bottom if not).

