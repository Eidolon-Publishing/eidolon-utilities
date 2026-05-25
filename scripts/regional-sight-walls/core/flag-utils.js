import {
	DEFAULT_REGIONAL_SIGHT_WALL_CONFIG,
	FLAG_REGIONAL_SIGHT_WALL,
	MODULE_ID
} from "./constants.js";

/**
 * Read and normalize regional sight wall flags.
 *
 * @param {object} wallDoc
 * @returns {{ enabled: boolean, regionUuids: string[] }}
 */
export function getRegionalSightWallConfig(wallDoc) {
	const raw = wallDoc?.getFlag?.(MODULE_ID, FLAG_REGIONAL_SIGHT_WALL)
		?? wallDoc?.flags?.[MODULE_ID]?.[FLAG_REGIONAL_SIGHT_WALL]
		?? {};

	return {
		enabled: raw.enabled ?? DEFAULT_REGIONAL_SIGHT_WALL_CONFIG.enabled,
		regionUuids: normalizeRegionUuids(raw.regionUuids ?? raw.regions ?? DEFAULT_REGIONAL_SIGHT_WALL_CONFIG.regionUuids),
	};
}

/**
 * A regional sight wall is active only when it is enabled and has at least one
 * region. Empty region lists intentionally behave like an unconfigured wall.
 *
 * @param {object} wallDoc
 * @returns {boolean}
 */
export function isRegionalSightWallConfigured(wallDoc) {
	const config = getRegionalSightWallConfig(wallDoc);
	return config.enabled && config.regionUuids.length > 0;
}

/**
 * Check whether a wall update may affect regional sight blocking.
 *
 * @param {object} changes
 * @returns {boolean}
 */
export function touchesRegionalSightWallState(changes) {
	if (!changes || typeof changes !== "object") return false;
	if (changes.c !== undefined) return true;
	if (changes.sight !== undefined) return true;
	if (changes.dir !== undefined) return true;

	const hasProperty = globalThis.foundry?.utils?.hasProperty;
	if (hasProperty?.(changes, `flags.${MODULE_ID}.${FLAG_REGIONAL_SIGHT_WALL}`)) return true;

	return Boolean(changes.flags?.[MODULE_ID]?.[FLAG_REGIONAL_SIGHT_WALL]);
}

export function normalizeRegionUuids(value) {
	const values = Array.isArray(value)
		? value
		: typeof value === "string"
			? value.split(",")
			: [];

	const seen = new Set();
	const uuids = [];
	for (const entry of values) {
		if (Array.isArray(entry)) {
			throw new TypeError("Regional sight wall regionUuids must be a flat string array.");
		}
		const uuid = String(entry ?? "").trim();
		if (!uuid || seen.has(uuid)) continue;
		seen.add(uuid);
		uuids.push(uuid);
	}
	return uuids;
}
