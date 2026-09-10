import { createLogger } from "../observability/logger.js";

const PATCH = Symbol.for("eidolon-utilities.region-movement-geometry.14.367");
const defaultLogger = createLogger("compat.region-movement");

/**
 * Foundry 14.367 segmentation reads its private polygon cache before ensuring it
 * exists. Hidden player Regions expose this on their first teleport; GM drawing
 * normally primes the cache. Use the public lazy getter at the operation boundary
 * so core still owns geometry, invalidation, segmentation, and movement events.
 * Intentionally limited to the reproduced build; reassess when upgrading core.
 */
export function installRegionMovementGeometryCompatibility({
	version = globalThis.game?.version,
	regionClass = globalThis.CONFIG?.Region?.documentClass,
	logger = defaultLogger,
} = {}) {
	if (version !== "14.367") return false;
	const proto = regionClass?.prototype;
	if (!proto || typeof proto.segmentizeMovementPath !== "function" || !("polygonTree" in proto)) {
		logger.warn("Region movement compatibility unavailable: core contract missing.", { version });
		return false;
	}
	if (Object.hasOwn(proto, PATCH)) return true;
	const original = proto.segmentizeMovementPath;
	proto.segmentizeMovementPath = function segmentizeWithPreparedGeometry(waypoints, samples, ...args) {
		// Preserve core's empty-path fast paths without allocating geometry.
		if (waypoints.length > 1 && samples.length > 0) void this.polygonTree;
		return original.call(this, waypoints, samples, ...args);
	};
	Object.defineProperty(proto, PATCH, { value: { original } });
	logger.info("Region movement geometry compatibility installed.", { version });
	return true;
}
