import { MODULE_ID, SECONDS } from '../../lib/constants.js';
import { adapter } from '../../adapters/index.js';
import { log } from '../../lib/logger.js';
import { matt } from './matt-tiles.js';

export const MOVEMENT_FLAG_KEY = 'movementEffects';

export interface TokenMovementContext {
    origin: { x: number; y: number };
    destination: { x: number; y: number };
    waypoints: Array<{ x: number; y: number }>;
    delta: { x: number; y: number };
    distance: number;
    rotation: number;
    travelTime: number;
    label: string;
    movementId: string | null;
}

export interface MovementEffectRegistration {
    id: string;
    handler: string;
    config: Record<string, unknown>;
}

export type MovementEffectHandler = (
    token: Token,
    movement: TokenMovementContext,
    config: Record<string, unknown>
) => void | Promise<unknown>;

const handlers = new Map<string, MovementEffectHandler>();
const pendingRegistrations = new Map<string, Map<string, MovementEffectRegistration>>();
const fallbackRegistrations = new Map<string, Map<string, MovementEffectRegistration>>();
const lastProcessedMovementIds = new Map<string, string>();
let hooksInitialized = false;

function toSafeFlagKey(id: string): string {
    return id.replace(/[^a-zA-Z0-9_-]/g, '_');
}

function getLabel(id: string, token: Token): string {
    return `${id} - ${token.id}`;
}

function stripNonSerializableConfig(config: Record<string, unknown>): Record<string, unknown> {
    const { info: _info, ...rest } = config;
    return rest;
}

function readStoredRegistrations(tokenDoc: TokenDocument): Record<string, MovementEffectRegistration> {
    const raw = tokenDoc.getFlag?.(MODULE_ID, MOVEMENT_FLAG_KEY) as Record<string, MovementEffectRegistration> | undefined;
    if (!raw) return {};
    const valid: Record<string, MovementEffectRegistration> = {};
    for (const [key, entry] of Object.entries(raw)) {
        if (entry?.handler && entry?.id) {
            valid[key] = entry;
        }
    }
    return valid;
}

function getActiveRegistrationsForToken(tokenDoc: TokenDocument): MovementEffectRegistration[] {
    const merged = new Map<string, MovementEffectRegistration>();
    const stored = readStoredRegistrations(tokenDoc);
    for (const [key, entry] of Object.entries(stored)) {
        merged.set(key, entry);
    }
    const tokenId = tokenDoc.id;
    if (tokenId) {
        const pending = pendingRegistrations.get(tokenId);
        if (pending) {
            for (const [key, entry] of pending.entries()) {
                merged.set(key, entry);
            }
        }
        const fallback = fallbackRegistrations.get(tokenId);
        if (fallback) {
            for (const [key, entry] of fallback.entries()) {
                merged.set(key, entry);
            }
        }
    }
    return Array.from(merged.values());
}

function isTeleportMovement(movement: any): boolean {
    const passedWaypoints = movement?.passed?.waypoints;
    if (!Array.isArray(passedWaypoints) || passedWaypoints.length <= 1) return false;
    const actions = (CONFIG as any)?.Token?.movement?.actions;
    if (!actions) return false;

    for (let i = 1; i < passedWaypoints.length; i++) {
        const actionName = passedWaypoints[i]?.action;
        if (!actionName || !actions[actionName]?.teleport) return false;
    }
    return true;
}

function computeTravelTime(
    token: Token,
    distancePx: number,
    gridSize: number,
    operation: any
): number {
    if (operation?.animate === false) return 0;

    const explicitDuration = operation?.animation?.duration;
    if (Number.isFinite(explicitDuration) && explicitDuration >= 0) {
        return explicitDuration;
    }

    const animName = (token as any).movementAnimationName ?? (token as any).animationName;
    const animCtx = animName ? (token as any).animationContexts?.get?.(animName) : null;
    if (animCtx) {
        const currentRemaining = Math.max(0, (animCtx.duration ?? 0) - (animCtx.time ?? 0));
        const chainedDuration = Array.isArray(animCtx.chain)
            ? animCtx.chain.reduce((sum: number, link: any) => sum + (link?.options?.duration ?? 0), 0)
            : 0;
        const totalLiveDuration = currentRemaining + chainedDuration;
        if (totalLiveDuration > 0) return totalLiveDuration;
    }

    const defaultSpeed = (CONFIG as any)?.Token?.movement?.defaultSpeed ?? 6;
    const tokenSpeed = operation?.animation?.movementSpeed
        ?? (token as any)._getAnimationMovementSpeed?.(operation?.animation ?? {})
        ?? defaultSpeed;
    const speedPxPerMs = (tokenSpeed * gridSize) / SECONDS;
    return speedPxPerMs > 0 ? distancePx / speedPxPerMs : 0;
}

