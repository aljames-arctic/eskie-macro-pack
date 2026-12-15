//Last Updated: 12/12/2025
//Author: .eskie

let targets = Array.from(game.user.targets);

// First, define the radius you want for the crosshair.
let radius = 20; 

// Automatically pick the best matching effect size (10, 20, 30, 60 ft).
// It will always choose the largest size that is <= radius.
const AVAILABLE_SIZES = [10, 20, 30, 60];
const pickEffectSize = (r) => AVAILABLE_SIZES.reduce(
  (acc, size) => (size <= r ? size : acc),
  AVAILABLE_SIZES[0]
);
const effectSize = pickEffectSize(radius);

let activeEffect = Sequencer.EffectManager.getEffects({ name: `${token.document.name} Ravenous Void`}).length > 0;

if (!activeEffect) {

    // Scene bounds in canvas coords (handles scenes that don't start at 0,0)
  const rect = canvas.dimensions.sceneRect; // { x, y, width, height }
  const left   = rect.x;
  const top    = rect.y;
  const right  = rect.x + rect.width;
  const bottom = rect.y + rect.height;

  // Token center in canvas coords
  const { x: cx, y: cy } = token.center;

  // Max distance (in pixels) from token center to any edge
  const maxPx = Math.max(
    cx - left,     // to left edge
    right - cx,    // to right edge
    cy - top,      // to top edge
    bottom - cy    // to bottom edge
  );

  // Convert pixels -> grid units (squares). Sequencer uses gridUnits when gridUnits:true
  const radiusGU = maxPx  / canvas.grid.size*2 ;

  let position = await Sequencer.Crosshair.show(
    {
      t: "circle",
      distance: radius,
      icon: {texture: this.img},
      snap: {
        position: 240,
      },
    },
    {
      [Sequencer.Crosshair.CALLBACKS.SHOW]: (crosshair) => {
        new Sequence()

          .wait(50) //Add wait time to ensure the crosshair spawns first

          .effect()
            .name(`Circle Crosshair`) //Name the effect
            //Use the chosen effect size to determine our file
            .file(`eskie.crosshair.circle.fantasy_01.white.full.radius_${effectSize}ft`)
            .attachTo(crosshair) //Attach the effect to the crosshair
            .scaleToObject()
            .belowTokens()
            .locally() //Only show the effect to the macro user
            .persist() //Persist the effect

          .effect()
            .name(`Circle Crosshair`) //Name the effect
            //Use the chosen effect size to determine our file
            .file(`eskie.crosshair.circle.generic_01.white.full.radius_60ft`)
            .attachTo(crosshair) //Attach the effect to the crosshair
            .size(49,{gridUnits:true})
            .belowTokens()
            .locally() //Only show the effect to the macro user
            .persist() //Persist the effect
            .zIndex(0)


          .play();
      },

      [Sequencer.Crosshair.CALLBACKS.PLACED]: (crosshair) => {
        Sequencer.EffectManager.endEffects({
          name: `Circle Crosshair`,
        });
      },

      [Sequencer.Crosshair.CALLBACKS.CANCEL]: (crosshair) => {
        Sequencer.EffectManager.endEffects({
          name: `Circle Crosshair`,
        });
      },
    },
  );

  if (!position) return;

  new Sequence()

    .effect()
      .name(`${token.document.name} Ravenous Void Casting`)
      .file(`eskie.casting.arcane.02.side.loop.purple`)
      .attachTo(token)
      .rotateTowards(position)
      .scaleToObject(3)
      .spriteOffset({x:-1*token.document.width},{gridUnits:true})
      .zIndex(1)
      .persist()

    .effect()
      .name(`${token.document.name} Ravenous Void`)
      .file(canvas.scene.background.src)
      .filter("ColorMatrix", {saturate: 1, brightness: 0.6})
      .atLocation({x:(canvas.dimensions.width)/2,y:(canvas.dimensions.height)/2})
      .size({width:canvas.scene.width/canvas.grid.size, height:canvas.scene.height/canvas.grid.size}, {gridUnits: true})
      .persist()
      .fadeIn(2000)
      .fadeOut(2000)
      .filter("ColorMatrix", { brightness:0 })
      .belowTiles()
      .opacity(0.8)
      .spriteOffset({x:-canvas.scene.background.offsetX,y:-canvas.scene.background.offsetY})
      .playIf(canvas.scene.background)

    .effect()
      .file("eskie.void.01.purple")
      .atLocation(position)
      .size(1, {gridUnits:true})
      .aboveLighting()
      .scaleIn(0,2000)
      .duration(3500)

    .effect()
      .delay(2500)
      .file("eskie.star.03.purple")
      .atLocation(position)
      .scaleToObject(1.25)
      .aboveLighting()
      .animateProperty("sprite", "scale.x", { from: 0, to: 3.5, duration: 500,  ease: "easeOutCubic" })
      .filter("ColorMatrix", {hue:15, saturate:0.5 })
      .zIndex(2)

    .effect()
      .delay(3000)
      .file("eskie.damage.radiant.01.yellow")
      .atLocation(position)
      .scaleToObject(3)
      .aboveLighting()
      .filter("ColorMatrix", {hue:250, saturate:0.5 })
      .zIndex(3)

    .canvasPan()
      .delay(3000)
      .shake({ duration: 750, strength: 5, rotation: false, fadeOut: 500 })

    .effect()
      .name(`${token.document.name} Ravenous Void Tint`)
      .atLocation(position)
      .shape("circle", {
        radius: radiusGU,
        gridUnits: true,
        name: "test",
        fillAlpha:1,
        fillColor: "#000000"        
      })
      .belowTokens()
      .duration(3300)
      .fadeOut(100)
      .filter("Blur", { blurX: 5, blurY: 5 })
      .animateProperty("shapes.test", "scale.x", { from: 0, to: 1.1, duration: 2000,  ease: "easeInSine" })
      .animateProperty("shapes.test", "scale.y", { from: 0, to: 1.1, duration: 2000,  ease: "easeInSine" })
      .waitUntilFinished(-750)

    .thenDo(function(){

      Sequencer.EffectManager.endEffects({ name: `${token.document.name} Ravenous Void Casting` });

    })

    .wait(500)

    .canvasPan()
      .shake({ duration: 10000, strength: 1, rotation: false, fadeOut: 5000 })

    .effect()
      .name(`${token.document.name} Ravenous Void`)
      .file("jb2a.extras.tmfx.inpulse.circle.04.normal")
      .atLocation(position)
      .size(15,{gridUnits:true})
      .persist()
      .filter("ColorMatrix", { brightness:0 })
      .belowTokens()
      .opacity(0.8)
      .playbackRate(1.5)
      .zIndex(2)
      .fadeOut(1000)

    .effect()
      .name(`${token.document.name} Ravenous Void`)
      .file("jb2a.extras.tmfx.inflow.circle.04")
      .atLocation(position)
      .size(49,{gridUnits:true})
      .belowTiles()
      .persist()
      .filter("ColorMatrix", { brightness:0 })
      .zIndex(1)
      .opacity(0.5)
      .playbackRate(1.1)
      .fadeOut(1000)

    .effect()
      .name(`${token.document.name} Ravenous Void`)
      .file("eskie.aura.twilight.03.black")
      .atLocation(position)
      .size(49,{gridUnits:true})
      .belowTiles()
      .persist()
      .fadeOut(1000)

    .effect()
      .name(`${token.document.name} Ravenous Void`)
      .file("eskie.void.01.purple")
      .atLocation(position)
      .scaleToObject(1.95)
      .belowTokens()
      .zIndex(3)
      .scaleOut(0,1000)
      .persist()
      .waitUntilFinished()

    .thenDo(function(){

      Sequencer.EffectManager.endEffects({ name: `${token.document.name} Ravenous Void` });

    })

  .play()

} else {

  Sequencer.EffectManager.endEffects({ name: `${token.document.name} Ravenous Void` });

}