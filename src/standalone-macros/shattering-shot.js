// Standalone Macro: Shattering Shot
// Original Author: .eskie
// Modular Conversion: bakanabaka

if (!game.modules.get('sequencer')?.active) {
    return ui.notifications.error("The 'Shattering Shot' macro requires the 'Sequencer' module to be installed and active!");
}

const token = canvas.tokens.controlled[0];
if (!token) return ui.notifications.warn('Please select a token!');

const closest = (path) => game.modules.get('eskie-macros')?.api?.util?.closest?.(path) ?? path;

const DEFAULT_RADIUS = 15;
const gridSize = canvas.grid.size;
const gridDistance = canvas.scene.grid.distance;
const targets = scope?.targets?.length ? scope.targets : Array.from(game.user.targets);

function parseTemplateCfgRadius(templateCfg) {
    if (!templateCfg) return null;
    const size = Number(templateCfg.size);
    if (!Number.isFinite(size) || size <= 0) return null;
    const tType = String(templateCfg.type ?? '').toLowerCase();
    return (tType === 'cube' || tType === 'square') ? size / 2 : size;
}

function getItemRadius(item, activity) {
    const actRadius = parseTemplateCfgRadius(activity?.target?.template);
    if (actRadius !== null) return actRadius;
    const activities = item?.system?.activities;
    if (activities) {
        const list = Array.isArray(activities)
            ? activities
            : (activities.values ? Array.from(activities.values()) : Object.values(activities));
        for (const act of list) {
            const parsed = parseTemplateCfgRadius(act?.target?.template);
            if (parsed !== null) return parsed;
        }
    }
    const dndRadius = parseTemplateCfgRadius(item?.system?.target?.template);
    if (dndRadius !== null) return dndRadius;
    const pf2eArea = Number(item?.system?.area?.value);
    return Number.isFinite(pf2eArea) && pf2eArea > 0 ? pf2eArea : null;
}

function resolveTemplateTarget(template) {
    if (!template) return null;
    const doc = template.document ? template.document : template;
    const isRegion = doc.documentName === 'Region' || Boolean(doc.shapes) || Boolean(template.shapes);
    if (isRegion) {
        const shapes = doc.shapes?.contents ?? doc.shapes ?? template.shapes ?? [];
        const shapeList = Array.isArray(shapes) ? shapes : (shapes.values ? Array.from(shapes.values()) : []);
        const shape = shapeList[0] ?? null;
        const center = {
            x: shape?.center?.x ?? shape?.x ?? doc.center?.x ?? template.center?.x ?? 0,
            y: shape?.center?.y ?? shape?.y ?? doc.center?.y ?? template.center?.y ?? 0,
        };
        let radiusPx = 0;
        if (shape?.type === 'circle' || (Number.isFinite(shape?.radius) && shape.radius > 0)) {
            radiusPx = Number(shape.radius);
        } else if (shape?.type === 'rectangle' && Number.isFinite(shape?.width)) {
            radiusPx = Math.max(Number(shape.width), Number(shape.height ?? shape.width)) / 2;
        }
        const radius = radiusPx > 0 ? (radiusPx / gridSize) * gridDistance : null;
        return { center, radius };
    }

    const distance = Number(doc.distance);
    const hasDist = Number.isFinite(distance) && distance > 0;
    let center = { x: doc.x ?? 0, y: doc.y ?? 0 };
    if (doc.t === 'rect' && hasDist) {
        const rad = ((doc.direction ?? 45) * Math.PI) / 180;
        const distPx = (distance / gridDistance) * gridSize;
        center = {
            x: center.x + (Math.cos(rad) * distPx) / 2,
            y: center.y + (Math.sin(rad) * distPx) / 2,
        };
    }
    const radius = hasDist
        ? (doc.t === 'rect' ? Math.sqrt((distance * distance) / 2) / 2 : distance)
        : null;
    return { center, radius };
}

const resolvedTemplate = resolveTemplateTarget(scope?.template ?? null);
const itemRadius = resolvedTemplate?.radius === null || resolvedTemplate === null
    ? getItemRadius(scope?.item ?? scope?.info?.item ?? null, scope?.activity ?? null)
    : null;
const radius = resolvedTemplate?.radius ?? itemRadius ?? scope?.radius ?? DEFAULT_RADIUS;

let targetPos = resolvedTemplate?.center ?? null;
if (!targetPos) {
    targetPos = await Sequencer.Crosshair.show({
        t: 'circle',
        distance: radius,
        label: 'Shattering Shot',
        icon: token.document.texture?.src ?? '',
    });
    if (!targetPos || targetPos.cancelled) return;
}

const diameterUnits = (radius * 2) / gridDistance;

const sequence = new Sequence();

// Lobbed explosive charge, aim flash, and mid-air snipe detonation
sequence
    .effect()
        .file(closest('jb2a.throwable.throw.dynamite.01.orange'))
        .atLocation(token)
        .stretchTo(targetPos)
        .waitUntilFinished(-750)

    .effect()
        .file(closest('eskie.casting.physical.02.center.one_shot.orange'))
        .atLocation(token)
        .startTime(250)
        .rotateTowards(targetPos)
        .scaleToObject(1.25, { considerTokenScale: true })
        .spriteOffset({ x: -0.25 }, { gridUnits: true })
        .zIndex(1)

    .wait(500)

    .effect()
        .file(closest('jb2a.bullet.Snipe.orange'))
        .atLocation(token)
        .stretchTo(targetPos)

    // Layered shrapnel blast matching blast radius
    .effect()
        .delay(100)
        .file(closest('jb2a.explosion.01.orange'))
        .atLocation(targetPos)
        .size(diameterUnits, { gridUnits: true })
        .zIndex(5)

    .effect()
        .delay(100)
        .file(closest('jb2a.explosion.shrapnel.bomb.01.red'))
        .atLocation(targetPos)
        .size(diameterUnits, { gridUnits: true })
        .zIndex(4)
        .filter('ColorMatrix', { saturate: 0.5, hue: 15 })

    .effect()
        .delay(100)
        .file(closest('jb2a.explosion.07.purplepink'))
        .atLocation(targetPos)
        .size(diameterUnits, { gridUnits: true })
        .playbackRate(1.5)
        .zIndex(3)
        .filter('ColorMatrix', { saturate: 0.5, hue: 110 });

// Concurrent hit shudder (.motion()) and fire damage burst on each affected target
for (const target of targets) {
    sequence
        .motion(target)
            .delay(150)
            .noise({ strength: 12, frequency: 20, duration: 400 })
        .effect()
            .delay(150)
            .file(closest('eskie.damage.fire.01.orange'))
            .atLocation(target)
            .scaleToObject(1.5, { considerTokenScale: true })
            .zIndex(2);
}

await sequence.play();
