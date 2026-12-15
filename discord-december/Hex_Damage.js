//Last Updated: 12/12/2025
//Author: .eskie

let target = Array.from(game.user.targets)[0];

new Sequence()

  .effect()
    .file("eskie.aura.token.generic.01.black")
    .attachTo(target, {bindAlpha: false, bindVisibility: false})
    .scaleToObject(2.1)
    .startTime(2250)
    .spriteOffset({y:-0.05},{gridUnits:true})
    .scaleIn(0,750, {ease:"easeOutQuint"})
    .belowTokens()

  .effect()
    .copySprite(target)
    .attachTo(target)
    .scaleToObject(1,{considerTokenScale:true})
    .loopProperty("sprite", "position.x", { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true})
    .opacity(0.5)
    .duration(1000)
    .fadeOut(250)

  .effect()
    .file("eskie.damage.necrotic.01.black")
    .attachTo(target, {bindAlpha: false, bindVisibility: false})
    .scaleToObject(1, {considerTokenScale: true})
    .zIndex(1)      

  .effect()
    .file("eskie.symbol.eye.01.purple")
    .attachTo(target)
    .scaleToObject(0.65)
    .scaleIn(0,500, {ease:"easeOutQuint"})
    .zIndex(2)

.play()