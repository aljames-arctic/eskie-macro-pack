//Last Updated: 12/12/2026
//Author: .eskie

let target = Array.from(game.user.targets)[0];

let activeEffect = Sequencer.EffectManager.getEffects({ name: `Interstellar Void ${target.document.name}`, object: target }).length > 0;

if (!activeEffect) {
  
  new Sequence()

    .effect()
      .file("jb2a.extras.tmfx.border.circle.outpulse.01.normal")
      .atLocation(target)
      .scaleToObject(1.75)
      .belowTokens()
            .filter("ColorMatrix", { brightness:0})

        .effect()
      .file("eskie.aura.twilight.03.black")
      .attachTo(target)
      .scaleToObject(1.3)
      .opacity(0.75)
      .mask()

    .effect()
      .delay(250)
      .file("eskie.damage.cold.01.darkpurple")
      .attachTo(target)
      .scaleToObject(1.5)
      .filter("ColorMatrix", { hue:35})
      .zIndex(0)

    .effect()
      .delay(150)
      .copySprite(target)
      .attachTo(target)
      .scaleToObject(1,{considerTokenScale:true})
      .loopProperty("sprite", "position.x", { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true})
      .opacity(0.25)
      .duration(1000)
      .fadeOut(750)
      
    .effect()
      .name(`Interstellar Void ${target.document.name}`)
      .file("eskie.aura.token.twilight.04.black")
      .attachTo(target)
      .scaleToObject(1.55)
      .persist()
      .zIndex(1)
    
  .play()

}  else {
    
  Sequencer.EffectManager.endEffects({ name: `Interstellar Void ${target.document.name}`,object: target});
  
}