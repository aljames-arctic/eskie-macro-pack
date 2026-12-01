import { BaseFoundryAdapter } from './base-foundry-adapter.js';

/**
 * Foundry VTT V13 platform baseline adapter.
 * Extends BaseFoundryAdapter and provides namespaced constructors, modern UUID resolution,
 * plural combatant lookup, top-left tile math, MeasuredTemplate extraction, and -= deletion syntax for Foundry V13.
 */
export class FoundryV13Adapter extends BaseFoundryAdapter {
    /**
     * The active ContextMenu constructor in v13+.
     */
    override get ContextMenu(): any {
        return foundry.applications.ux.ContextMenu.implementation;
    }

    /**
     * The active KeyboardManager constructor in v13+.
     */
    override get KeyboardManager(): any {
        return (foundry.helpers as any)?.interaction?.KeyboardManager?.implementation ?? KeyboardManager;
    }

    /**
     * The active Token placeable constructor in v13+.
     */
    override get Token(): any {
        return foundry.canvas.placeables.Token.implementation;
    }

    /**
     * The active Tile placeable constructor in v13+.
     */
    override get Tile(): any {
        return foundry.canvas.placeables.Tile.implementation;
    }

    /**
     * The active FilePicker constructor / implementation in v13+.
     */
    override get FilePicker(): any {
        return foundry.applications.apps.FilePicker.implementation;
    }

    /**
     * The active TextEditor constructor / implementation in v13+.
     */
    override get TextEditor(): any {
        return foundry.applications.ux.TextEditor.implementation;
    }

    /**
     * Safely resolve a document from UUID synchronously using standard V13+ foundry.utils.fromUuidSync.
     * @param {string} uuid Document UUID
     * @param {Object} [options={}] Resolution options
     * @returns {Document|null}
     */
    override fromUuidSync(uuid: string, options: any = {}): any {
        return foundry.utils.fromUuidSync(uuid, options);
    }

    /**
     * Safely resolve a document from UUID asynchronously using standard V13+ foundry.utils.fromUuid.
     * @param {string} uuid Document UUID
     * @param {Object} [options={}] Resolution options
     * @returns {Promise<Document|null>}
     */
    override async fromUuid(uuid: string, options: any = {}): Promise<any> {
        return foundry.utils.fromUuid(uuid, options);
    }

    /**
     * Retrieve all combatants associated with a token in combat using native V13+ Combat#getCombatantsByToken.
     * @param {Combat} combat Target combat encounter
     * @param {Token} token Target Token placeable
     * @returns {Combatant[]}
     */
    override getCombatantsByToken(combat: Combat, token: Token): Combatant[] {
        if (!combat || !token) return [];
        return (combat as any).getCombatantsByToken(token);
    }

    /**
     * Preload Handlebars templates in Foundry V13+ using namespaced foundry.applications.handlebars.loadTemplates.
     * @override
     * @param {string[]} paths Array of template paths
     * @returns {Promise<Function[]>}
     */
    override async loadTemplates(paths: string[]): Promise<Function[]> {
        return foundry.applications.handlebars.loadTemplates(paths);
    }

    /* -------------------------------------------- */
    /*  Tile Anchor & Coordinate Math (V13)         */
    /* -------------------------------------------- */

    /**
     * Calculate reveal tile placement offset for Foundry V13 (top-left anchor (0, 0)).
     * Compares token/tile size and scale to offset top-left origin.
     *
     * @param {PlaceableObject} object Token or Tile placeable
     * @param {number} [scale=1] Additional scale multiplier
     * @returns {{x: number, y: number}} Offset coordinates
     */
    override getRevealOffset(object: any, scale = 1) {
        if (!object) return { x: 0, y: 0 };
        const doc = object.document;
        const isToken = this.isDocumentOfType(object, 'Token');
        const widthAdjustment = isToken ? this.getGridSize() : 1;
        const scaleXY = doc.texture?.scaleX ?? 1;
        const totalScale = scaleXY * scale;
        const objX = object.x;
        const objY = object.y;
        const docWidth = doc.width ?? 1;
        const docHeight = doc.height ?? 1;

        return {
            x: objX - (widthAdjustment * docWidth * (totalScale - 1) / 2),
            y: objY - (widthAdjustment * docHeight * (totalScale - 1) / 2)
        };
    }

