//Last Updated: 12/12/2025
//Author: .eskie

//Set Tile Img File path (You must input your own image for the macro to work)
let tileImg = ""
//Set Tile Dimensions (Grid Squares)
let tileWidth = 25;
let tileHeight = 4;

//Define Tile Tag (best to include Token ID in the tag)
let tileTag = `Moonlight Bridge ${token.document.id}`
//Define Effect Name
let effectName = `Moonlight Bridge ${token.document.id}`

let activeEffect = Sequencer.EffectManager.getEffects({ name: `${effectName}`}).length > 0;

if (!activeEffect) {

  const position = await Sequencer.Crosshair.show(
    {
      t: "circle",
      distance: 2.5,
      icon: this.img,
      borderAlpha:0, 
      snap: {
      position: 2,

      },
    },
    {
      show: function (crosshair) {

        new Sequence()

        .wait(50)

        .effect()
        .name(`Moonlight Bridge Crosshair`)
        .file(tileImg)
        .attachTo(crosshair)
        .size({width: tileWidth, height: tileHeight}, {gridUnits:true})
        .belowTokens()
        .filter("ColorMatrix", { saturate:-1})
        .opacity(0.45)
        .locally()
        .persist()

        .play();
      },

      placed: function (crosshair) {
        Sequencer.EffectManager.endEffects({ name: `Moonlight Bridge Crosshair` });
      },

      cancel: function (crosshair) {
        Sequencer.EffectManager.endEffects({ name: `Moonlight Bridge Crosshair`});
      }
    }
  );

  console.log(position)

  if (!position) return;

  //Tile Updates
  let tileUpdates = {
    "texture.src":tileImg, 
    "alpha":0,
    "hidden": false,
    "x": position.x,
    "y": position.y,
    "width": canvas.grid.size*tileWidth,
    "height": canvas.grid.size*tileHeight,
    "rotation": position.rotation, 
    "flags.tagger.tags": [tileTag],    
  };

  await new Sequence()

  .macro("Tile Editor", {createTile: true, updates: tileUpdates})


  .play()

      await Sequencer.Helpers.wait(1000);
      
      let tile = Tagger.getByTag(tileTag)[0];

  new Sequence()

    .effect()
      .file("eskie.casting.divine.02.side.one_shot.white")
      .attachTo(token)
      .rotateTowards(position)
      .scaleToObject(1.75)
      .spriteOffset({x:-0.45*token.document.width}, {gridUnits:true})
      .waitUntilFinished(-850)

    .effect()
      .file("eskie.environment.lighting.god_ray.01.purple")
      .atLocation(tile)
      .scaleToObject(1.15, {uniform:true})
      .aboveLighting()
      .spriteOffset({y:-(tileWidth/10)}, {gridUnits:true})
      .fadeIn(1000)
      .fadeOut(1000)
      .duration(3000)
      .filter("ColorMatrix", {saturate:-0.25, hue:35})

    .wait(250)

    .animation()
      .delay(100)
      .on(tile)
      .opacity(1)
      .tint("#000000")

    .effect()
      .name(effectName)
      .file(canvas.scene.background.src)
      .atLocation({x:(canvas.dimensions.width)/2,y:(canvas.dimensions.height)/2})
      .size({width:canvas.scene.width/canvas.grid.size, height:canvas.scene.height/canvas.grid.size}, {gridUnits: true})
      .belowTokens()
      .opacity(1)
      .spriteOffset({x:-canvas.scene.background.offsetX,y:-canvas.scene.background.offsetY})
      .persist()
      .playIf(canvas.scene.background)
      .mask(tile)

    .effect()
      .name(effectName)
      .file("eskie.environment.lighting.god_ray.02.blue")
      .attachTo(tile)
      .spriteOffset({x:-tileWidth/3}, {gridUnits:true})
      .scaleToObject(0.75, {uniform:true})
      .persist()
      .belowTokens()
      .mask()
      .fadeIn(1000, {ease: "easeOutSine"})
      .filter("ColorMatrix", { hue:70})
      .zIndex(0)

    .effect()
      .delay(250)
      .name(effectName)
      .file("eskie.environment.lighting.god_ray.02.blue")
      .attachTo(tile)
      .spriteOffset({x:0}, {gridUnits:true})
      .scaleToObject(1, {uniform:true})
      .persist()
      .belowTokens()
      .mask()
      .fadeIn(1000, {ease: "easeOutSine"})
      .filter("ColorMatrix", { hue:70})
      .zIndex(0)

    .effect()
      .delay(500)
      .name(effectName)
      .file("eskie.environment.lighting.god_ray.02.blue")
      .attachTo(tile)
      .spriteOffset({x:tileWidth/3}, {gridUnits:true})
      .scaleToObject(0.75, {uniform:true})
      .persist()
      .belowTokens()
      .mask()
      .fadeIn(1000, {ease: "easeOutSine"})
      .filter("ColorMatrix", { hue:70})
      .zIndex(0)
    
  .play()

 } else {

  let tile = Tagger.getByTag(tileTag)[0];

  new Sequence()

    .macro("Tile Editor", {tileId: tile.id, deleteTile: true, deleteAll: true})

  .play()

  Sequencer.EffectManager.endEffects({ name:  `${effectName}` });
}