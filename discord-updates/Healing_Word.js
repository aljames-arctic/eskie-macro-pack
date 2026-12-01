//Last Updated: 9/22/2026
//Author: .eskie

let target = Array.from(game.user.targets)[0];

let word = await new Promise((resolve) => {
  new Dialog({
    title: "🗣️ Healing Word ❤️",
    content: `
      <form>
        <div class="form-group">
          <label>What do you say?</label>
          <input type="text" name="word" value="" autofocus>
        </div>
      </form>
    `,
    buttons: {
      shout: {
        label: "Cast!",
        callback: (html) => {
          resolve(html.find('[name="word"]').val());
        }
      },
      cancel: {
        label: "Cancel",
        callback: () => resolve(null)
      }
    },
    default: "shout",
    close: () => resolve(null)
  }).render(true);
});

if (!word) return;

const style = {
    "fill": "#ffffff",
    "fontFamily": "Helvetica",
    "fontSize": 48*target.document.width,
    "strokeThickness": 0,
    fontWeight: "bold",

} 

const styleShadow = {
    "fill": "#000000",
    "fontFamily": "Helvetica",
    "fontSize": 48*target.document.width,
    "strokeThickness": 0,
    fontWeight: "bold",

}    

new Sequence()

    .effect()
        .file("eskie.emote.shout.01")
        .atLocation(token)
        .scaleToObject(1.25)
        .scaleIn(0, 500, {ease: "easeOutCubic"})
        .filter("ColorMatrix", { hue: 30}) 
        .spriteOffset({x:0.3,y:-0.3}, {gridUnits:true})
        .animateProperty("sprite", "position.y", { from: 0, to: -0.1, duration: 500, gridUnits: true, ease: "easeOutCubic" })
        .animateProperty("sprite", "position.x", { from: 0, to: 0.1, duration: 500, gridUnits: true, ease: "easeOutCubic" })
        .fadeOut(500)
        .duration(500)

    .effect()
        .file("eskie.pulse.energy.01.yellow")
        .attachTo(target, {offset: {y:-0.5},bindRotation:false, gridUnits:true})
        .scaleToObject(0.9)
        .zIndex(2)

    .effect()
        .file("jb2a.impact.010.green")
        .attachTo(target, {offset: {y:-0.5},bindRotation:false, gridUnits:true})
        .scaleToObject(1)
        .zIndex(2.1)

    .effect()
        .text(`${word}`, styleShadow)
        .attachTo(target, {offset: {y:-0},bindRotation:false, gridUnits:true})
        .animateProperty("sprite", "scale.x", { from: 1, to: 1.1, duration: 1000,  delay:500, ease: "easeInOutSine", gridUnits:true })
        .animateProperty("sprite", "scale.y", { from: 1, to: 1.1, duration: 1000,  delay:500, ease: "easeInOutSine", gridUnits:true })
        .filter("Blur", { blurX: 5, blurY: 5 })
        .spriteScale(0.45)
        .opacity(0.75)  
        .rotateIn(-10, 1000, {ease: "easeOutElastic"})
        .scaleIn(0, 500, {ease: "easeOutElastic"})
        .fadeOut(250)

    .effect()
        .text(`${word}`, style)
        .attachTo(target, {offset: {y:-0.5},bindRotation:false, gridUnits:true})
        .animateProperty("sprite", "position.y", { from: 0, to: 0.5, duration: 1000 , delay: 500, ease: "easeInOutSine", gridUnits:true})
        .animateProperty("sprite", "scale.x", { from: 1, to: 0.5, duration: 1000,  delay:500, ease: "easeInOutSine", gridUnits:true })
        .animateProperty("sprite", "scale.y", { from: 1, to: 0.5, duration: 1000,  delay:500, ease: "easeInOutSine", gridUnits:true })
        .filter("Glow", { color: 0xd3eb6a, distance: 5})
        .rotateIn(-10, 1000, {ease: "easeOutElastic"})
        .scaleIn(0, 500, {ease: "easeOutElastic"})
        .zIndex(1)
        .fadeOut(250)
        .waitUntilFinished(-250)

    .effect()
        .file("jb2a.healing_generic.200px.yellow02")
        .attachTo(target)
        .scaleToObject(0.8)
        .zIndex(2)

    .effect()
        .file("eskie.buff.one_shot.health.green")
        .attachTo(target)
        .scaleToObject(1)

    .effect()
        .copySprite(target)
        .opacity(0.5)
        .attachTo(target)
        .scaleToObject()
        .filter("Glow", { color: 0xd3eb6a, distance: 20 })
        .duration(1000)
        .fadeIn(500)
        .belowTokens()
        .fadeOut(500, {ease: "easeInSine"})

.play()