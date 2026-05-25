import { MODULE_ID, FLAG_WALL_CRITERIA } from "./constants.js";
import { duplicateData } from "../../time-triggers/core/utils.js";
import {
	EMPTY_MAPPING_STATE,
	computeCriteriaMappingKey,
	convertCriteriaStateToPresets,
	generateCriteriaMappingId,
	isPlainObject,
	migrateCriteriaCategoriesToKeys,
	removeCriteriaMapping,
	retargetCriteriaMapping,
	sanitizeCriteriaCategories,
	sanitizeCriteriaMappingState,
	setCriteriaMappingBase,
	setCurrentCriteriaSelection,
	upsertCriteriaMapping
} from "../../criteria-engine/model/criteria-mapping-state.js";

const EMPTY_STATE = EMPTY_MAPPING_STATE;

export function getWallCriteriaState(wall) {
	const raw = wall?.getFlag?.(MODULE_ID, FLAG_WALL_CRITERIA) ?? EMPTY_STATE;
	return sanitizeWallCriteriaState(raw);
}

export async function setWallCriteriaState(wall, state) {
	const sanitized = sanitizeWallCriteriaState(state);
	if (!wall?.setFlag) {
		return sanitized;
	}

	const hasBase = sanitized.base !== null;
	const hasMappings = sanitized.mappings.length > 0;
	const hasCurrent = sanitized.current !== null;

	if (!hasBase && !hasMappings && !hasCurrent) {
		if (typeof wall.unsetFlag === "function") {
			await wall.unsetFlag(MODULE_ID, FLAG_WALL_CRITERIA);
		} else {
			await wall.setFlag(MODULE_ID, FLAG_WALL_CRITERIA, null);
		}
		return EMPTY_STATE;
	}

	await wall.setFlag(MODULE_ID, FLAG_WALL_CRITERIA, sanitized);
	return sanitized;
}

export async function updateWallCriteriaState(wall, updater) {
	if (typeof updater !== "function") {
		throw new TypeError("updateWallCriteriaState requires an updater function.");
	}

	const current = duplicateData(getWallCriteriaState(wall));
	const updated = await updater(current);
	return setWallCriteriaState(wall, updated);
}

export async function storeBaseWallState(wall, config) {
	return updateWallCriteriaState(wall, (state) =>
		setCriteriaMappingBase(state, config, {
			sanitizeConfigPayload: sanitizeWallConfigPayload,
			invalidConfigMessage: "Invalid wall configuration payload."
		})
	);
}

export async function upsertWallCriteriaMapping(wall, categories, config, { label } = {}) {
	return updateWallCriteriaState(wall, (state) =>
		upsertCriteriaMapping(state, categories, config, {
			label,
			sanitizeConfigPayload: sanitizeWallConfigPayload,
			sanitizeMappingEntry: sanitizeCriteriaMappingEntry,
			generateMappingId: generateWallMappingId,
			invalidConfigMessage: "Invalid wall configuration payload."
		})
	);
}

export async function retargetWallCriteriaMapping(
	wall,
	mappingId,
	categories,
	config,
	{ replaceExisting = false } = {}
) {
	return updateWallCriteriaState(wall, (state) =>
		retargetCriteriaMapping(state, mappingId, categories, config, {
			replaceExisting,
			sanitizeConfigPayload: sanitizeWallConfigPayload,
			sanitizeMappingEntry: sanitizeCriteriaMappingEntry,
			invalidConfigMessage: "Invalid wall configuration payload."
		})
	);
}

export async function removeWallCriteriaMapping(wall, mappingId) {
	return updateWallCriteriaState(wall, (state) => removeCriteriaMapping(state, mappingId));
}

export async function storeCurrentWallCriteriaSelection(wall, selection) {
	return updateWallCriteriaState(wall, (state) => setCurrentCriteriaSelection(state, selection));
}

export function convertWallCriteriaStateToPresets(state) {
	return convertCriteriaStateToPresets(state, {
		sanitizeState: sanitizeWallCriteriaState
	});
}

export function migrateWallCriteriaCategoriesToKeys(state, sceneCriteria = []) {
	return migrateCriteriaCategoriesToKeys(state, sceneCriteria, {
		sanitizeState: sanitizeWallCriteriaState,
		sanitizeMappingEntry: sanitizeCriteriaMappingEntry
	});
}

export function sanitizeWallCriteriaState(state) {
	return sanitizeCriteriaMappingState(state, {
		sanitizeConfigPayload: sanitizeWallConfigPayload,
		sanitizeMappingEntry: sanitizeCriteriaMappingEntry
	});
}

export function sanitizeWallConfigPayload(payload) {
	const duplicated = duplicateData(payload);
	if (!duplicated || typeof duplicated !== "object") return null;

	const ALLOWED_KEYS = new Set(["door", "ds", "dir", "light", "move", "sight", "sound", "threshold", "flags"]);
	for (const key of Object.keys(duplicated)) {
		if (!ALLOWED_KEYS.has(key)) {
			delete duplicated[key];
		}
	}

	for (const key of ["door", "ds", "dir", "light", "move", "sight", "sound"]) {
		if (!(key in duplicated)) continue;
		const numericValue = Number(duplicated[key]);
		if (Number.isFinite(numericValue)) {
			duplicated[key] = numericValue;
		} else {
			delete duplicated[key];
		}
	}

	if ("threshold" in duplicated && !isPlainObject(duplicated.threshold)) {
		delete duplicated.threshold;
	}

	if ("flags" in duplicated) {
		const flags = sanitizeWallCriteriaFlags(duplicated.flags);
		if (flags) duplicated.flags = flags;
		else delete duplicated.flags;
	}

	return Object.keys(duplicated).length > 0 ? duplicated : null;
}

function sanitizeWallCriteriaFlags(flags) {
	if (!isPlainObject(flags)) return null;

	const eidolonFlags = flags[MODULE_ID];
	if (!isPlainObject(eidolonFlags)) return null;

	const sanitizedEidolonFlags = {};
	const tokenOccluder = sanitizeEnabledFlag(eidolonFlags.tokenOccluder);
	if (tokenOccluder) sanitizedEidolonFlags.tokenOccluder = tokenOccluder;

	const regionalSightWall = sanitizeEnabledFlag(eidolonFlags.regionalSightWall);
	if (regionalSightWall) sanitizedEidolonFlags.regionalSightWall = regionalSightWall;

	if (Object.keys(sanitizedEidolonFlags).length === 0) return null;
	return { [MODULE_ID]: sanitizedEidolonFlags };
}

function sanitizeEnabledFlag(config) {
	if (!isPlainObject(config) || !("enabled" in config)) return null;
	return { enabled: Boolean(config.enabled) };
}

function sanitizeCriteriaMappingEntry(entry) {
	if (!entry || typeof entry !== "object") return null;

	const categories = sanitizeCriteriaCategories(entry.categories);
	if (!categories) return null;

	const config = sanitizeWallConfigPayload(entry.config);
	if (!config) return null;

	const id =
		typeof entry.id === "string" && entry.id.trim()
			? entry.id.trim()
			: generateWallMappingId();
	const key = computeCriteriaMappingKey(categories);

	const result = {
		id,
		key,
		categories,
		config,
		updatedAt: Number.isFinite(entry.updatedAt) ? Number(entry.updatedAt) : Date.now()
	};

	if (typeof entry.label === "string" && entry.label.trim()) {
		result.label = entry.label.trim();
	}

	return result;
}

export { computeCriteriaMappingKey, sanitizeCriteriaCategories };

export function generateWallMappingId() {
	return generateCriteriaMappingId();
}
