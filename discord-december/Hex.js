//Last Updated: 12/12/2025
//Author: .eskie

let target = Array.from(game.user.targets)[0];

new Sequence()

  .effect()
    .file("eskie.aura.token.generic.01.black")
    .attachTo(target, {bindAlpha: false, bindVisibility: false})
    .scaleToObject(1)
    .startTime(2250)
    .spriteOffset({y:-0.05},{gridUnits:true})
    .scaleIn(0,750, {ease:"easeOutQuint"})

  .effect()
    .file("eskie.symbol.eye.01.purple")
    .attachTo(target)
    .scaleToObject(0.65)
    .scaleIn(0,500, {ease:"easeOutQuint"})
    .zIndex(1)

  .effect()
    .file("jb2a.ward.rune.dark_purple.01")
    .attachTo(target)
    .scaleToObject(1.65)
    .fadeOut(3000)
    .duration(3500)
    .opacity(1)
    .belowTokens()
    .scaleIn(0, 250, {ease: "easeOutCubic"})

  .effect()
    .file("jb2a.extras.tmfx.outflow.circle.04")
    .attachTo(target)
    .belowTokens()
    .filter("ColorMatrix", { brightness: -1 })
    .opacity(2)
    .scaleToObject(1.35)
    .scaleIn(0, 500, {ease: "easeOutCubic"})
    .fadeOut(500)
    
.play()