//Last Updated: 10/10/2026
//Author: .eskie

const target = Array.from(game.user.targets)[0];

new Sequence()

  .effect()
    .file("jb2a.guiding_bolt.02.yellow")
    .atLocation(token, {offset: {x:0, y:-0}, gridUnits:true})
    .stretchTo(target)
    .scale(0.75)
    .playbackRate(1)
    .waitUntilFinished(-2000)

  .effect()
    .file("eskie.damage.radiant.01.yellow")
    .atLocation(target)
    .scaleToObject(1.75)
    .zIndex(2)
    .randomRotation()

  .effect()
    .copySprite(target)
    .attachTo(target)
    .scaleToObject(1,{considerTokenScale:true})
    .loopProperty("sprite", "position.x", { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true})
    .opacity(0.5)
    .duration(1000)
    .fadeOut(250)

  .effect()
    .name(`${target.document.name} Guiding Bolt`)
    .file("eskie.environment.lighting.shine.01.gold")
    .attachTo(target)
    .scaleToObject(1.8)
    .fadeIn(500)
    .fadeOut(500)
    .persist()

  .effect()
    .name(`${target.document.name} Guiding Bolt`)
    .copySprite(target)
    .attachTo(target, {bindAlpha:false, bindVisibility:false})
    .belowTokens()
    .scaleToObject(1)
    .filter("Glow", { color: "#ffe14d", distance:4, outerStrength:4, innerStrength:0 ,knockout:true})
    .fadeIn(500)
    .fadeOut(500)
    .spriteRotation(-target.document.rotation)
    .persist()
    .zIndex(1)
    .waitUntilFinished()

  .thenDo(() => {

    Sequencer.EffectManager.endEffects({ name:`${target.document.name} Guiding`, object: target})  
    
  })

.play()