    /**
     * Calculate shape tile placement offset for Foundry V13 (top-left anchor (0, 0)).
     *
     * @param {PlaceableObject} object Token or Tile placeable
     * @returns {{x: number, y: number}} Offset coordinates
     */
    override getShapeOffset(object: any) {
        if (!object) return { x: 0, y: 0 };
        return {
            x: object.x,
            y: object.y
        };
    }

    /* -------------------------------------------- */
    /*  Template Position Extraction (V13)          */
    /* -------------------------------------------- */

    /**
     * Gets position coordinates from a MeasuredTemplate or Tile document/placeable.
     *
     * @param {MeasuredTemplate} template The MeasuredTemplate placeable or document
     * @param {Object} [config={}] Configuration options
     * @returns {[ {x: number, y: number}, {x: number, y: number}, {x: number, y: number} ]} Array of [primary, secondary, center] coordinates
     */
    override getTemplatePosition(template: any, config: any = {}): any {
        if (!template || typeof template !== 'object') return [];

        const doc = template.document ? template.document : template;
        const placeable = template.object ? template.object : (template.document ? template : null);

        const isTile = this.isDocumentOfType(template, 'Tile') || doc?.documentName === 'Tile' || Boolean(doc?.texture && !doc?.shapes);
        if (isTile) {
            const center = this.getCenter(template);
            const token = config.token ?? config.sourceToken;
            const tokenCenter = token ? this.getCenter(token) : null;
            const primary = tokenCenter ?? center;
            let secondary = tokenCenter ? center : undefined;
            if (tokenCenter && secondary && Math.hypot(secondary.x - primary.x, secondary.y - primary.y) < 1) {
                secondary = { x: primary.x + this.getGridSize(), y: primary.y };
            }
            return this.resolveDistinctPositions([primary, secondary, center], config, template);
        }

        const farpoint = placeable?.ray?.B ?? doc?.ray?.B ?? template.ray?.B;

        let primary = {
            x: doc.x ?? placeable?.x ?? 0,
            y: doc.y ?? placeable?.y ?? 0
        };

        const distance = (doc.distance !== undefined && doc.distance > 0)
            ? doc.distance
            : ((placeable?.distance !== undefined && placeable.distance > 0) ? placeable.distance : (config.distance ?? 0));
        const direction = doc.direction ?? placeable?.direction ?? config.direction ?? 0;
        const { size: gridSize, distance: gridDistance } = this.getSceneDimensions(canvas?.scene);
        const distancePx = (distance / gridDistance) * gridSize;
        const rad = (direction * Math.PI) / 180;

        let secondary;
        if (farpoint && (farpoint.x !== primary.x || farpoint.y !== primary.y)) {
            secondary = { x: farpoint.x, y: farpoint.y };
        } else if (distancePx > 0) {
            secondary = {
                x: primary.x + Math.cos(rad) * distancePx,
                y: primary.y + Math.sin(rad) * distancePx
            };
        } else {
            const token = config.token ?? config.sourceToken;
            const tokenCenter = token ? this.getCenter(token) : null;
            if (tokenCenter && Math.hypot(primary.x - tokenCenter.x, primary.y - tokenCenter.y) >= 1) {
                secondary = primary;
                primary = { x: tokenCenter.x, y: tokenCenter.y };
            }
        }

        let center: { x: number; y: number };
        if (doc.t === 'circle') {
            center = { x: primary.x, y: primary.y };
        } else if (doc.t === 'rect' && secondary) {
            center = {
                x: (primary.x + secondary.x) / 2,
                y: (primary.y + secondary.y) / 2
            };
        } else {
            const width = doc.width ?? placeable?.width ?? 0;
            const height = Math.sqrt(Math.max(0, distance * distance - width * width));
            center = {
                x: primary.x + (width / 2) * (gridSize / gridDistance),
                y: primary.y + (height / 2) * (gridSize / gridDistance)
            };
        }

        return [primary, secondary, center];
    }

