//Last Updated: 12/12/2025
//Author: .eskie

let target = Array.from(game.user.targets)[0];

new Sequence()

  .effect()
    .file(`eskie.casting.arcane.01.side.one_shot.purple`)
    .attachTo(token)
    .rotateTowards(target)
    .scaleToObject(1)
    .spriteOffset({ x: -0. }, { gridUnits: true })
    .zIndex(1)
    .playbackRate(1.5)
    .waitUntilFinished(-500)

  .effect()
    .file("jb2a.eldritch_blast.purple")
    .atLocation(token)
    .scale(0.5)
    .stretchTo(target, {randomOffset: 0.25})
    .startTime(1000)
    .playbackRate(2)
    .template({ gridSize: 200, startPoint: 50, endPoint: 200 })
    .zIndex(1)
    .waitUntilFinished(-1500)

  .effect()
    .copySprite(target)
    .attachTo(target)
    .scaleToObject(1,{considerTokenScale:true})
    .loopProperty("sprite", "position.x", { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true})
    .opacity(0.5)
    .duration(1000)
    .fadeOut(250)

  .effect()
    .file("eskie.damage.force.01.lightpurple")
    .attachTo(target, {bindAlpha: false, bindVisibility: false})
    .scaleToObject(1, {considerTokenScale: true})
    .zIndex(0)      
    .filter("ColorMatrix", {brightness:0 })

  .effect()
    .file("eskie.objects.biological.tentacle.circle.01.shadow.black")  
    .attachTo(target)
    .scaleToObject(2.5)
    .belowTokens()
    .startTime(300)
    .opacity(0.75)
    .randomRotation()
    .zIndex(2)
    .duration(800)
    .fadeOut(500,{ease:"easeOutSine"})

.play()