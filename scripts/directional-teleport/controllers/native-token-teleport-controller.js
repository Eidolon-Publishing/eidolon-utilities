import { createLogger } from "../../common/observability/logger.js";
import { resolveDestinationLevel } from "../model/destination-level.js";

import { transferTokenNative } from "./native-token-transfer-controller.js";

const defaultLogger = createLogger("teleport.native");
const pendingTeleports = new Map();

/** v14 transport: core placement/movement with verified cross-scene transfer and recovery. */
export async function teleportTokenNative(originToken, destinationRegion, user, options = {}) {
	const key = originToken.uuid;
	if (pendingTeleports.has(key)) return pendingTeleports.get(key);
	const operation = Promise.resolve().then(() => executeNativeTeleport(originToken, destinationRegion, user, options));
	pendingTeleports.set(key, operation);
	try { return await operation; }
	finally { pendingTeleports.delete(key); }
}

async function executeNativeTeleport(originToken, destinationRegion, user, {
	elevationMode = "clamp",
	panToToken = false,
	canvas = globalThis.canvas,
	executor = globalThis.game?.user,
	logger = defaultLogger,
	combats = globalThis.game?.combats ?? [],
} = {}) {
	logger = logger.withOperation?.() ?? logger;
	const originScene = originToken.parent;
	const destinationScene = destinationRegion.parent;
	const originLevel = originToken.level;
	const crossScene = originScene !== destinationScene;
	const context = {
		originToken: originToken.uuid,
		destinationRegion: destinationRegion.uuid,
		originLevel,
		elevationMode,
		runtime: globalThis.game?.version,
	};
	let destinationToken;
	try {
		if (typeof destinationRegion.teleportToken !== "function" || typeof destinationRegion.clone !== "function") {
			throw new Error("Native Region teleportation is unavailable on this Foundry runtime.");
		}
		const level = resolveDestinationLevel(originToken, destinationRegion);
		if (elevationMode !== "bottom" && elevationMode !== "clamp") {
			throw new Error(`Unknown teleport elevation mode: ${elevationMode}`);
		}
		const bottom = destinationRegion.elevation.bottom;
		Object.assign(context, { destinationLevel: level });

		// Elevators land at the authored bottom, even when descending from above it.
		// Core accepts ephemeral Regions: a landing plane preserves that rule without
		// changing the source Region or moving the Token twice. Directional travel and
		// unbounded elevator stops use core's native, depth-aware elevation clamping.
		const placementRegion = elevationMode === "bottom" && Number.isFinite(bottom)
			? destinationRegion.clone({ elevation: { bottom, top: bottom, topInclusive: true } })
			: destinationRegion;
		const placementOptions = { level, placement: "random", snap: true, avoidOccupied: false, pan: false };
		destinationToken = crossScene
			? await transferTokenNative(originToken, placementRegion, placementOptions, { executor, combats })
			: await placementRegion.teleportToken(originToken, placementOptions);
		if (destinationToken.level !== level || !destinationToken.testInsideRegion(placementRegion)) {
			throw new Error("Native teleport did not establish the requested destination membership.");
		}
	} catch (error) {
		logger.error("Native teleport failed.", error, { ...context, retainedDestination: error.destinationToken });
		throw error;
	}

	const destination = {
		x: destinationToken.x,
		y: destinationToken.y,
		elevation: destinationToken.elevation,
		level: destinationToken.level,
	};
	logger.event("teleport.completed", { ...context, destinationToken: destinationToken.uuid, crossScene });

	// View synchronization is separate from the completed document operation. A
	// canvas failure must not present an already completed teleport as retryable.
	try {
		const viewOptions = { level: destination.level, controlledTokens: [destinationToken.id] };
		if (user.isSelf && originScene.isView && canvas?.level?.id === originLevel) {
			if (crossScene || originLevel !== destination.level) await destinationScene.view(viewOptions);
			if (panToToken && typeof canvas?.animatePan === "function") {
				const { x, y } = destinationToken.getCenterPoint();
				await canvas.animatePan({ x, y });
			}
		} else if (!user.isSelf && executor?.isGM && user.viewedScene === originScene.id
			&& (crossScene || user.viewedLevel === originLevel)) {
			destinationScene.pullUsers([user], viewOptions);
		}
	} catch (error) {
		logger.error("Token teleported, but its destination view could not be synchronized.", error, {
			...context, destinationToken: destinationToken.uuid, teleportCompleted: true,
		});
	}
	return { destinationToken, destination, crossScene };
}
