import { DEFAULT_TOKEN_OCCLUDER_CONFIG, FLAG_TOKEN_OCCLUDER, MODULE_ID } from "./constants.js";
import { getDoorLinks } from "../../door-links/core/flag-utils.js";

/**
 * Read linked door wall IDs from Eidolon's door-link metadata.
 *
 * @param {object} wallDoc
 * @param {object} [scene]
 * @returns {string[]}
 */
export function getLinkedDoorIds(wallDoc, scene = wallDoc?.parent) {
	const wallId = wallDoc?.id ?? wallDoc?._id;
	if (!wallId) return [];

	const linkedDoorIds = [];
	for (const doorDoc of getSceneWalls(scene)) {
		const doorId = doorDoc?.id ?? doorDoc?._id;
		if (!doorId || doorId === wallId || doorDoc.door === 0) continue;

		const doorLinks = getDoorLinks(doorDoc);
		if (Object.values(doorLinks).some((wallIds) => Array.isArray(wallIds) && wallIds.includes(wallId))) {
			linkedDoorIds.push(doorId);
		}
	}

	return linkedDoorIds;
}

/**
 * Read and normalize token-occluder wall flags.
 *
 * Walls with linked door references default to door-gated activation unless
 * the user explicitly overrides that flag.
 *
 * @param {object} wallDoc
 * @param {object} [scene]
 * @returns {{ enabled: boolean, gateByLinkedDoors: boolean }}
 */
export function getTokenOccluderConfig(wallDoc, scene = wallDoc?.parent) {
	const linkedDoorIds = getLinkedDoorIds(wallDoc, scene);
	const raw = wallDoc?.getFlag?.(MODULE_ID, FLAG_TOKEN_OCCLUDER)
		?? wallDoc?.flags?.[MODULE_ID]?.[FLAG_TOKEN_OCCLUDER]
		?? {};

	return {
		enabled: raw.enabled ?? DEFAULT_TOKEN_OCCLUDER_CONFIG.enabled,
		gateByLinkedDoors: raw.gateByLinkedDoors ?? (linkedDoorIds.length > 0 ? true : DEFAULT_TOKEN_OCCLUDER_CONFIG.gateByLinkedDoors),
	};
}

/**
 * Determine whether a token-occluder wall is currently active.
 *
 * If the wall is configured to follow linked doors, it remains active while
 * any linked door is not open.
 *
 * @param {object} wallDoc
 * @param {object} [scene]
 * @returns {boolean}
 */
export function isTokenOccluderActive(wallDoc, scene = wallDoc?.parent) {
	const config = getTokenOccluderConfig(wallDoc, scene);
	if (!config.enabled) return false;

	const linkedDoorIds = getLinkedDoorIds(wallDoc, scene);
	if (!config.gateByLinkedDoors || linkedDoorIds.length === 0) return true;
	if (!scene?.walls) return false;

	for (const doorId of linkedDoorIds) {
		const doorDoc = getSceneWall(scene, doorId);
		if (!doorDoc) continue;
		if (doorDoc.door === 0) continue;
		if (doorDoc.ds !== 1) return true;
	}

	return false;
}

/**
 * Check whether a wall update may affect token-only occlusion.
 *
 * @param {object} changes
 * @returns {boolean}
 */
export function touchesTokenOccluderState(changes) {
	if (!changes || typeof changes !== "object") return false;
	if (changes.c !== undefined) return true;
	if (changes.dir !== undefined) return true;
	if (changes.ds !== undefined) return true;

	const hasProperty = globalThis.foundry?.utils?.hasProperty;
	if (hasProperty?.(changes, `flags.${MODULE_ID}.${FLAG_TOKEN_OCCLUDER}`)) return true;
	if (hasProperty?.(changes, `flags.${MODULE_ID}.door-links`)) return true;

	return false;
}

function getSceneWalls(scene) {
	const walls = scene?.walls;
	if (!walls) return [];
	if (typeof walls.values === "function") return Array.from(walls.values());
	if (typeof walls[Symbol.iterator] === "function") return Array.from(walls);
	return [];
}

function getSceneWall(scene, wallId) {
	const walls = scene?.walls;
	if (!walls) return null;
	if (typeof walls.get === "function") return walls.get(wallId) ?? null;
	return getSceneWalls(scene).find((wallDoc) => (wallDoc?.id ?? wallDoc?._id) === wallId) ?? null;
}