function resolveMovementContext(
    token: Token,
    id: string,
    movement: any,
    operation: any
): TokenMovementContext | null {
    const gridSize = adapter.getGridSize();
    const { widthPx, heightPx } = adapter.getTokenDimensions(token);

    const toCenter = (pos: any): { x: number; y: number } => {
        const w = pos?.width !== undefined ? pos.width * gridSize : widthPx;
        const h = pos?.height !== undefined ? pos.height * gridSize : heightPx;
        return {
            x: (pos?.x ?? 0) + w / 2,
            y: (pos?.y ?? 0) + h / 2,
        };
    };

    const origin = toCenter(movement?.origin);
    const destination = toCenter(movement?.destination);
    const rawWaypoints = movement?.passed?.waypoints;
    const waypoints = Array.isArray(rawWaypoints) && rawWaypoints.length >= 2
        ? rawWaypoints.map(toCenter)
        : [origin, destination];

    let distance = 0;
    for (let i = 1; i < waypoints.length; i++) {
        distance += Math.hypot(
            waypoints[i].x - waypoints[i - 1].x,
            waypoints[i].y - waypoints[i - 1].y
        );
    }
    if (distance < 1) return null;

    const dx = origin.x - destination.x;
    const dy = origin.y - destination.y;
    const rotation = Math.atan2(dy, dx) * (180 / Math.PI);
    const travelTime = computeTravelTime(token, distance, gridSize, operation);
    if (travelTime <= 0) return null;

    return {
        origin,
        destination,
        waypoints,
        delta: { x: dx, y: dy },
        distance,
        rotation,
        travelTime,
        label: getLabel(id, token),
        movementId: movement?.id ?? null,
    };
}

function isAuthoritativeClient(user: any): boolean {
    const initiatingUserId = user?.id ?? (user ? String(user) : null);
    if (initiatingUserId) return initiatingUserId === game.user.id;
    const activeGm = (game.users as any)?.activeGM;
    if (activeGm) return game.user.id === activeGm.id;
    return Boolean(game.user.isGM);
}

function handleMoveToken(document: TokenDocument, movement: any, operation: any, user: any): void {
    if (!document || !isAuthoritativeClient(user)) return;
    if (operation?.animate === false || isTeleportMovement(movement)) return;

    const token = document.object;
    if (!token) return;

    const registrations = getActiveRegistrationsForToken(document);
    if (registrations.length === 0) return;

    const tokenId = document.id;
    if (!tokenId) return;

    const movementId = movement?.id ?? null;
    if (movementId && lastProcessedMovementIds.get(tokenId) === movementId) return;
    if (movementId) lastProcessedMovementIds.set(tokenId, movementId);

    for (const reg of registrations) {
        const handlerFn = handlers.get(reg.handler);
        if (!handlerFn) {
            log.warn(`Movement handler "${reg.handler}" is not registered for token "${token.name}".`);
            continue;
        }

        const context = resolveMovementContext(token, reg.id, movement, operation);
        if (!context) continue;

        log.debug(`Dispatching movement effect "${reg.handler}" for token "${token.name}"`, {
            distance: context.distance,
            travelTime: context.travelTime,
            rotation: context.rotation,
        });

        Promise.resolve(handlerFn(token, context, reg.config)).catch((err) => {
            log.error(`Movement effect "${reg.handler}" failed for token "${token.name}":`, err);
        });
    }
}

function handleDeleteToken(document: TokenDocument): void {
    if (!document?.id) return;
    pendingRegistrations.delete(document.id);
    fallbackRegistrations.delete(document.id);
    lastProcessedMovementIds.delete(document.id);
}

