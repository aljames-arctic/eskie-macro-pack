//Last Updated: 12/12/2025
//Author: .eskie

let target = Array.from(game.user.targets)[0];

new Sequence()

  .effect()
    .file(`eskie.casting.arcane.01.side.one_shot.red`)
    .attachTo(token)
    .rotateTowards(target)
    .scaleToObject(0.5)
    .spriteOffset({ x: -0.25 }, { gridUnits: true })
    .animateProperty("sprite", "position.x", { from: 0, to: 0.5, duration: 500, gridUnits:true, ease:"easeOutQuad"})
    .zIndex(1)
    .playbackRate(1.5)
    .waitUntilFinished(-1000)

  .effect()
    .file(`eskie.casting.physical.02.center.one_shot.red`)
    .attachTo(token)
    .rotateTowards(target)
    .scaleToObject(1)
    .spriteOffset({ x: -0 }, { gridUnits: true })
    .filter("ColorMatrix", {hue:25, saturate:0.5 })
    .zIndex(2)
    .waitUntilFinished(-750)

  .effect()
    .file("eskie.aura.token.generic.01.redorange")
    .attachTo(target, {bindAlpha: false, bindVisibility: false,bindRotation:false})
    .scaleToObject(2.1)
    .belowTokens()
    .playbackRate(1.5)
    .filter("ColorMatrix", {saturate:0.5 })

  .effect()
    .file("eskie.aura.token.ribbon.02.red")
    .attachTo(target, {bindAlpha: false, bindVisibility: false,bindRotation:false})
    .scaleToObject(1.5)
    .filter("ColorMatrix", {hue:10 })
    .zIndex(2)      

  .wait(100)

  .effect()
    .copySprite(target)
    .attachTo(target, {bindRotation:false})
    .scaleToObject(1,{considerTokenScale:true})
    .loopProperty("sprite", "position.x", { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true})
    .opacity(0.5)
    .duration(1750)
    .fadeOut(250)

  .effect()
    .file("eskie.damage.fire.01.orange")
    .attachTo(target, {bindAlpha: false, bindVisibility: false})
    .scaleToObject(1, {considerTokenScale: true})
    .zIndex(1)      
  
.play()