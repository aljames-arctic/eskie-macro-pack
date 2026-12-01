//Last Updated: 10/10/2026
//Author: .eskie

const target = Array.from(game.user.targets)[0];

new Sequence()

  .effect()
    .file(`eskie.casting.divine.01.center.one_shot.white`)
    .attachTo(token)
    .scaleToObject(1.25)

  .effect()
    .name(`${target.document.name} Sanctuary`)
    .file("eskie.environment.lighting.god_ray.02.white")
    .attachTo(target, {bindRotation:false})
    .scaleToObject(3)
    .fadeIn(1000, {ease: "easeInCubic"})
    .fadeOut(1500, {ease: "easeInSine"})
    .opacity(0.45)
    .spriteOffset({y:-0.35},{gridUnits:true})
    .aboveLighting()
    .persist()

  .effect()
    .name(`${target.document.name} Sanctuary`)
    .file("jb2a.butterflies.single.blue")
    .attachTo(target, {bindRotation:false})
    .scaleToObject(1.5)
    .fadeIn(1000, {ease: "easeInCubic"})
    .fadeOut(1500, {ease: "easeInSine"})
    .persist()
    .filter("ColorMatrix", {brightness: 1.35, saturate:-1})

  .effect()
    .name(`${target.document.name} Sanctuary`)
    .file("jb2a.bless.200px.loop.blue")
    .attachTo(target)
    .scaleToObject(1.5)
    .opacity(0.5)
    .fadeIn(1000, {ease: "easeInCubic"})
    .fadeOut(1500, {ease: "easeInSine"})
    .persist()
    .belowTokens()
    .filter("ColorMatrix", {brightness: 1.35, saturate:-1})

  .effect()
    .name(`${target.document.name} Sanctuary`)
    .copySprite(target)
    .attachTo(target, {bindAlpha:false, bindVisibility:false})
    .belowTokens()
    .scaleToObject(1)
    .filter("Glow", { color: "#ffffff", distance:4, outerStrength:4, innerStrength:0 ,knockout:true})
    .fadeIn(500)
    .fadeOut(500)
    .spriteRotation(-target.document.rotation)
    .persist()
    .zIndex(1)
    .waitUntilFinished()

  .thenDo(() => {

    Sequencer.EffectManager.endEffects({ name:`${target.document.name} Sanctuary`, object: target})  

  })

.play()