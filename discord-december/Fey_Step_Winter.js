//Last Updated: 12/12/2025
//Author: .eskie

let targets = Array.from(game.user.targets);

//Set Tile_Base Files (USE THE FILE PATH, NOT THE DATABASE PATH)
let tileBaseOut = "modules/eskie-effects/assets/Texture_Mask/Tile_Base/Flower/Tile_Base_Flower_01.webm";
let tileBaseIn = "modules/eskie-effects/assets/Texture_Mask/Tile_Base/Flower/Tile_Base_Flower_01_Reversed.webm";

//Set Effect Files
let effectOut = "eskie.nature.flower.token_mask.01.white";
let effectIn = "eskie.nature.flower.token_mask.01_reversed.white";

//Effect Size Padding;
let padding = 1;

let tileTagOut = `Fey Step Out Tile ${token.document.id}`;
let tileTagIn = `Fey Step In Tile ${token.document.id}`;

let bgMaskTagOut = `Fey Step Out BG ${token.document.id}`;
let bgMaskTagIn = `Fey Step In BG ${token.document.id}`;

let tokenMaskTagOut = `Fey Step Out ${token.document.id}`;
let tokenMaskTagIn = `Fey Step In ${token.document.id}`;

var thisMacro = `${game.macros.get(this.id).name}`;

//Execute Crosshair
let position = await Sequencer.Crosshair.show(
  {
    t: "circle",
    distance: (token.document.width * token.document.texture.scaleX) * 2.5,
    snap: { position: (token.document.width % 2 === 0 ? 240 : 1) },
    gridHighlight: false,
    borderAlpha: 0,
  },
  {
    [Sequencer.Crosshair.CALLBACKS.SHOW]: (crosshair) => {

      new Sequence()

        .wait(50)

        .effect()
          .name(`${token.document.name} Fey Step Crosshair`)
          .copySprite(token)
          .attachTo(crosshair)
          .scaleToObject(1)
          .filter("ColorMatrix", { saturate: -1 })
          .filter("Glow", { color: 0xFFffff, distance: 3, knockout: true })
          .locally()
          .persist()

        .effect()
          .name(`${token.document.name} Fey Step Crosshair`)
          .copySprite(token)
          .attachTo(crosshair)
          .scaleToObject(1)
          .opacity(0.5)
          .filter("ColorMatrix", { saturate: -1 })
          .locally()
          .persist()

        .wait(50)

        .effect()
          .name(`${token.document.name} Fey Step Crosshair`)
          .file(`eskie.crosshair.line.generic_01.white`)
          .attachTo(token)
          .stretchTo(crosshair, { attachTo: true })
          .opacity(0.8)
          .locally()
          .persist()

        .play();
    },
  },
  {
    [Sequencer.Crosshair.CALLBACKS.PLACED]: (crosshair) => {
      Sequencer.EffectManager.endEffects({
        name: `${token.document.name} Fey Step Crosshair`,
      });
    },
  },
  {
    [Sequencer.Crosshair.CALLBACKS.CANCEL]: (crosshair) => {
      Sequencer.EffectManager.endEffects({
        name: `${token.document.name} Fey Step Crosshair`,
      });
      return;
    },
  },
)

//------------------------------------------
//Define Tiles
//------------------------------------------

//Tile Updates Out
let tileUpdatesOut = {
  "texture.src": tileBaseOut,
  "alpha": 0,
  "hidden": false,
    "x": token.center.x,
  "y": token.center.y,
  "video": {
    autoplay: false,
    loop: false,
    volume: 0
  },
  "width": canvas.grid.size * (token.document.width * padding),
  "height": canvas.grid.size * (token.document.width * padding),
  "flags.tagger.tags": [tileTagOut],
};

//Tile Updates In
let tileUpdatesIn = {
  "texture.src": tileBaseIn,
  "alpha": 0,
  "hidden": false,
    "x": position.x ,
  "y": position.y ,
  "video": {
    autoplay: false,
    loop: false,
    volume: 0
  },
  "width": canvas.grid.size * (token.document.width * padding),
  "height": canvas.grid.size * (token.document.width * padding),
  "flags.tagger.tags": [tileTagIn],
};

