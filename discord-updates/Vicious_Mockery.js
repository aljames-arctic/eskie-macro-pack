//Last Updated: 9/22/2026
//Author: .eskie

let target = Array.from(game.user.targets)[0];

new Sequence()

    .effect()
        .file("eskie.emote.shout.01")
        .atLocation(token)
        .scaleToObject(1.25)
        .scaleIn(0, 500, {ease: "easeOutCubic"})
        .filter("ColorMatrix", { hue: 210}) 
        .spriteOffset({x:0.3,y:-0.3}, {gridUnits:true})
        .animateProperty("sprite", "position.y", { from: 0, to: -0.1, duration: 500, gridUnits: true, ease: "easeOutCubic" })
        .animateProperty("sprite", "position.x", { from: 0, to: 0.1, duration: 500, gridUnits: true, ease: "easeOutCubic" })
        .fadeOut(500)
        .duration(500)
        .waitUntilFinished(-250)

    .effect()
        .file("jb2a.soundwave.02.purple")
        .atLocation(token)
        .scaleToObject(1.5)
        .startTime(2000)
        .belowTokens()

    .effect()
        .file("eskie.damage.psychic.01.pink")
        .attachTo(target)
        .scaleToObject(0.8)
        .zIndex(0)

    .effect()
        .copySprite(target)
        .attachTo(target)
        .scaleToObject(1,{considerTokenScale:true})
        .loopProperty("sprite", "position.x", { from: -0.05, to: 0.05, duration: 50, pingPong: true, gridUnits: true})
        .opacity(0.5)
        .spriteRotation(-target.document.rotation)
        .duration(1000)
        .fadeOut(250)

    .effect()
        .file("eskie.symbol.evil_face.01.purple")
        .attachTo(target, {offset: {x:0.3,y:0.1}, gridUnits:true, bindRotation:false})
        .scaleToObject()
        .spriteRotation(15)
        .zIndex(1)

    .effect()
        .delay(100)
        .file("eskie.symbol.evil_face.01.purple")
        .attachTo(target, {offset: {x:-0.35,y:-0.1}, gridUnits:true, bindRotation:false})
        .scaleToObject()
        .spriteRotation(-25)
        .zIndex(1)

    .effect()
        .delay(200)
        .file("eskie.symbol.evil_face.01.purple")
        .attachTo(target, {offset: {x:0.15,y:-0.35}, gridUnits:true, bindRotation:false})
        .scaleToObject()
        .spriteRotation(15)
        .zIndex(1)

.play()