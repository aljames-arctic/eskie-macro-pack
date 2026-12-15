//Last Updated: 12/12/2025
//Author: .eskie

let targets = Array.from(game.user.targets);

let position = await Sequencer.Crosshair.show(
  {
    t: "ray",
    location: {
      obj: token,
      lockToEdge: true,
    },
    distance: 100,
    icon: {texture: this.img},
    gridHighlight: true,
    borderAlpha: 0,
  },
  {
    [Sequencer.Crosshair.CALLBACKS.SHOW]: (crosshair) => {
      new Sequence()

        .wait(50)

        .effect()
          .name(`${token.document.name} Ray Crosshair`)
          .file(`eskie.crosshair.ray.fantasy_01.white.full`)
          .attachTo(crosshair)
          .stretchTo(crosshair, {attachTo: true, onlyX: true})
          .scale((canvas.grid.size / 300) * 0.8)
          .persist()
          .locally()
          .belowTokens()

        .play();
    },

    [Sequencer.Crosshair.CALLBACKS.PLACED]: (crosshair) => {
      Sequencer.EffectManager.endEffects({
        name: `${token.document.name} Ray Crosshair`,
      });
    },

    [Sequencer.Crosshair.CALLBACKS.CANCEL]: (crosshair) => {
      Sequencer.EffectManager.endEffects({
        name: `${token.document.name} Ray Crosshair`,
      });
    },
  },
);

if (!position) return;

// Maximum distance a target can be from the ray.
const effectDistance = canvas.grid.size * 2;

// Define the actual start and end of the ray.
const lineStart = {
  x: position.cachedPosition.source.x,
  y: position.cachedPosition.source.y,
};

const lineEnd = {
  x: position.cachedPosition.target.x,
  y: position.cachedPosition.target.y,
};

const lineX = lineEnd.x - lineStart.x;
const lineY = lineEnd.y - lineStart.y;
const lineLength = Math.hypot(lineX, lineY);
const lineLengthSquared = (lineX * lineX) + (lineY * lineY);

if (lineLengthSquared === 0) return;

// Find every grid space crossed by the ray.
let raySpaces = [];
let raySpaceKeys = new Set();

const sampleDistance = canvas.grid.size / 10;
const sampleCount = Math.ceil(lineLength / sampleDistance);

for (let i = 0; i <= sampleCount; i++) {
  const lineProgress = i / sampleCount;

  const samplePoint = {
    x: lineStart.x + (lineX * lineProgress),
    y: lineStart.y + (lineY * lineProgress),
  };

  const offset = canvas.grid.getOffset(samplePoint);
  const key = `${offset.i},${offset.j}`;

  if (raySpaceKeys.has(key)) continue;

  const center = canvas.grid.getCenterPoint(offset);

  raySpaceKeys.add(key);

  raySpaces.push({
    key: key,
    x: center.x,
    y: center.y,
  });
}

let pointArray = [];

// Find the closest point on the line for every target.
for (let target of targets) {
  const targetX = target.center.x - lineStart.x;
  const targetY = target.center.y - lineStart.y;

  let lineProgress = ((targetX * lineX) + (targetY * lineY)) / lineLengthSquared;

  lineProgress = Math.max(0, Math.min(1, lineProgress));

  const closestPoint = {
    x: lineStart.x + (lineX * lineProgress),
    y: lineStart.y + (lineY * lineProgress),
  };

  const distanceToLine = Math.hypot(
    closestPoint.x - target.center.x,
    closestPoint.y - target.center.y
  );

  if (distanceToLine > effectDistance) continue;

  pointArray.push({
    target: target,
    closestPoint: closestPoint,
    distanceToLine: distanceToLine,
    point: null,
  });
}

// The closest target gets first choice of ray spaces.
pointArray.sort((a, b) => a.distanceToLine - b.distanceToLine);

let claimedSpaces = new Set();

for (let targetPoint of pointArray) {
  const availableSpaces = raySpaces
    .filter((raySpace) => !claimedSpaces.has(raySpace.key))
    .sort((a, b) => {
      const distanceA = Math.hypot(
        a.x - targetPoint.closestPoint.x,
        a.y - targetPoint.closestPoint.y
      );

      const distanceB = Math.hypot(
        b.x - targetPoint.closestPoint.x,
        b.y - targetPoint.closestPoint.y
      );

      return distanceA - distanceB;
    });

  const selectedSpace = availableSpaces[0];

  if (!selectedSpace) continue;

  targetPoint.point = {
    x: selectedSpace.x,
    y: selectedSpace.y,
  };

  claimedSpaces.add(selectedSpace.key);
}