    /**
     * Extracts the effective radius (in scene grid distance units) from a Foundry V13 MeasuredTemplate.
     * Circular templates return `distance`; rectangular templates convert diagonal `distance` to half-side.
     *
     * @param {MeasuredTemplate|MeasuredTemplateDocument|null} template Target template placeable or document
     * @returns {number|null} Effective radius in scene distance units, or null if unavailable
     */
    override getTemplateRadius(template: any): number | null {
        if (!template) return null;
        const doc = template.document ? template.document : template;
        const distance = Number(doc.distance);
        if (!Number.isFinite(distance) || distance <= 0) return null;

        if (doc.t === 'rect') {
            return Math.sqrt((distance * distance) / 2) / 2;
        }
        return distance;
    }

    /* -------------------------------------------- */
    /*  Scene Background (V13)                      */
    /* -------------------------------------------- */

    /**
     * Retrieve the background texture and offsets for a scene on Foundry V13 (Scene#background).
     * @param {Scene} [scene=canvas.scene] Target scene document
     * @param {Level|null} [_level=null] Unused in V13
     * @returns {{ src: string|null, offsetX: number, offsetY: number }}
     */
    override getSceneBackground(scene: any = canvas?.scene, _level: any = null): any {
        if (!scene) return { src: null, offsetX: 0, offsetY: 0 };
        const bg = scene.background;
        const src = typeof bg?.src === 'string' ? bg.src : (typeof bg === 'string' ? bg : null);
        return {
            src,
            offsetX: Number(bg?.offsetX ?? 0),
            offsetY: Number(bg?.offsetY ?? 0)
        };
    }

    /* -------------------------------------------- */
    /*  Document Deletion Format (V13)              */
    /* -------------------------------------------- */

    /**
     * Format a document update payload to delete/remove a specific property key.
     * In Foundry V13, formats using "-=<keyId>" deletion syntax.
     *
     * @param {string} path Dot-delimited parent property path (e.g. "flags.eskie-macros.token-masks")
     * @param {string} keyId The property key to delete
     * @returns {Record<string, *>} Update dictionary
     */
    override formatDeletionUpdate(path: string, keyId: string): Record<string, any> {
        const fullKey = path ? `${path}.-=${keyId}` : `-=${keyId}`;
        return { [fullKey]: null };
    }

    /**
     * Test whether a 2D/3D point is contained within a placeable or document on Foundry V13+.
     * Leverages native RegionDocument#testPoint(point: ElevatedPoint) for exact polygonal containment.
     * Note: Region#testPoint was deprecated in Version 13 in favor of RegionDocument#testPoint.
     * @override
     * @param {PlaceableObject|Document|null} object Target placeable or document
     * @param {{ x: number, y: number, elevation?: number }} point Point coordinates
     * @returns {boolean}
     */
    override containsPoint(object: any, point: any): boolean {
        if (!object || !point) return false;
        const doc = object.document ? object.document : object;
        const isRegion = doc.documentName === 'Region' || Boolean(doc.shapes) || Boolean(object.shapes);
        if (isRegion) {
            const elevatedPoint = point.elevation !== undefined
                ? point
                : (typeof point.x === 'number' && typeof point.y === 'number' ? { ...point, elevation: 0 } : point);

            if (typeof doc.testPoint === 'function') {
                return Boolean(doc.testPoint(elevatedPoint));
            }

            const placeable = object.object ?? doc.object ?? object;
            if (typeof placeable?.testPoint === 'function') {
                return Boolean(placeable.testPoint(point, point.elevation));
            }
        }
        return super.containsPoint(object, point);
    }
}
