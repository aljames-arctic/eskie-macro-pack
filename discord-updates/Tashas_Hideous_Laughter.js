//Last Updated: 9/22/2026
//Author: .eskie

let target = Array.from(game.user.targets)[0];

let activeEffect = Sequencer.EffectManager.getEffects({ name: `${target.document.name} Hideous Laughter`, object: target }).length > 0;

if (!activeEffect) {

    new Sequence()

        .effect()
            .file("eskie.aura.token.ribbon.02.teal")
            .attachTo(target, {bindAlpha: false, bindRotation:false})
            .scaleToObject(1.55)
            .filter("ColorMatrix", { brightness:1.5, hue: 220})
            .opacity(0.75)
            .zIndex(1.1)
            .duration(950)

        .effect()
            .file("eskie.star.twinkling_star.01.yellowwhite")
            .attachTo(target, {bindAlpha: false, bindRotation:false})
            .scaleToObject(1.55)
            .zIndex(1)

        .effect()
            .file(`eskie.casting.arcane.01.side.one_shot.yellow`)
            .attachTo(token)
            .rotateTowards(target)
            .scaleToObject(1.25)
            .spriteOffset({x:-0.15},{gridUnits:true})

        .effect()
            .delay(750)
            .file("jb2a.impact.002.yellow")
            .attachTo(target, {bindAlpha:false})
            .scaleToObject(1.75)

        .effect()
            .copySprite(target)
            .atLocation(target, {bindAlpha:false})
            .scaleToObject(0.9)
            .duration(1000)
            .opacity(0.75)
            .filter("ColorMatrix", {brightness: 0, saturate: -1})
            .filter("Blur", { blurX: 10, blurY: 10 })
            .belowTokens()

        .motion()
            .on(target)
            .moveTo( {x:target.x,y:target.y-(256/10)}, { duration: 750, ease: "easeOutCubic", returnDuration: 250, easeOut: "easeOutCubic" })
            .oscillate({
                period: 2000,
                waveform: "sine",
                rotation: { amplitude: 20 },
                duration: 1000
            })

        .animation()
            .delay(750)
            .on(target)
            .rotate(70)

        .motion()
            .name(`${target.document.name} Hideous Laughter`)
            .delay(900)
            .on(target)
            .oscillate({
                period: 500,
                waveform: "sine",
                x: { amplitude: 20 },
                rotation: { amplitude: 35 },
            })
        .persist()

        .effect()
            .delay(750)
            .name(`${target.document.name} Hideous Laughter`)
            .file("eskie.emote.laugh.02.yellow")
            .attachTo(target, {offset: {x:0.5, y:-0.25}, gridUnits:true, bindAlpha:false, bindRotation: false})
            .scaleToObject(0.75)
            .scaleIn(0, 500, {ease: "easeOutCubic"})
            .zIndex(2)
            .persist()
            .waitUntilFinished()

        .animation()
            .on(target)
            .rotate(0)

        .thenDo(() => {

            Sequencer.EffectManager.endEffects({ name: `${target.document.name} Hideous Laughter`})  

            Sequencer.MotionManager.endAllMotions()

        })
        
    .play()

} else {

    Sequencer.EffectManager.endEffects({ name: `${target.document.name} Hideous Laughter`, object:target})  
    
    Sequencer.MotionManager.endMotions({ name: `${target.document.name} Hideous Laughter`, object:target})

}