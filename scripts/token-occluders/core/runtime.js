import { isTokenOccluderActive } from "./flag-utils.js";
import {
	getTokenCenter,
	getTokenTestPoints,
	inspectWallIntersection
} from "../model/occlusion-geometry.js";
import { evaluateTokenOcclusionState } from "../model/token-occlusion-evaluator.js";
import { applyOccludedTokenVisibility } from "./visibility-application.js";
import { createLogger } from "../../common/observability/logger.js";

export { getTokenTestPoints, inspectWallIntersection, wallBlocksSegment } from "../model/occlusion-geometry.js";

const MODULE_ID = "eidolon-utilities";
const REFRESH_VISIBILITY_PATCH = Symbol("eidolonTokenOccluderRefreshVisibilityPatch");
const logger = createLogger("token-occluders");

let activeWallCache = null;
let debugEnabled = false;
let visibilityCheckCount = 0;

/**
 * Clear cached wall state so the next visibility check re-reads scene data.
 */
export function invalidateTokenOccluderCache() {
	activeWallCache = null;
}

/**
 * Ask Foundry to recompute token visibility.
 */
export function refreshTokenOccluders() {
	invalidateTokenOccluderCache();
	const perception = canvas?.perception;
	if (!perception?.update) return;

	try {
		perception.update({ refreshVisibility: true });
		return;
	} catch (error) {
		if (!String(error?.message ?? error).includes("refreshVisibility")) throw error;
	}

	perception.update({ refreshVision: true });
}

export function setTokenOccluderDebug(enabled) {
	debugEnabled = !!enabled;
	logger.info(`Token occluder debug ${debugEnabled ? "enabled" : "disabled"}.`);
	return debugEnabled;
}

export function getTokenOccluderDebugState() {
	return {
		debugEnabled,
		visibilityCheckCount,
		activeWallIds: getActiveOccluderWalls().map((wall) => wall.document.id),
		visionSourceIds: getVisionSources().map((source) => source.object?.id).filter(Boolean),
	};
}

/**
 * Patch the token visibility getter so flagged walls can suppress token
 * rendering without affecting LOS, fog, or lighting.
 */
export function patchTokenVisibilityGetter() {
	const owner = findRefreshVisibilityOwner();
	if (!owner) return false;
	if (owner[REFRESH_VISIBILITY_PATCH]) return true;

	const wrapper = function tokenOccluderRefreshVisibility(wrapped, ...args) {
		wrapped(...args);
		applyTokenOccluderVisibility(this);
	};

	if (game.modules.get("lib-wrapper")?.active && globalThis.libWrapper) {
		libWrapper.register(MODULE_ID, "Token.prototype._refreshVisibility", wrapper, "WRAPPER");
		owner[REFRESH_VISIBILITY_PATCH] = { mode: "libWrapper" };
		return true;
	}

	const original = owner._refreshVisibility;
	owner._refreshVisibility = function patchedTokenOccluderRefreshVisibility(...args) {
		original.apply(this, args);
		applyTokenOccluderVisibility(this);
	};
	owner[REFRESH_VISIBILITY_PATCH] = { mode: "direct", original };
	return true;
}

export function getOriginalTokenVisibility(token) {
	return token?.isVisible ?? null;
}

function findRefreshVisibilityOwner() {
	let proto = CONFIG?.Token?.objectClass?.prototype;
	while (proto) {
		if (typeof proto._refreshVisibility === "function") return proto;
		proto = Object.getPrototypeOf(proto);
	}
	return null;
}

function applyTokenOccluderVisibility(token) {
	visibilityCheckCount += 1;
	const coreVisible = token?.visible ?? false;
	if (!coreVisible) {
		if (debugEnabled) {
			logVisibilityCheck(token, false, {
				occluded: false,
				reason: "core-hidden",
				visionSourceCount: 0,
				wallCount: 0,
				viewers: [],
			});
		}
		return;
	}

	const occlusion = evaluateTokenOcclusion(token);
	if (debugEnabled) logVisibilityCheck(token, coreVisible, occlusion);
	if (!occlusion.occluded) return;
	applyOccludedTokenVisibility({ token, occlusion });
}

export function evaluateTokenOcclusion(token) {
	return evaluateTokenOcclusionState({
		token,
		canvasReady: !!canvas?.ready,
		visionSources: getVisionSources(),
		occluderWalls: getActiveOccluderWalls(),
	});
}

function getVisionSources() {
	const sources = canvas?.effects?.visionSources;
	if (!sources?.size) return [];
	return Array.from(sources.values()).filter((source) => source?.active && source?.object);
}

function getActiveOccluderWalls() {
	const sceneId = canvas?.scene?.id ?? null;
	if (activeWallCache?.sceneId === sceneId) return activeWallCache.walls;

	const walls = (canvas?.walls?.placeables ?? []).filter((wall) => isTokenOccluderActive(wall.document));
	activeWallCache = { sceneId, walls };
	return walls;
}

function logVisibilityCheck(token, coreVisible, occlusion) {
	const tokenId = token?.document?.id ?? token?.id ?? "unknown-token";
	logger.debug(`Token occluder visibility ${token.name ?? tokenId}.`, {
		check: visibilityCheckCount,
		tokenId,
		coreVisible,
		finalVisible: !occlusion.occluded,
		occlusion,
	});
}

export function debugSelectedTokenOccluders({ log = true } = {}) {
	const selectedTokens = canvas?.tokens?.controlled ?? [];
	const selectedWalls = canvas?.walls?.controlled ?? [];
	const report = {
		selectedTokenIds: selectedTokens.map((token) => token.document.id),
		selectedWallIds: selectedWalls.map((wall) => wall.document.id),
		activeOccluderWallIds: getActiveOccluderWalls().map((wall) => wall.document.id),
		visionSourceIds: getVisionSources().map((source) => source.object?.id).filter(Boolean),
		tokens: selectedTokens.map((token) => ({
			tokenId: token.document.id,
			name: token.name,
			center: getTokenCenter(token),
			coreVisible: getOriginalTokenVisibility(token),
			isVisible: token.isVisible,
			occlusion: evaluateTokenOcclusion(token),
		})),
	};

	if (log) {
		logger.info("Token occluder debug report.", report);
	}

	return report;
}
