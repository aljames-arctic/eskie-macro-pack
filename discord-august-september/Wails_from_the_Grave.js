//Last Updated: 8/17/2026
//Author: .eskie

//Set Attack type (slashing, piercing, bludgeoning)
let type = "slashing";
//Set Attack Weight (light,medium, or heavy)
let weight = "medium";

let target1 = Array.from(game.user.targets)[0];
let target2 = Array.from(game.user.targets)[1];

let randomOffset = [];
const minDistance = 0.1 * target2.document.width; // 0.1 grid units scaled to width

for (let i = 0; i < 3; i++) {

  let valid = false;
  let offset;

  while (!valid) {

    offset = {
      x: (Math.random() * 0.5 - 0.25) * target2.document.width,
      y: (Math.random() * 0.5 - 0.25) * target2.document.width
    };

    valid = randomOffset.every(existing => {
      const dx = offset.x - existing.x;
      const dy = offset.y - existing.y;
      return Math.hypot(dx, dy) >= minDistance;
    });
  }

  randomOffset.push(offset);
}

//Determine Attack Size
const weightIndex = { light: 0, medium: 1, heavy: 2 }[weight];

let effectSize = 2 + (0.25 * weightIndex);
let effectOffset = -0.75 - (0.25 * weightIndex);

//Determine nearest targetSquare
function getNearestSquareCenter(token, target1) {
  const gs = canvas.grid.size;
  const srcCenter = token.center;

  const w = target1.document.width;   // width in grid units
  const h = target1.document.height;  // height in grid units

  let bestPoint = null;
  let bestDist2 = Infinity;

  for (let gx = 0; gx < w; gx++) {
    for (let gy = 0; gy < h; gy++) {
      const cx = target1.document.x + (gx + 0.5) * gs;
      const cy = target1.document.y + (gy + 0.5) * gs;

      const dx = cx - srcCenter.x;
      const dy = cy - srcCenter.y;
      const d2 = dx * dx + dy * dy;

      if (d2 < bestDist2) {
        bestDist2 = d2;
        bestPoint = { x: cx, y: cy };
      }
    }
  }

  return bestPoint;
}

let targetSquare = getNearestSquareCenter(token, target1);

const dx = targetSquare.x - token.center.x;
const dy = targetSquare.y - token.center.y;

const sx = Math.sign(dx);
const sy = Math.sign(dy);

let targetOffset = { x: sx*0.5, y: sy*0.5};

//Sneak Attack Effect