/**
 * Registers Foundry's native `moveToken` and `deleteToken` hooks once per session.
 */
export function initTokenMovementHooks(): void {
    if (hooksInitialized) return;
    hooksInitialized = true;
    Hooks.on('moveToken' as any, handleMoveToken as any);
    Hooks.on('deleteToken' as any, handleDeleteToken as any);
}

/**
 * Registers a named movement handler callback invoked whenever a tracked token moves.
 */
function registerHandler(name: string, handler: MovementEffectHandler): void {
    handlers.set(name, handler);
}

/**
 * Activates native movement tracking for an effect on a token.
 * Stores the entry in memory immediately (zero startup delay) and persists it to the TokenDocument flag.
 */
async function start(
    token: Token,
    handler: string,
    config: Record<string, unknown> = {}
): Promise<void> {
    initTokenMovementHooks();
    const tokenId = token.id;
    if (!tokenId) return;

    const id = String(config.id ?? handler);
    const safeKey = toSafeFlagKey(id);
    const entry: MovementEffectRegistration = {
        id,
        handler,
        config: stripNonSerializableConfig(config),
    };

    const doc = token.document as any;
    if (doc?.setFlag && doc?.getFlag) {
        let tokenPending = pendingRegistrations.get(tokenId);
        if (!tokenPending) {
            tokenPending = new Map<string, MovementEffectRegistration>();
            pendingRegistrations.set(tokenId, tokenPending);
        }
        tokenPending.set(safeKey, entry);

        try {
            const existing = readStoredRegistrations(token.document);
            await doc.setFlag(MODULE_ID, MOVEMENT_FLAG_KEY, {
                ...existing,
                [safeKey]: entry,
            });
        } finally {
            tokenPending.delete(safeKey);
            if (tokenPending.size === 0) pendingRegistrations.delete(tokenId);
        }
        return;
    }

    let tokenFallback = fallbackRegistrations.get(tokenId);
    if (!tokenFallback) {
        tokenFallback = new Map<string, MovementEffectRegistration>();
        fallbackRegistrations.set(tokenId, tokenFallback);
    }
    tokenFallback.set(safeKey, entry);
}

/**
 * Deactivates native movement tracking for an effect on a token and cleans up any legacy MATT tiles.
 */
async function stop(token: Token, id: string): Promise<void> {
    const tokenId = token.id;
    const safeKey = toSafeFlagKey(id);
    if (tokenId) {
        const tokenPending = pendingRegistrations.get(tokenId);
        if (tokenPending) {
            tokenPending.delete(safeKey);
            if (tokenPending.size === 0) pendingRegistrations.delete(tokenId);
        }
        const tokenFallback = fallbackRegistrations.get(tokenId);
        if (tokenFallback) {
            tokenFallback.delete(safeKey);
            if (tokenFallback.size === 0) fallbackRegistrations.delete(tokenId);
        }
    }

    const existing = readStoredRegistrations(token.document);
    if (safeKey in existing) {
        delete existing[safeKey];
        const doc = token.document as any;
        if (Object.keys(existing).length === 0) {
            await doc?.unsetFlag?.(MODULE_ID, MOVEMENT_FLAG_KEY);
        } else {
            await doc?.update?.({
                [`flags.${MODULE_ID}.${MOVEMENT_FLAG_KEY}.-=${safeKey}`]: null,
            });
        }
    }

    // Clean up any legacy MATT movement tiles left over from prior versions
    if (game.modules.get('tagger')?.active) {
        const label = getLabel(id, token);
        const legacyTiles = Tagger.getByTag(label);
        if (Array.isArray(legacyTiles) && legacyTiles.length > 0) {
            await matt.movement.stop(token, label);
        }
    }
}

/**
 * Resets internal movement tracking caches (for unit tests).
 */
export function resetTokenMovementState(): void {
    pendingRegistrations.clear();
    fallbackRegistrations.clear();
    lastProcessedMovementIds.clear();
}

export const tokenMovement = {
    init: initTokenMovementHooks,
    registerHandler,
    start,
    stop,
    getLabel,
    handleMoveToken,
};
