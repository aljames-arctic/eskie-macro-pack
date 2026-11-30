//Last Updated: 8/17/2026
//Author: .eskie

let target = Array.from(game.user.targets)[0];

let randomOffset = [];

for (let i = 0; i < 3; i++) {

  randomOffset[i] = {x:0.3*target.document.width, y:0.3*target.document.width}

    randomOffset[i] = {
    x: (Math.random() * 0.6 - 0.3) * target.document.width,
    y: (Math.random() * 0.6 - 0.3) * target.document.width
  };
  
}

new Sequence()

  .effect()
  .file("eskie.damage.necrotic.01.teal")
  .atLocation(target, {offset:randomOffset[0], gridUnits:true})
  .scaleToObject(0.6)
  .zIndex(2)

  .effect()
  .delay(100)
  .file("eskie.damage.necrotic.01.teal")
  .atLocation(target, {offset:randomOffset[1], gridUnits:true})
  .scaleToObject(0.6)
  .zIndex(2)

  .effect()
  .delay(200)
  .file("eskie.damage.necrotic.01.teal")
  .atLocation(target, {offset:randomOffset[2], gridUnits:true})
  .scaleToObject(0.6)
  .zIndex(2)

  .effect()
  .delay(150)
  .copySprite(target)
  .attachTo(target)
  .scaleToObject(1,{considerTokenScale:true})
  .loopProperty("sprite", "position.x", { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true})
  .opacity(0.25)
  .duration(1000)
  .fadeOut(750)
  .tint("#58feb0")

  .effect()
  .file("eskie.sound.roar.02")
  .atLocation(target, {offset:randomOffset[0], gridUnits:true})
  .scaleToObject(0.9)
  .zIndex(1)
  .duration(1000)
  .fadeOut(400)
  .tint("#111111")
  .opacity(0.9)

  .effect()
  .delay(100)
  .file("eskie.sound.roar.02")
  .atLocation(target, {offset:randomOffset[1], gridUnits:true})
  .scaleToObject(0.9)
  .zIndex(1)
  .duration(1000)
  .fadeOut(400)
  .tint("#111111")
  .opacity(0.9)

  .effect()
  .delay(200)
  .file("eskie.sound.roar.02")
  .atLocation(target, {offset:randomOffset[2], gridUnits:true})
  .scaleToObject(0.9)
  .zIndex(1)
  .duration(1000)
  .fadeOut(400)
  .tint("#111111")
  .opacity(0.9)

.play()