new Sequence()

  .effect()
  .file(`eskie.attack.melee.generic.01.${type}.${weight}.purpleblack.slow`)
  .atLocation(token)
  .rotateTowards(targetSquare)
  .scaleToObject(effectSize)
  .spriteOffset({ x: effectOffset * token.document.width }, { gridUnits: true })
  .randomizeMirrorY()
  .zIndex(1)
  .filter("ColorMatrix", { hue: -130 })

  .effect()
  .delay(150)
  .file(`eskie.damage.${type}.01.yellow`)
  .size(1.25 * token.document.width, { gridUnits: true })
  .atLocation(targetSquare)
  .randomRotation()
  .playbackRate(0.9)
  .zIndex(0.1)
  .filter("ColorMatrix", { hue: 120 })

  .effect()
  .delay(150)
  .file("jb2a.smoke.puff.side.dark_black.4")
  .atLocation(targetSquare)
  .size(1.5 * token.document.width, { gridUnits: true })
  .rotateTowards(token)
  .spriteOffset({ x: -1.15 * token.document.width }, { gridUnits: true })
  .spriteRotation(180)
  .fadeOut(1500)
  .zIndex(0)

  .effect()
  .delay(150)
  .copySprite(target1)
  .attachTo(target1)
  .scaleToObject(1,{considerTokenScale:true})
  .loopProperty("sprite", "position.x", { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true})
  .opacity(0.25)
  .duration(1000)
  .fadeOut(750)
  .tint("#58feb0")

  .wait(150)

  .effect()
  .file("eskie.environment.wisp.01.teal")
  .atLocation(targetSquare, {offset:randomOffset[0], gridUnits:true})
  .size(0.5 , { gridUnits: true })
  .spriteOffset({x:targetOffset.x/2, y: targetOffset.y/2}, {gridUnits:true})
  .fadeIn(1500, {ease:"easeOutCubic"})
  .scaleIn(0, 1500, {ease: "easeOutCubic"})
  .animateProperty("sprite", "position.x", { from: -targetOffset.x/2, to: 0, duration: 2000, gridUnits: true, ease: "easeOutCubic" })
  .animateProperty("sprite", "position.y", { from: -targetOffset.y/2, to: 0, duration: 2000, gridUnits: true, ease: "easeOutCubic" })
  .zIndex(2)

  .effect()
  .delay(1800)
  .file("jb2a.impact.010.blue")
  .atLocation(targetSquare, {offset:randomOffset[0], gridUnits:true})
  .size(0.5 , { gridUnits: true })
  .spriteOffset({x:targetOffset.x/2, y: targetOffset.y/2}, {gridUnits:true})
  .filter("ColorMatrix", { hue: -50 })
  .zIndex(3)

  ///WISP 2
  .effect()
  .file("eskie.environment.wisp.01.teal")
  .atLocation(targetSquare, {offset:randomOffset[1], gridUnits:true})
  .size(0.5 , { gridUnits: true })
  .spriteOffset({x:targetOffset.x/2, y: targetOffset.y/2}, {gridUnits:true})
  .fadeIn(1500, {ease:"easeOutCubic"})
  .scaleIn(0, 1500, {ease: "easeOutCubic"})
  .animateProperty("sprite", "position.x", { from: -targetOffset.x/2, to: 0, duration: 2000, gridUnits: true, ease: "easeOutCubic" })
  .animateProperty("sprite", "position.y", { from: -targetOffset.y/2, to: 0, duration: 2000, gridUnits: true, ease: "easeOutCubic" })
  .mirrorX()
  .zIndex(2)

  .effect()
  .delay(1800)
  .file("jb2a.impact.010.blue")
  .atLocation(targetSquare, {offset:randomOffset[1], gridUnits:true})
  .size(0.5, { gridUnits: true })
  .spriteOffset({x:targetOffset.x/2, y: targetOffset.y/2}, {gridUnits:true})
  .filter("ColorMatrix", { hue: -50 })
  .zIndex(3)

  ///WISP 3
  .effect()
  .file("eskie.environment.wisp.01.teal")
  .atLocation(targetSquare, {offset:randomOffset[2], gridUnits:true})
  .size(0.5 , { gridUnits: true })
  .spriteOffset({x:targetOffset.x/2, y: targetOffset.y/2}, {gridUnits:true})
  .fadeIn(1500, {ease:"easeOutCubic"})
  .scaleIn(0, 1500, {ease: "easeOutCubic"})
  .animateProperty("sprite", "position.x", { from: -targetOffset.x/2, to: 0, duration: 2000, gridUnits: true, ease: "easeOutCubic" })
  .animateProperty("sprite", "position.y", { from: -targetOffset.y/2, to: 0, duration: 2000, gridUnits: true, ease: "easeOutCubic" })
  .randomizeMirrorX()
  .zIndex(2)

  .effect()
  .delay(1800)
  .file("jb2a.impact.010.blue")
  .atLocation(targetSquare, {offset:randomOffset[2], gridUnits:true})
  .size(0.5 , { gridUnits: true })
  .spriteOffset({x:targetOffset.x/2, y: targetOffset.y/2}, {gridUnits:true})
  .filter("ColorMatrix", { hue: -50 })
  .zIndex(3)

.play();

//Damage Effect
new Sequence()

  .wait(2500)

  .effect()
  .file("eskie.damage.necrotic.01.teal")
  .atLocation(target2, {offset:randomOffset[0], gridUnits:true})
  .scaleToObject(0.6)
  .zIndex(2)

  .effect()
  .delay(100)
  .file("eskie.damage.necrotic.01.teal")
  .atLocation(target2, {offset:randomOffset[1], gridUnits:true})
  .scaleToObject(0.6)
  .zIndex(2)

  .effect()
  .delay(200)
  .file("eskie.damage.necrotic.01.teal")
  .atLocation(target2, {offset:randomOffset[2], gridUnits:true})
  .scaleToObject(0.6)
  .zIndex(2)

  .effect()
  .delay(150)
  .copySprite(target2)
  .attachTo(target2)
  .scaleToObject(1,{considerTokenScale:true})
  .loopProperty("sprite", "position.x", { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true})
  .opacity(0.25)
  .duration(1000)
  .fadeOut(750)
  .tint("#58feb0")

  .effect()
  .file("eskie.sound.roar.02")
  .atLocation(target2, {offset:randomOffset[0], gridUnits:true})
  .scaleToObject(0.9)
  .zIndex(1)
  .duration(1000)
  .fadeOut(400)
  .tint("#111111")
  .opacity(0.9)

  .effect()
  .delay(100)
  .file("eskie.sound.roar.02")
  .atLocation(target2, {offset:randomOffset[1], gridUnits:true})
  .scaleToObject(0.9)
  .zIndex(1)
  .duration(1000)
  .fadeOut(400)
  .tint("#111111")
  .opacity(0.9)

  .effect()
  .delay(200)
  .file("eskie.sound.roar.02")
  .atLocation(target2, {offset:randomOffset[2], gridUnits:true})
  .scaleToObject(0.9)
  .zIndex(1)
  .duration(1000)
  .fadeOut(400)
  .tint("#111111")
  .opacity(0.9)

.play()