new Sequence()

  .effect()
    .file(canvas.scene.background.src)
    .filter("ColorMatrix", {saturate: 1, brightness: 0.6})
    .atLocation({x:(canvas.dimensions.width)/2,y:(canvas.dimensions.height)/2})
    .size({width:canvas.scene.width/canvas.grid.size, height:canvas.scene.height/canvas.grid.size}, {gridUnits: true})
    .fadeIn(500)
    .fadeOut(4000)
    .duration(5000)
    .filter("ColorMatrix", { brightness:0 })
    .belowTiles()
    .opacity(0.6)
    .spriteOffset({x:-canvas.scene.background.offsetX,y:-canvas.scene.background.offsetY})
    .playIf(canvas.scene.background)

  .canvasPan()
    .shake({ duration: 1000, strength: 0.5, rotation: false, fadeOut: 500 })

  .effect()
    .file(`jb2a.aura_themed.01.inward.loop.metal.01.grey`)
    .attachTo(token)
    .rotateTowards(position)
    .scaleToObject(3)
    .spriteScale({x:0.35,y:1})
    .spriteOffset({x:-0.1*token.document.width},{gridUnits:true})
    .fadeIn(750)
    .fadeOut(250)
    .duration(1000)

  .effect()
    .file(`eskie.casting.arcane.02.side.one_shot.purple`)
    .attachTo(token)
    .rotateTowards(position)
    .scaleToObject(1.5)
    .spriteOffset({x:-0.25*token.document.width},{gridUnits:true})
    .zIndex(1)
    .waitUntilFinished(-1400)

  .thenDo(function() {
    // Move each target to its assigned ray space.
    for (let targetPoint of pointArray) {
      if (!targetPoint.point) continue;
      console.log(targetPoint.point)

      new Sequence()

        .effect()
          .copySprite(targetPoint.target)
          .attachTo(targetPoint.target, {bindAlpha:false, bindRotation:false, local:false})
          .scaleToObject(1, {considerTokenScale: true})
          .spriteScale({x:1,y:1})
          .loopProperty("spriteContainer", "position.x", {from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true})
          .opacity(0.5)
          .filter("Blur", { blurX: 15, blurY: 0 })
          .fadeOut(250)
          .duration(1000)
          .zIndex(1)

        .effect()
          .file("eskie.buff.loop.simple.blue")
          .attachTo(targetPoint.target, {bindAlpha:false})
          .rotateTowards(targetPoint.point)
          .scaleToObject(1)
          .spriteRotation(90)
          .spriteScale({x:1,y:1.5})
          .spriteOffset({x:-0.4}, {gridUnits:true})
          .filter("ColorMatrix", {saturate:-1, brightness:0 })
          .loopProperty("spriteContainer", "position.x", {from: -0, to: 0.5, duration: 50, pingPong: true, gridUnits: true})
          .playbackRate(1.5)
          .zIndex(2)
          .duration(1000)

        .wait(500)

        .animation()
          .delay(100)
          .on(targetPoint.target)
          .opacity(0)

        .effect()
          .copySprite(targetPoint.target)
          .atLocation(targetPoint.target, {bindAlpha:false})
          .scaleToObject(1, {considerTokenScale:true})
          .moveTowards(targetPoint.point, { ease:"easeOutExpo", rotate: false, delay:250 })
          .duration(750)

        .animation()
          .delay(300)
          .on(targetPoint.target)
          .teleportTo(targetPoint.point, {relativeToCenter: false})
          .snapToGrid()

        .animation()
          .delay(300)
          .on(targetPoint.target)
          .opacity(1)

        .effect()
          .delay(250)
          .copySprite(targetPoint.target)
          .attachTo(targetPoint.target, {bindAlpha: false, bindVisibility: false})
          .scaleToObject(1, {considerTokenScale: true})
          .loopProperty("sprite", "position.x", {from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true})
          .opacity(0.5)
          .duration(1750)
          .fadeOut(250)
          .zIndex(3)

        .effect()
          .delay(250)
          .file("jb2a.shatter.dark_red")
          .attachTo(targetPoint.target, {bindAlpha: false, bindVisibility: false})
          .scaleToObject(2, {considerTokenScale: true})
          .filter("ColorMatrix", {hue: -50})
          .startTime(1500)
          .zIndex(4)

      .play()

    }
  })

  .wait(500)

  .canvasPan()
    .delay(300)
    .shake({ duration: 500, strength: 5, rotation: false, fadeOut: 500 })

  .effect()
    .file("eskie.environment.portal.tear.01.center.one_shot.full.purple")
    .atLocation(token)
    .rotateTowards(position)
    .size({width: 2.5, height: 16}, {gridUnits: true})
    .belowTokens()
    .spriteOffset({x: 4.5, y: 0.15}, {gridUnits: true})
    .playbackRate(1.25)
    .spriteRotation(90)

  .effect()
    .file("eskie.environment.portal.tear.01.center.one_shot.full.purple")
    .atLocation(token)
    .rotateTowards(position)
    .size({width: 2.5, height: 16}, {gridUnits: true})
    .belowTokens()
    .spriteOffset({x: 14.5, y: -0.15}, {gridUnits: true})
    .playbackRate(1.25)
    .spriteRotation(270)

.play();