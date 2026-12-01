//Last Updated: 9/23/2026
//Author: .eskie

new Sequence()

    .effect()
        .copySprite(token)
        .atLocation(token)
        .duration(500)
        .fadeOut(500)
        .repeats(16,100,100)
        .belowTokens()
        .opacity(0.25)
        .tint("#fed401")
        .filter("ColorMatrix", { brightness:1.5})

    .motion()
        .delay(50)
        .on(token)
        .oscillate({
            period:250,
            waveform: "sine",
            y: { amplitude: -8 },
            duration:500,
        })
        .oscillate({
            period:500,
            waveform: "sine",
            x: { amplitude: 24 },
            duration:500,
        })

    .effect()
        .file("eskie.smoke.07.white")
        .atLocation(token)
        .scaleToObject(2.5)
        .belowTokens()
        .opacity(0.2)
        .tint("#fed401")
        .filter("ColorMatrix", { brightness:2})

    .effect()
        .file("eskie.nature.flower.particle.01.red")
        .attachTo(token)
        .scaleToObject(1.5)
        .fadeIn(250, {ease:"easeOutQuint"})
        .fadeOut(1000, {ease:"easeOutSine"})
        .playbackRate(1.75)
        .animateProperty("sprite", "position.y", {from: 0, to:-0.25,  duration: 1400, gridUnits: true, ease:"easeOutSine"})
        .duration(3500)

    .effect()
        .file("eskie.aura.token.ribbon.02.teal")
        .attachTo(token)
        .scaleToObject(1.55)
        .filter("ColorMatrix", { brightness:1.5, hue: 220})
        .opacity(0.6)
        .zIndex(1)

.play()