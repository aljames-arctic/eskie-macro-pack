//Last Updated: 9/23/2026
//Author: .eskie

//Set if target is hostile.
let hostile = true;

const target = Array.from(game.user.targets)[0];

let offsetX= token.document.width*0.75

new Sequence()

    .effect()
        .file("eskie.casting.physical.02.center.one_shot.yellow")
        .attachTo(token)
        .rotateTowards(target, {attachTo:true})
        .scaleToObject(1)
        .spriteOffset({x:0.9*token.document.width-offsetX},{gridUnits:true})
        .zIndex(2)

    .wait(250)

    .effect()
        .file("eskie.attack.melee.generic.01.slashing.medium.yellow.slow.03")
        .attachTo(token)
        .rotateTowards(target, {attachTo:true})
        .scaleToObject(1.5)
        .playbackRate(1.5)
        .spriteOffset({x:0.05-offsetX},{gridUnits:true})
        .zIndex(1)

    .effect()
        .delay(250)
        .file("eskie.attack.melee.generic.01.slashing.medium.yellow.fast.03")
        .attachTo(token)
        .rotateTowards(target, {attachTo:true})
        .scaleToObject(1.5)
        .playbackRate(1.5)
        .belowTokens()
        .spriteOffset({x:-0.1-offsetX},{gridUnits:true})
        .spriteRotation(180)
        .zIndex(1)

    .effect()
        .file("eskie.nature.flower.particle.01.red")
        .attachTo(token)
        .scaleToObject(1.5)
        .fadeIn(250, {ease:"easeOutQuint"})
        .fadeOut(1000, {ease:"easeOutSine"})
        .playbackRate(1.75)
        .animateProperty("sprite", "position.y", {from: 0, to:-0.25,  duration: 1000, gridUnits: true, ease:"easeOutSine"})
        .duration(2500)

    .wait(250)

    .effect()
        .file("eskie.lightning.02.purple")
        .attachTo(target, {bindRotation:false})
        .scaleToObject(0.75)
        .spriteScale({x:1,y:0.5})
        .tint("#db0f0f")      .spriteOffset({x:-0.3*target.document.width,y:-0.4*target.document.width},{gridUnits:true})
        .mirrorX()
        .spriteRotation(25)
        .playIf(hostile)

    .motion()
        .delay(400)
        .on(target)
        .noise({ strength: { x: 10, y: 4 }, frequency: 50, duration: 300, rotationStrength: 3 })
        .oscillate({
            period: 600,
            waveform: "sine",
            scale: { baseline: 1.0, amplitude: 0.05 },
            duration:300
        })
        .repeats(2,300,300)
        .playIf(hostile)

    .effect()
        .delay(400)
        .name("Angry")
        .file("eskie.emote.angry.02")
        .attachTo(target, { offset: { x: 0.3*target.document.width, y: -0.3*target.document.width }, gridUnits: true })
        .scaleToObject(0.8, { considerTokenScale: true })
        .rotate(-25)
        .scaleIn(0, 300, { ease: "easeOutBack" })
        .scaleOut(0, 300, { ease: "easeOutCubic" })
        .persist()
        .playIf(hostile)

    .effect()
        .file("eskie.lightning.02.purple")
        .attachTo(target, {bindRotation:false})
        .scaleToObject(0.75)
        .spriteScale({x:1,y:0.5})
        .tint("#ff7070")      .spriteOffset({x:-0.3*target.document.width,y:-0.4*target.document.width},{gridUnits:true})
        .mirrorX()
        .spriteRotation(25)
        .playIf(!hostile)

    .motion()
        .delay(400)
        .on(target)
        .moveTo( {x:target.x,y:target.y-canvas.grid.size*0.05}, { duration: 150, ease: "easeOutCubic" })
        .repeats(2,300,300)
        .playIf(!hostile)

    .effect()
        .name("Love")
        .file("eskie.emote.love.01")
        .attachTo(target,{offset:{x:0,y:-0.3*target.document.width},gridUnits:true})
        .scaleToObject(1,{considerTokenScale:true})
        .fadeIn(500)
        .fadeOut(500)
        .persist()
        .playIf(!hostile)

.play()