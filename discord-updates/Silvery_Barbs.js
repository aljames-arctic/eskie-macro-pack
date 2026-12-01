//Last Updated: 9/22/2026
//Author: .eskie

const target = Array.from(game.user.targets)[0];
const ally = Array.from(game.user.targets)[1];

new Sequence()

    .effect()
        .file(`eskie.casting.arcane.01.side.one_shot.white`)
        .attachTo(token)
        .rotateTowards(target)
        .scaleToObject(1.25)
        .spriteOffset({x:-0.15},{gridUnits:true})
        .opacity(0.8)

    .wait(750)

    .motion()
        .on(target)
        .oscillate({
            period: 500,
            waveform: "sine",
            rotation: { amplitude: 2 },
            duration: 1500
        })

    .effect()
        .file("eskie.aura.token.ribbon.02.blue")
        .attachTo(target, {bindAlpha: false, bindRotation:false})
        .scaleToObject(1.55)
        .filter("ColorMatrix", { brightness:1.5, saturate:-0.75}) 
        .opacity(0.75)
        .rotate(180)
        .zIndex(1)
        .duration(950)

    .effect()
        .file("eskie.star.twinkling_star.02.blue")
        .attachTo(target, {bindAlpha: false, bindRotation:false})
        .scaleToObject(1.75)
        .filter("ColorMatrix", { brightness:2, saturate:-0.75}) 
        .belowTokens()

    .effect()
        .file("jb2a.extras.tmfx.inflow.circle.04")
        .attachTo(target, {bindAlpha: false, bindRotation:false})
        .scaleToObject(1)
        .mask()
        .opacity(0.85)
        .fadeIn(500)
        .fadeOut(500)
        .duration(2000)

    .wait(1000)

    .motion()
        .delay(250)
        .on(ally)
        .oscillate({
        period: 500,
        waveform: "sine",
        y: { amplitude: -8 },
        duration: 250
        })

    .effect()
        .file("eskie.aura.token.ribbon.02.blue")
        .attachTo(ally, {bindRotation:false})
        .scaleToObject(1.55)
        .filter("ColorMatrix", { brightness:1.5, saturate:-0.75}) 
        .opacity(0.75)
        .zIndex(1)
        .duration(950)

    .effect()
        .file("eskie.buff.one_shot.simple.blue")
        .attachTo(ally, {bindRotation:false})
        .scaleToObject(1)
        .filter("ColorMatrix", { brightness:1.5, saturate:-0.75}) 

.play()