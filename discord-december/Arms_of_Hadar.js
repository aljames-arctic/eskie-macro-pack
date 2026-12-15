//Last Updated: 12/12/2025
//Author: .eskie

let targets = Array.from(game.user.targets);

new Sequence()

  .effect()
    .file("eskie.environment.water.ripples.floating.03.white")
    .attachTo(token)
    .size(token.document.width+2, {gridUnits:true})
    .belowTokens()
    .duration(900)
    .fadeIn(900)
    .opacity(0.65)
    .scaleOut(0,900, {ease:"easeInCubic"})
    .tint("#010101")

  .effect()
    .file(`eskie.casting.arcane.01.center.one_shot.purple`)
    .attachTo(token)
    .scaleToObject(0.8)
    .zIndex(1)
    .waitUntilFinished(-1000)

  .effect()
    .file("eskie.environment.water.ripples.floating.03.white")
    .attachTo(token)
    .size(token.document.width+4, {gridUnits:true})
    .belowTokens()
    .duration(1500)
    .fadeOut(1500)
    .opacity(0.65)
    .scaleIn(0,1500, {ease:"easeOutCubic"})
    .tint("#010101")

  .effect()
    .file("eskie.objects.biological.tentacle.circle.01.shadow.black")  
    .attachTo(token)
    .size(token.document.width+5.75, {gridUnits:true})
    .belowTokens()
    .zIndex(2)

  .wait(250)

  .thenDo(function(){

    for (let i = 0; i <= targets.length-1; i++) {

      new Sequence()

        .effect()
          .copySprite(targets[i])
          .attachTo(targets[i])
          .scaleToObject(1,{considerTokenScale:true})
          .loopProperty("sprite", "position.x", { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true})
          .opacity(0.5)
          .duration(1000)
          .fadeOut(250)

        .effect()
          .file("eskie.damage.necrotic.01.black")
          .attachTo(targets[i], {bindAlpha: false, bindVisibility: false})
          .scaleToObject(1.5, {considerTokenScale: true})
          .zIndex(1)      

      .play()  

    }

  })

.play()