//Background Mask Tile Updates Out
let bgMaskUpdatesOut = {
  "texture.src": tileBaseOut,
  "alpha": 0,
  "hidden": false,
  "x": token.center.x,
  "y": token.center.y,
  "video": {
    autoplay: false,
    loop: false,
    volume: 0
  },
  "width": canvas.grid.size * (token.document.width * padding),
  "height": canvas.grid.size * (token.document.width * padding),
  "flags.tagger.tags": [bgMaskTagOut],
};

//Background Mask Tile Updates In
let bgMaskUpdatesIn = {
  "texture.src": tileBaseIn,
  "alpha": 0,
  "hidden": false,
    "x": position.x,
  "y": position.y,
  "video": {
    autoplay: false,
    loop: false,
    volume: 0
  },
  "width": canvas.grid.size * (token.document.width * padding),
  "height": canvas.grid.size * (token.document.height * padding),
  "flags.tagger.tags": [bgMaskTagIn],
};

//Token Mask Tile Updates Out
let tokenMaskUpdatesOut = {
  "texture.src": token.document.texture.src,
  "alpha": 1,
  "hidden": false,
 "x": token.center.x,
  "y": token.center.y,
  "rotation": token.document.rotation,
  "width": canvas.grid.size * token.document.width,
  "height": canvas.grid.size * token.document.height,
  "texture.scaleX": token.document.texture.scaleX,
  "texture.scaleY": token.document.texture.scaleY,
  "flags.tagger.tags": [tokenMaskTagOut],
};

//Token Mask Tile Updates In
let tokenMaskUpdatesIn = {
  "texture.src": token.document.texture.src,
  "alpha": 0,
  "hidden": false,
    "x": position.x ,
  "y": position.y ,
  "rotation": token.document.rotation,
  "width": canvas.grid.size * token.document.width,
  "height": canvas.grid.size * token.document.height,
  "texture.scaleX": token.document.texture.scaleX,
  "texture.scaleY": token.document.texture.scaleY,
  "flags.tagger.tags": [tokenMaskTagIn],
};

//Call Create Tile Macro and hide its creation (Teleport Out)
await new Sequence()

  .macro("Tile Editor", { createTile: true, updates: tileUpdatesOut })
  .macro("Tile Editor", { createTile: true, updates: bgMaskUpdatesOut })
  .macro("Tile Editor", { createTile: true, updates: tokenMaskUpdatesOut })

.play();

await Sequencer.Helpers.wait(1000);

let tileOut = Tagger.getByTag(tileTagOut)[0];
let videoOut = tileOut._object.sourceElement;
let bgMaskOut = Tagger.getByTag(bgMaskTagOut)[0];
let bgVideoOut = bgMaskOut._object.sourceElement;
let effectMaskOut = Tagger.getByTag(tokenMaskTagOut)[0];

videoOut.currentTime = 0;
bgVideoOut.currentTime = 0;

//Teleport Out Sequence

