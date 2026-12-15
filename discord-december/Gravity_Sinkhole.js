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

const center = {
  x: position.x,
  y: position.y,
};

// Generate enough grid spaces around the crosshair center for every target.
let availableSquares = [];
let gridRadius = 1;

while (availableSquares.length < targets.length) {
  availableSquares = [];

  for (let x = -gridRadius; x < gridRadius; x++) {
    for (let y = -gridRadius; y < gridRadius; y++) {
      const square = {
        x: center.x + ((x + 0.5) * canvas.grid.size),
        y: center.y + ((y + 0.5) * canvas.grid.size),
      };

      square.distanceToCenter = Math.hypot(
        square.x - center.x,
        square.y - center.y
      );

      availableSquares.push(square);
    }
  }

  gridRadius++;
}

// The closest targets choose their destination first.
targets.sort((a, b) => {
  const distanceA = Math.hypot(
    a.center.x - center.x,
    a.center.y - center.y
  );

  const distanceB = Math.hypot(
    b.center.x - center.x,
    b.center.y - center.y
  );

  return distanceA - distanceB;
});

let targetPositions = [];

for (let target of targets) {
  availableSquares.sort((a, b) => {
    // Always fill spaces closest to the crosshair first.
    if (a.distanceToCenter !== b.distanceToCenter) {
      return a.distanceToCenter - b.distanceToCenter;
    }

    // If spaces are equally close to the crosshair,
    // choose whichever is closest to this target.
    const distanceA = Math.hypot(
      a.x - target.center.x,
      a.y - target.center.y
    );

    const distanceB = Math.hypot(
      b.x - target.center.x,
      b.y - target.center.y
    );

    return distanceA - distanceB;
  });

  const closestAvailableSquare = availableSquares.shift();

  targetPositions.push({
    target: target,
    position: closestAvailableSquare,
  });
}

new Sequence()

  .effect()
    .file(canvas.scene.background.src)
    .filter("ColorMatrix", {saturate: 1, brightness: 0.6})
    .atLocation({x:(canvas.dimensions.width)/2,y:(canvas.dimensions.height)/2})
    .size({width:canvas.scene.width/canvas.grid.size, height:canvas.scene.height/canvas.grid.size}, {gridUnits: true})
    .fadeIn(2000)
    .fadeOut(2250)
    .filter("ColorMatrix", { brightness:0 })
    .belowTiles()
    .opacity(0.5)
    .spriteOffset({x:-canvas.scene.background.offsetX,y:-canvas.scene.background.offsetY})
    .playIf(canvas.scene.background)

  .effect()
    .file(`eskie.casting.arcane.01.side.loop.purple`)
    .attachTo(token)
    .rotateTowards(position)
    .scaleToObject(2)
    .spriteOffset({x:-0.5*token.document.width},{gridUnits:true})
    .zIndex(1)

  .wait(250)

  .effect()
    .file("jb2a.shatter.dark_red")
    .atLocation(position)
    .scaleToObject(0.5)
    .filter("ColorMatrix", {hue: -50})
    .zIndex(4)

  .wait(500)

  .effect()
    .file("blfx.spell.impact.flash.color4")
    .atLocation(position)
    .scaleToObject(0.25)
    .zIndex(1)
    .filter("ColorMatrix", {brightness:0})
    .duration(3000)
    .fadeOut(500)

  .effect()
    .file("eskie.void.01.purple")
    .atLocation(position)
    .scaleToObject(1.95)
    .belowTokens()
    .scaleIn(0,500, {ease:"easeOutCubic"})
    .scaleOut(0,500, {ease:"easeInBack"})
    .duration(1000)

  .effect()
    .delay(400)
    .file("jb2a.extras.tmfx.border.circle.outpulse.01.fast")
    .atLocation(position)
    .scaleToObject(1.15)
    .belowTokens()
    .filter("ColorMatrix", {brightness:0})
    .opacity(0.5)

  .thenDo(function() {
    for (let targetPosition of targetPositions) {

      new Sequence()

        .animation()
          .delay(100)
          .on(targetPosition.target)
          .opacity(0)

        .effect()
          .copySprite(targetPosition.target)
          .atLocation(targetPosition.target, {bindAlpha:false})
          .scaleToObject(1, {considerTokenScale:true})
          .moveTowards(targetPosition.position, { ease:"easeInBack", rotate: false, delay:250 })
          .duration(1000)

        .animation()
          .delay(900)
          .on(targetPosition.target)
          .teleportTo(targetPosition.position, {relativeToCenter: false})
          .snapToGrid()

        .animation()
          .delay(900)
          .on(targetPosition.target)
          .opacity(1)

        .effect()
          .delay(1000)
          .copySprite(targetPosition.target)
          .attachTo(targetPosition.target, {bindAlpha: false, bindVisibility: false})
          .scaleToObject(1, {considerTokenScale: true})
          .loopProperty("sprite", "position.x", {from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true})
          .opacity(0.5)
          .duration(1750)
          .fadeOut(250)
          .zIndex(3)

        .effect()
          .delay(1000)
          .file("eskie.damage.force.01.lightpurple")
          .attachTo(targetPosition.target, {bindAlpha: false, bindVisibility: false})
          .scaleToObject(2, {considerTokenScale: true})
          .zIndex(3.5)

      .play()

    }

  })

.play();