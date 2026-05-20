import { createLogger } from "../../common/observability/logger.js";
import { getRegionalSightWallConfig, isRegionalSightWallConfigured } from "./flag-utils.js";
import { isTokenInsideAnyRegion } from "./region-membership.js";

const MODULE_ID = "eidolon-utilities";
const PATCH = Symbol("eidolonRegionalSightWallsPatch");
const logger = createLogger("regional-sight-walls");

let debugEnabled = false;
let edgeCheckCount = 0;
let membershipCache = new WeakMap();

export function refreshRegionalSightWalls() {
	clearRegionalSightWallCache();
	const perception = canvas?.perception;
	if (!perception?.update) return;

	try {
		perception.update({ refreshVision: true });
	} catch (error) {
		logger.warn("Unable to refresh vision after regional sight wall change.", { error: String(error?.message ?? error) });
	}
}

export function clearRegionalSightWallCache() {
	membershipCache = new WeakMap();
}

export function setRegionalSightWallDebug(enabled) {
	debugEnabled = !!enabled;
	logger.info(`Regional sight wall debug ${debugEnabled ? "enabled" : "disabled"}.`);
	return debugEnabled;
}

export function getRegionalSightWallDebugState() {
	return {
		debugEnabled,
		edgeCheckCount,
		configuredWallIds: getConfiguredRegionalSightWalls().map((wall) => wall.document?.id ?? wall.id).filter(Boolean),
	};
}

export function patchRegionalSightWalls() {
	const PolygonClass = getClockwiseSweepPolygonClass();
	const proto = PolygonClass?.prototype;
	if (!proto || typeof proto._testEdgeInclusion !== "function") return false;
	if (proto[PATCH]) return true;

	const original = proto._testEdgeInclusion;
	proto._testEdgeInclusion = function patchedRegionalSightWallEdgeInclusion(edge, edgeTypes, ...args) {
		const included = original.call(this, edge, edgeTypes, ...args);
		if (!included) return included;
		return shouldIncludeRegionalSightWallEdge({
			polygon: this,
			edge,
			edgeTypes,
			coreIncluded: included,
		}) ? included : false;
	};

	proto[PATCH] = { original };
	logger.debug("Patched ClockwiseSweepPolygon._testEdgeInclusion.");
	return true;
}

export function shouldIncludeRegionalSightWallEdge({
	polygon,
	edge,
	edgeTypes = null,
	coreIncluded = true,
	fromUuidSyncFn = globalThis.fromUuidSync,
	cache = membershipCache,
} = {}) {
	edgeCheckCount += 1;
	if (!coreIncluded) return false;
	if (!isSightPolygon(polygon, edgeTypes)) return true;

	const wallDoc = resolveWallDocumentFromEdge(edge);
	if (!isRegionalSightWallConfigured(wallDoc)) return true;

	const config = getRegionalSightWallConfig(wallDoc);
	const token = resolveViewerTokenFromPolygon(polygon);
	const viewerInRegion = isTokenInsideAnyRegion(token, config.regionUuids, { fromUuidSyncFn, cache });

	if (debugEnabled) {
		logger.debug("Regional sight wall edge check.", {
			wallId: wallDoc?.id ?? wallDoc?._id ?? edge?.id ?? null,
			viewerTokenId: token?.document?.id ?? token?.id ?? null,
			viewerInRegion,
			regionUuids: config.regionUuids,
		});
	}

	return viewerInRegion;
}

export function resolveViewerTokenFromPolygon(polygon) {
	const source = polygon?.config?.source ?? polygon?.source ?? null;
	const object = source?.object ?? source?.token ?? source;
	if (object?.document) return object;
	if (object?.object?.document) return object.object;
	return null;
}

export function resolveWallDocumentFromEdge(edge) {
	const object = edge?.object ?? edge?.wall ?? null;
	if (object?.document) return object.document;
	if (edge?.document) return edge.document;

	const edgeId = edge?.id;
	if (!edgeId) return null;
	return canvas?.walls?.placeables?.find((wall) => wall.document?.id === edgeId)?.document
		?? canvas?.scene?.walls?.get?.(edgeId)
		?? null;
}

export function isSightPolygon(polygon, edgeTypes = null) {
	const type = polygon?.config?.type ?? polygon?.type ?? polygon?.config?.source?.sourceType ?? null;
	if (type === "sight") return true;
	if (type && type !== "sight") return false;

	const keys = edgeTypes && typeof edgeTypes === "object" ? Object.keys(edgeTypes) : [];
	if (keys.length === 0) return false;
	return isEdgeTypeActive(edgeTypes.sight) && !keys.some((key) => key !== "sight" && isEdgeTypeActive(edgeTypes[key]));
}

export function getConfiguredRegionalSightWalls() {
	return (canvas?.walls?.placeables ?? []).filter((wall) => isRegionalSightWallConfigured(wall.document));
}

function isEdgeTypeActive(value) {
	if (!value) return false;
	if (typeof value === "number") return value > 0;
	if (typeof value === "object" && "mode" in value) return Number(value.mode) > 0;
	return Boolean(value);
}

function getClockwiseSweepPolygonClass() {
	return globalThis.foundry?.canvas?.geometry?.ClockwiseSweepPolygon
		?? globalThis.CONFIG?.Canvas?.polygonBackends?.sight
		?? globalThis.ClockwiseSweepPolygon
		?? null;
}

export const REGIONAL_SIGHT_WALLS_API = {
	refresh: refreshRegionalSightWalls,
	clearCache: clearRegionalSightWallCache,
	setDebug: setRegionalSightWallDebug,
	getDebugState: getRegionalSightWallDebugState,
	getConfig: getRegionalSightWallConfig,
	isConfigured: isRegionalSightWallConfigured,
	shouldIncludeEdge: shouldIncludeRegionalSightWallEdge,
	resolveViewerToken: resolveViewerTokenFromPolygon,
	resolveWallDocument: resolveWallDocumentFromEdge,
};

export function registerRegionalSightWallsApi() {
	const mod = game?.modules?.get?.(MODULE_ID);
	if (!mod) return;
	if (!mod.api) mod.api = {};
	mod.api.regionalSightWalls = REGIONAL_SIGHT_WALLS_API;
}
