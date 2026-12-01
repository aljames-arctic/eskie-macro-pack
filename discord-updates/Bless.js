//Last Updated: 10/10/2026
//Author: .eskie

let targets = Array.from(game.user.targets);

new Sequence()

  .effect()
    .file(canvas.scene.background.src)
    .atLocation({x:(canvas.dimensions.width)/2,y:(canvas.dimensions.height)/2})
    .size({width:canvas.scene.width/canvas.grid.size, height:canvas.scene.height/canvas.grid.size}, {gridUnits: true})
    .fadeIn(1000)
    .fadeOut(2500)
    .filter("ColorMatrix", { brightness:0 })
    .belowTiles()
    .opacity(0.5)
    .spriteOffset({x:-canvas.scene.background.offsetX,y:-canvas.scene.background.offsetY})

  .thenDo(() => {

    targets.forEach(target => {  

      new Sequence()

        .effect()
          .file("jb2a.bless.200px.intro.yellow")
          .attachTo(target)
          .scaleToObject(1.65)
          .startTime(500)
          .belowTokens()

      .play()

    })  

  })

  .effect()
    .file(`eskie.casting.divine.01.center.one_shot.yellow`)
    .attachTo(token)
    .scaleToObject(1.25)

  .effect()
    .file("eskie.environment.lighting.god_ray.02.yellow")
    .atLocation(token)
    .size(18, {gridUnits:true})
    .fadeIn(1000, {ease: "easeInCubic"})
    .fadeOut(1500, {ease: "easeInSine"})
    .opacity(0.8)
    .spriteOffset({y:-3},{gridUnits:true})
    .aboveLighting()
    .duration(2500)

.play()