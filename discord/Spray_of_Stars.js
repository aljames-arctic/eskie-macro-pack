//Last Updated: 12/12/2026
//Author: .eskie

// Define the angle of your cone.
// DnD5e cones use 53.13°. PF2e cones use 90°.
let angle = 90;

// Choose thin or wide cone effects.
let coneSize = "wide";

const position = await Sequencer.Crosshair.show(
  {
    t: "cone",
    location: {
      obj: token,
      lockToEdge: true,
      lockToEdgeDirection: true
    },
    distance: 15,
    angle: angle,
    icon: this.img
  },
  {
    show: function (crosshair) {

      new Sequence()

      .wait(50)

      .effect()
      .name(`Cone Crosshair`)
      .file(`eskie.crosshair.cone.${coneSize}.fantasy_01.white.full`)
      .attachTo(crosshair)
      .stretchTo(crosshair, { attachTo: true })
      .locally()
      .persist()

      .play();
    },

    placed: function (crosshair) {
      Sequencer.EffectManager.endEffects({
        name: `Cone Crosshair`
      });
    },

    cancel: function (crosshair) {
      Sequencer.EffectManager.endEffects({
        name: `Cone Crosshair`
      });
    }
  }
);

if (!position) return;

const cachedPosition = position.cachedPosition.target;

const direction = Math.atan2(
  cachedPosition.y - token.center.y,
  cachedPosition.x - token.center.x
);

const forwardX = Math.cos(direction);
const forwardY = Math.sin(direction);

const sideX = -Math.sin(direction);
const sideY = Math.cos(direction);

function createVolleyPoint(forwardOffset, sideOffset) {

  return {
    x:
      cachedPosition.x +
      forwardX * forwardOffset * canvas.grid.size +
      sideX * sideOffset * canvas.grid.size,

    y:
      cachedPosition.y +
      forwardY * forwardOffset * canvas.grid.size +
      sideY * sideOffset * canvas.grid.size
  };
}

const volleyPoints = [
  createVolleyPoint(0, 0),
  createVolleyPoint(-0.5, 1.5),
  createVolleyPoint(-0.5, -1.5),
  createVolleyPoint(-0.25, 0.75),
  createVolleyPoint(-0.25, -0.75)
];

await new Sequence()

.effect()
  .file("eskie.casting.divine.01.side.one_shot.white")
  .attachTo(token)
  .rotateTowards(position)
  .scaleToObject(1.75)
  .spriteOffset({x:-0.45*token.document.width}, {gridUnits:true})
  .waitUntilFinished(-850)
  
.play()

for (let i = 0; i < volleyPoints.length; i++) {

  const volleyPoint = volleyPoints[i];

  new Sequence()

    
      .effect()
    .delay(10,50)
  .name(`Star ${i + 1}`)
  .file("eskie.twilight.ranged.01.black")
    .attachTo(token, {offset:{x:0.5}, gridUnits:true, local:true})
    .stretchTo(volleyPoint)
    .scale(0.5)
    .playbackRate(1.1)
    .template({gridSize: 200, startPoint: 150,endPoint: 0})
    .randomizeMirrorY()
    .waitUntilFinished(-600)

  .effect()
  .file("eskie.star.02.white")
    .size(1, { gridUnits: true })
    .atLocation(volleyPoint)

  .play();
}