await new Sequence()

  .effect()
  .file("eskie.casting.nature.02.center.one_shot.white")
  .atLocation(token,{bindAlpha:false})
  .scaleToObject(1.5)
  .zIndex(3)
  
  .effect()
    .name(`${thisMacro} ${token.document.name}`)
    .file(canvas.scene.background.src)
    .atLocation({x:(canvas.dimensions.width)/2,y:(canvas.dimensions.height)/2})
    .size({width:canvas.scene.width/canvas.grid.size, height:canvas.scene.height/canvas.grid.size}, {gridUnits: true})
    .persist()
    .belowTokens()
    .mask(bgMaskOut)
    .spriteOffset({x:-canvas.scene.background.offsetX,y:-canvas.scene.background.offsetY})
    .syncGroup(`${thisMacro} ${token.document.name}`)
  
  .animation()
    .delay(250)
    .on(token)
    .opacity(0)
    .hide()
  
  .effect()
    .name(`${thisMacro} ${token.document.name}`)
    .copySprite(token)
    .attachTo(token, {bindAlpha: false, bindVisibility: false, bindRotation: true})
    .scaleToObject(1, {considerTokenScale:true})
    .spriteRotation(-token.document.rotation)
    .mask(tileOut)
    .persist()
    .syncGroup(`${thisMacro} ${token.document.name}`)
  
  .wait(250)
  
  .thenDo(async function(){
    
      bgMaskOut.update({
        alpha: 1,
      });
      
      tileOut.update({
        alpha: 1,
        video: {
        autoplay: true,
      }
      });
    
    })

  .effect()
    .name(`${thisMacro} ${token.document.name}`)
    .file("jb2a.aura_themed.01.orbit.loop.cold.01.blue")
    .atLocation(token, {bindAlpha: false, bindVisibility: false, bindRotation: true})
    .scaleToObject(3.5)
    .belowTokens()
    .zIndex(1)
    .fadeIn(500)
    .scaleIn(0, 2500, {ease:"easeOutCubic"})
    .fadeOut(2500)
    .duration(4250)

  .effect()
    .file("eskie.nature.flower.particle.01.white")
    .attachTo(token, {bindAlpha: false, bindVisibility: false, bindRotation: true})
    .scaleToObject(1.3)
    .duration(3000)
    .fadeIn(500)
    .fadeOut(1500)
    .filter("ColorMatrix", { hue: 150 })
    .zIndex(2)

  .effect()
    .delay(2500)
    .name(`${thisMacro} ${token.document.name}`)
    .file("jb2a.misty_step.02.blue")
    .atLocation(token, {bindAlpha: false, bindVisibility: false, bindRotation: true})
    .scaleToObject(1.5)
    .startTime(2000)
    .filter("ColorMatrix", { saturate:-0.75, brightness:1.5 })
    .zIndex(3)

  .effect()
    .delay(2500)
    .name(`${thisMacro} ${token.document.name}`)
    .file("eskie.smoke.07.white")
    .atLocation(token, {bindAlpha: false, bindVisibility: false, bindRotation: true})
    .scaleToObject(3.5)
    .belowTokens()
    .opacity(0.5)

  .effect()
    .delay(2500)
    .file("jb2a.impact.frost.blue.01")
    .atLocation(token)
    .size(2.75, {gridUnits:true})
    .belowTokens()
    .opacity(0.5)

  .thenDo(function(){

    for (let i = 0; i <= targets.length-1; i++) {

      new Sequence()

        .effect()
          .delay(2500)
          .file("jb2a.toll_the_dead.blue.skull_smoke")
          .attachTo(targets[i])
          .scaleToObject(1.5)
          .filter("ColorMatrix", { saturate:-0.75, brightness:1.5 })

        .effect()
          .delay(2500)
          .copySprite(targets[i])
          .attachTo(targets[i])
          .scaleToObject(1,{considerTokenScale:true})
          .loopProperty("sprite", "position.x", { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true})
          .opacity(0.5)
          .duration(1000)
          .fadeOut(250)

        .play()
    
    }
  })

  .effect()
    .name(`${thisMacro} ${token.document.name}`)
    .file(effectOut)
    .attachTo(token, {bindAlpha: false, bindVisibility: false, bindRotation: false})
    .mask(effectMaskOut)
    .scaleToObject(padding)
    .zIndex(1)
    .startTime(10)
    .syncGroup(`${thisMacro} ${token.document.name}`)
    .filter("ColorMatrix", { hue: 150 })
    .waitUntilFinished(-250)
  
  .thenDo(async function(){

      //Hide tiles first, but keep them alive
      tileOut.update({
        alpha: 0,
      });

      bgMaskOut.update({
        alpha: 0,
      });

      effectMaskOut.update({
        alpha: 0,
      });

      await Sequencer.Helpers.wait(500);
    
      await new Sequence()
        
        .animation()
          .on(token)
          .teleportTo(position, {relativeToCenter: true})

      .play();

      await Sequencer.EffectManager.endEffects({
        name: `${thisMacro} ${token.document.name}`
      });

      await Sequencer.Helpers.wait(500);

      await new Sequence()
      
        .macro("Tile Editor", {tileId: tileOut.id, deleteTile: true, deleteAll: true})
        
        .macro("Tile Editor", {tileId: effectMaskOut.id, deleteTile: true, deleteAll: true})
        
        .macro("Tile Editor", {tileId: bgMaskOut.id, deleteTile: true, deleteAll: true})

      .play()
   
  })

.play()


//Call Create Tile Macro and hide its creation (Teleport In)
await new Sequence()

  .macro("Tile Editor", { createTile: true, updates: tileUpdatesIn })
  .macro("Tile Editor", { createTile: true, updates: bgMaskUpdatesIn })
  .macro("Tile Editor", { createTile: true, updates: tokenMaskUpdatesIn })

.play();

await Sequencer.Helpers.wait(250);

let tileIn = Tagger.getByTag(tileTagIn)[0];
let videoIn = tileIn._object.sourceElement;
let bgMaskIn = Tagger.getByTag(bgMaskTagIn)[0];
let bgVideoIn = bgMaskIn._object.sourceElement;
let effectMaskIn = Tagger.getByTag(tokenMaskTagIn)[0];

