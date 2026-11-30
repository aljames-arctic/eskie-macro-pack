//Last Updated: 8/17/2026
//Author: .eskie

// Change Token light?
let changeLight = true;
// Set Tile_Base File (USE THE FILE PATH, NOT THE DATABASE PATH)
let tileBase = "modules/eskie-effects/assets/Texture_Mask/Tile_Base/Smoke/Tile_Base_Smoke_01.webm";
// Set Effect File
let effect = "eskie.smoke.token_mask.01.blue";
// Effect Size Padding
let padding = 1;


let tileTag = `GhostWalk Tile ${token.document.id}`;
let bgMaskTag = `GhostWalk BG ${token.document.id}`;
let tokenMaskTag = `GhostWalk Mask ${token.document.id}`;

let thisMacro = game.macros.get(this.id).name;

let persistentMaskEffectName = `${thisMacro} ${token.document.name}`;
let ghostEffectName = `${token.document.name} Ghost Walk`;

let activeEffect = Sequencer.EffectManager.getEffects({name: ghostEffectName, object: token}).length > 0;

if (!activeEffect) {

  let tileUpdates = {
    "texture.src": tileBase,
    "alpha": 0,
    "hidden": false,
    "x": token.x - (canvas.grid.size * token.document.width * (padding - 1) / 2),
    "y": token.y - (canvas.grid.size * token.document.width * (padding - 1) / 2),
    "video": {
      autoplay: false,
      loop: false,
      volume: 0
    },
    "width": canvas.grid.size * (token.document.width * padding),
    "height": canvas.grid.size * (token.document.width * padding),
    "flags.tagger.tags": [tileTag]
  };

  let bgMaskUpdates = {
    "texture.src": tileBase,
    "alpha": 0,
    "hidden": false,
    "x": token.x - (canvas.grid.size * token.document.width * (padding - 1) / 2),
    "y": token.y - (canvas.grid.size * token.document.width * (padding - 1) / 2),
    "video": {
      autoplay: false,
      loop: false,
      volume: 0
    },
    "width": canvas.grid.size * (token.document.width * padding),
    "height": canvas.grid.size * (token.document.width * padding),
    "flags.tagger.tags": [bgMaskTag]
  };

  let tokenMaskUpdates = {
    "texture.src": token.document.texture.src,
    "alpha": 1,
    "hidden": false,
    "x": token.x,
    "y": token.y,
    "rotation": token.document.rotation,
    "width": canvas.grid.size * token.document.width,
    "height": canvas.grid.size * token.document.height,
    "texture.scaleX": token.document.texture.scaleX,
    "texture.scaleY": token.document.texture.scaleY,
    "flags.tagger.tags": [tokenMaskTag]
  };

  await new Sequence()

    .macro("Tile Editor", {createTile: true, updates: tileUpdates})

    .macro("Tile Editor", {createTile: true, updates: bgMaskUpdates})

    .macro("Tile Editor", {createTile: true, updates: tokenMaskUpdates})

  .play();

  await Sequencer.Helpers.wait(1000);

  let tile = Tagger.getByTag(tileTag)[0];
  let bgMask = Tagger.getByTag(bgMaskTag)[0];
  let effectMask = Tagger.getByTag(tokenMaskTag)[0];

  if (!tile || !bgMask || !effectMask) {

    console.error("Ghost Walk | Failed to find one or more mask tiles.", {tile, bgMask, effectMask});

    return;
  }

  let video = tile._object?.sourceElement;
  let bgVideo = bgMask._object?.sourceElement;

  if (video) {
    video.currentTime = 0;
  }

  if (bgVideo) {
    bgVideo.currentTime = 0;
  }

  await tokenAttacher.attachElementToToken(tile, token, true);
  await tokenAttacher.attachElementToToken(bgMask, token, true);
  await tokenAttacher.attachElementToToken(effectMask, token, true);

  new Sequence()

    .effect()
      .delay(350)
      .name(ghostEffectName)
      .file("jb2a.extras.tmfx.outflow.circle.01")
      .attachTo(token, {bindAlpha: false})
      .scaleToObject(1.45, {considerTokenScale: true})
      .randomRotation()
      .belowTokens()
      .opacity(0.45)
      .zIndex(1)
      .tint("#58feb0")
      .fadeIn(1500, {ease: "easeInSine"})
      .fadeOut(1500)
      .duration(5000)

    .wait(500)

    .effect()
      .name(persistentMaskEffectName)
      .file(canvas.scene.background.src)
      .atLocation({x: canvas.dimensions.width / 2, y: canvas.dimensions.height / 2})
      .size({width: canvas.scene.width / canvas.grid.size, height: canvas.scene.height / canvas.grid.size}, {gridUnits: true})
      .persist()
      .belowTokens()
      .mask(bgMask)
      .spriteOffset({x: -canvas.scene.background.offsetX, y: -canvas.scene.background.offsetY})

    .animation()
      .delay(250)
      .on(token)
      .opacity(0)

    .effect()
      .name(persistentMaskEffectName)
      .copySprite(token)
      .attachTo(token, {bindAlpha: false, bindVisibility: false, bindRotation: true})
      .scaleToObject(padding, {considerTokenScale: true})
      .spriteRotation(-token.document.rotation)
      .mask(tile)
      .persist()
      .zIndex(1)

    .effect()
      .delay(250)
      .name(ghostEffectName)
      .copySprite(token)
      .attachTo(token, {bindAlpha: false})
      .scaleToObject(1, {considerTokenScale: true})
      .opacity(0.65)
      .tint("#58feb0")
      .loopProperty("sprite", "position.x", {from: 0, to: 0.025, duration: 5000, gridUnits: true, pingPong: true, ease: "easeOutSine", delay: 3000})
      .loopProperty("sprite", "position.x", {from: 0, to: -0.025, duration: 5000, gridUnits: true, pingPong: true, ease: "easeInSine", delay: 3000})
      .loopProperty("sprite", "position.y", {from: 0, to: -0.03, duration: 2500, gridUnits: true, pingPong: true, delay: 3000})

      .filter("ColorMatrix", {saturate: -0.2, brightness: 1.2})

      .filter("Blur", {blurX: 0, blurY: 0.8})

      .fadeIn(1500, {ease: "easeInSine"})
      .fadeOut(1000)
      .persist()


    .wait(250)

    .thenDo(async () => {


      if (changeLight) {

        let light = {
          dim: 0,
          bright: 1,
          alpha: 0.25,
          luminosity: 0.55,
          color: "#58feb0",
          animation: {
            type: "torch",
            speed: 4,
            intensity: 5
          },
          attenuation: 0.85,
          contrast: 0,
          shadows: 0
        };

        await token.document.update({light});
      }

      await bgMask.update({alpha: 1});


      await tile.update({alpha: 1, "video.autoplay": true});

      if (video) {

        try {

          video.currentTime = 0;

          await video.play();

        } catch (err) {

          console.warn("Ghost Walk | Could not manually start mask video.", err);
        }
      }

      if (bgVideo) {

        try {

          bgVideo.currentTime = 0;

          await bgVideo.play();

        } catch (err) {

          console.warn("Ghost Walk | Could not manually start background mask video.", err);
        }
      }
    })

    .effect()
      .file(effect)
      .attachTo(token, {bindAlpha: false, bindVisibility: false, bindRotation: false})
      .mask(effectMask)
      .scaleToObject(padding)
      .zIndex(2)
      .filter("ColorMatrix", {hue: -50})
      .waitUntilFinished()

    .thenDo(async () => {

      try {

        await tile.update({alpha: 0});

      } catch (err) {

        console.warn("Ghost Walk | Could not hide tile.", err);
      }


      try {

        await bgMask.update({alpha: 0});

      } catch (err) {

        console.warn("Ghost Walk | Could not hide BG mask.", err);
      }


      try {

        await effectMask.update({alpha: 0});

      } catch (err) {

        console.warn("Ghost Walk | Could not hide token mask.", err);
      }

      await Sequencer.Helpers.wait(500);

      await Sequencer.EffectManager.endEffects({name: persistentMaskEffectName});

      await Sequencer.Helpers.wait(500);

      await new Sequence()

        .macro("Tile Editor", {tileId: tile.id, deleteTile: true, deleteAll: true})

        .macro("Tile Editor", {tileId: effectMask.id, deleteTile: true, deleteAll: true})

        .macro("Tile Editor", {tileId: bgMask.id, deleteTile: true, deleteAll: true})

      .play();

      await Sequencer.Helpers.wait(250);
    })

    .effect()
      .name(ghostEffectName)
      .file("jb2a.extras.tmfx.outflow.circle.01")
      .attachTo(token, {bindAlpha: false})
      .scaleToObject(1.45, {considerTokenScale: true})
      .randomRotation()
      .belowTokens()
      .opacity(0.45)
      .tint("#58feb0")
      .fadeIn(1500, {ease: "easeInSine"})
      .fadeOut(2000)
      .persist()
      .zIndex(1)
      .waitUntilFinished()

    .animation()
      .on(token)
      .fadeIn(1000)

    .thenDo(async () => {

      if (changeLight) {

        let light = {
          dim: 0,
          bright: 0
        };

        await token.document.update({light});
      }

      await Sequencer.EffectManager.endEffects({name: ghostEffectName, object: token});
    })


  .play();

} else {


  new Sequence()

    .animation()
      .on(token)
      .fadeIn(1000)

    .thenDo(async () => {

      if (changeLight) {

        let light = {
          dim: 0,
          bright: 0
        };

        await token.document.update({light});
      }

      await Sequencer.EffectManager.endEffects({name: ghostEffectName, object: token});

      await Sequencer.EffectManager.endEffects({name: persistentMaskEffectName});
    })


  .play();
}