videoIn.currentTime = 0;
bgVideoIn.currentTime = 5;

console.log(bgMaskIn)

//Teleport In Sequence

await new Sequence()

  .effect()
    .name(`${thisMacro} ${token.document.name}`)
    .file(canvas.scene.background.src)
    .atLocation({x:(canvas.dimensions.width)/2,y:(canvas.dimensions.height)/2})
    .size({width:canvas.scene.width/canvas.grid.size, height:canvas.scene.height/canvas.grid.size}, {gridUnits: true})
    .persist()
    .belowTokens()
    .mask(bgMaskIn)
    .spriteOffset({x:-canvas.scene.background.offsetX,y:-canvas.scene.background.offsetY})
    .syncGroup(`${thisMacro} ${token.document.name}`)

  /*.animation()
    .delay(250)
    .on(token)
    .opacity(0)
    .hide()*/
  
  .effect()
    .name(`${thisMacro} ${token.document.name}`)
    .copySprite(token)
    .attachTo(token, {bindAlpha: false, bindVisibility: false, bindRotation: true})
    .scaleToObject(1, {considerTokenScale:true})
    .spriteRotation(-token.document.rotation)
    .mask(tileIn)
    .persist()
    .syncGroup(`${thisMacro} ${token.document.name}`)

  .wait(250)
  
  .thenDo(async function(){

    console.log(tileIn)
    
      bgMaskIn.update({
        alpha: 1,
      });
      
      tileIn.update({
        alpha: 1,
        video: {
        autoplay: true,
      }
      });

      effectMaskIn.update({
        alpha: 1,
      });
    
    })

  .effect()
    .delay(500)
    .name(`${thisMacro} ${token.document.name}`)
    .file("jb2a.misty_step.02.blue")
    .atLocation(token, {bindAlpha: false, bindVisibility: false, bindRotation: true})
    .scaleToObject(1.5)
    .startTime(2000)
    .filter("ColorMatrix", { saturate:-0.75, brightness:1.5 })
    .zIndex(3)

  .effect()
    .delay(500)
    .file("eskie.nature.flower.particle.01.white")
    .attachTo(token, {bindAlpha: false, bindVisibility: false, bindRotation: true})
    .scaleToObject(1.3)
    .duration(3000)
    .fadeIn(500)
    .fadeOut(1500)
    .filter("ColorMatrix", { hue: 150 })
    .zIndex(2)
  
  .effect()
    .delay(500)
    .name(`${thisMacro} ${token.document.name}`)
    .file("jb2a.aura_themed.01.orbit.loop.cold.01.blue")
    .atLocation(token, {bindAlpha: false, bindVisibility: false, bindRotation: true})
    .scaleToObject(3.5)
    .belowTokens()
    .zIndex(1)
    .fadeIn(500)
    .scaleIn(0, 2500, {ease:"easeOutCubic"})
    .fadeOut(2500)
    .duration(4250)
      
  .effect()
    .name(`${thisMacro} ${token.document.name}`)
    .file(effectIn)
    .attachTo(token, {bindAlpha: false, bindVisibility: false, bindRotation: false})
    .mask(effectMaskIn)
    .scaleToObject(padding)
    .zIndex(1)
    .startTime(10)
    .syncGroup(`${thisMacro} ${token.document.name}`)
    //.filter("ColorMatrix", { hue: 150 })
    .waitUntilFinished()
  
  .thenDo(async function(){

      //Hide tiles first, but keep them alive
      tileIn.update({
        alpha: 0,
      });

      bgMaskIn.update({
        alpha: 0,
      });

      effectMaskIn.update({
        alpha: 0,
      });

      await new Sequence()
      
        .animation()
          .on(token)
          .show()
          .opacity(1)

      .play();

      await Sequencer.EffectManager.endEffects({
        name: `${thisMacro} ${token.document.name}`
      });

      await Sequencer.Helpers.wait(500);

      await new Sequence()
      
        .macro("Tile Editor", {tileId: tileIn.id, deleteTile: true, deleteAll: true})
        
        .macro("Tile Editor", {tileId: effectMaskIn.id, deleteTile: true, deleteAll: true})
        
        .macro("Tile Editor", {tileId: bgMaskIn.id, deleteTile: true, deleteAll: true})
        
      .play()
    
  })

.play()