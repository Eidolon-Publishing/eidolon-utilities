import { MODULE_ID, FLAG_WALL_CRITERIA } from "./constants.js";
import { duplicateData } from "../../time-triggers/core/utils.js";

const EMPTY_STATE = Object.freeze({
	base: null,
	mappings: [],
	current: null
});

function isPlainObject(value) {
	return value && typeof value === "object" && !Array.isArray(value);
}

function computeDelta(base, snapshot) {
	if (!isPlainObject(snapshot)) return {};

	const delta = {};
	for (const [key, value] of Object.entries(snapshot)) {
		const baseValue = base?.[key];
		if (isPlainObject(value) && isPlainObject(baseValue)) {
			const nested = computeDelta(baseValue, value);
			if (Object.keys(nested).length > 0) {
				delta[key] = nested;
			}
		} else if (value !== baseValue) {
			delta[key] = duplicateData(value);
		}
	}

	return delta;
}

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
	const sanitizedConfig = sanitizeWallConfigPayload(config);
	if (!sanitizedConfig) {
		throw new Error("Invalid wall configuration payload.");
	}

	return updateWallCriteriaState(wall, (state) => ({
		...state,
		base: sanitizedConfig
	}));
}

export async function upsertWallCriteriaMapping(wall, categories, config, { label } = {}) {
	const sanitizedCategories = sanitizeCriteriaCategories(categories);
	if (!sanitizedCategories) {
		throw new Error("Cannot create a mapping without at least one category selection.");
	}

	const sanitizedConfig = sanitizeWallConfigPayload(config);
	if (!sanitizedConfig) {
		throw new Error("Invalid wall configuration payload.");
	}

	return updateWallCriteriaState(wall, (state) => {
		const key = computeCriteriaMappingKey(sanitizedCategories);
		const mappings = Array.isArray(state?.mappings) ? [...state.mappings] : [];
		const existingIndex = mappings.findIndex((mapping) => mapping?.key === key);

		const existing = existingIndex >= 0 ? mappings[existingIndex] : null;
		const id =
			typeof existing?.id === "string" && existing.id.trim()
				? existing.id.trim()
				: generateWallMappingId();

		const nextEntry = sanitizeCriteriaMappingEntry({
			id,
			key,
			categories: sanitizedCategories,
			config: sanitizedConfig,
			label: typeof label === "string" ? label : existing?.label ?? null,
			updatedAt: Date.now()
		});

		if (!nextEntry) {
			throw new Error("Failed to sanitize criteria mapping entry.");
		}

		if (existingIndex >= 0) {
			mappings[existingIndex] = nextEntry;
		} else {
			mappings.push(nextEntry);
		}

		return {
			...state,
			mappings
		};
	});
}

export async function retargetWallCriteriaMapping(
	wall,
	mappingId,
	categories,
	config,
	{ replaceExisting = false } = {}
) {
	const sanitizedMappingId = typeof mappingId === "string" ? mappingId.trim() : "";
	if (!sanitizedMappingId) {
		throw new Error("A mapping id is required to retarget criteria.");
	}

	const sanitizedCategories = sanitizeCriteriaCategories(categories);
	if (!sanitizedCategories) {
		throw new Error("Cannot retarget mapping without at least one category selection.");
	}

	const sanitizedConfig = sanitizeWallConfigPayload(config);
	if (!sanitizedConfig) {
		throw new Error("Invalid wall configuration payload.");
	}

	return updateWallCriteriaState(wall, (state) => {
		const mappings = Array.isArray(state?.mappings) ? [...state.mappings] : [];
		const index = mappings.findIndex((mapping) => mapping?.id === sanitizedMappingId);
		if (index < 0) {
			throw new Error("The selected mapping no longer exists.");
		}

		const nextKey = computeCriteriaMappingKey(sanitizedCategories);
		const conflictIndex = mappings.findIndex(
			(mapping, idx) => idx !== index && mapping?.key === nextKey
		);

		if (conflictIndex >= 0 && !replaceExisting) {
			throw new Error("A mapping already exists for the selected criteria.");
		}

		const current = mappings[index];
		const next = sanitizeCriteriaMappingEntry({
			...current,
			id: sanitizedMappingId,
			key: nextKey,
			categories: sanitizedCategories,
			config: sanitizedConfig,
			updatedAt: Date.now()
		});
		if (!next) {
			throw new Error("Failed to sanitize updated mapping.");
		}

		mappings[index] = next;

		let removedConflictId = null;
		if (conflictIndex >= 0) {
			const [removed] = mappings.splice(conflictIndex, 1);
			removedConflictId = removed?.id ?? null;
		}

		let currentSelection = state?.current ?? null;
		if (currentSelection && typeof currentSelection === "object") {
			if (currentSelection.mappingId === sanitizedMappingId) {
				currentSelection = {
					...currentSelection,
					mappingId: sanitizedMappingId,
					categories: sanitizedCategories,
					updatedAt: Date.now()
				};
			} else if (removedConflictId && currentSelection.mappingId === removedConflictId) {
				currentSelection = {
					...currentSelection,
					mappingId: sanitizedMappingId,
					categories: sanitizedCategories,
					updatedAt: Date.now()
				};
			}
		}

		return {
			...state,
			mappings,
			current: currentSelection
		};
	});
}

export async function removeWallCriteriaMapping(wall, mappingId) {
	const sanitizedMappingId = typeof mappingId === "string" ? mappingId.trim() : "";
	if (!sanitizedMappingId) {
		throw new Error("A mapping id is required to remove a mapping.");
	}

	return updateWallCriteriaState(wall, (state) => {
		const mappings = Array.isArray(state?.mappings) ? [...state.mappings] : [];
		const index = mappings.findIndex((mapping) => mapping?.id === sanitizedMappingId);
		if (index < 0) return state;

		mappings.splice(index, 1);

		let current = state?.current ?? null;
		if (current?.mappingId === sanitizedMappingId) {
			current = null;
		}

		return {
			...state,
			mappings,
			current
		};
	});
}

export async function storeCurrentWallCriteriaSelection(wall, selection) {
	const sanitizedSelection = sanitizeCurrentSelection(selection);
	return updateWallCriteriaState(wall, (state) => ({
		...state,
		current: sanitizedSelection
	}));
}

export function convertWallCriteriaStateToPresets(state) {
	const sanitized = sanitizeWallCriteriaState(state);
	const base = sanitized.base ?? {};
	const rules = [];

	for (const mapping of sanitized.mappings) {
		const criteria = sanitizeCriteriaCategories(mapping?.categories);
		if (!criteria) continue;

		const delta = computeDelta(base, mapping?.config ?? {});
		if (Object.keys(delta).length === 0) continue;

		rules.push({
			criteria,
			delta
		});
	}

	return {
		base,
		rules
	};
}

export function migrateWallCriteriaCategoriesToKeys(state, sceneCriteria = []) {
	const idToKey = new Map();
	const knownKeys = new Set();

	for (const criterion of sceneCriteria) {
		if (typeof criterion?.key === "string" && criterion.key.trim()) {
			knownKeys.add(criterion.key.trim());
		}
		if (typeof criterion?.id === "string" && criterion.id.trim() && typeof criterion?.key === "string") {
			idToKey.set(criterion.id.trim(), criterion.key.trim());
		}
	}

	const sanitized = sanitizeWallCriteriaState(state);

	const remapCategories = (categories) => {
		const mapped = {};
		for (const [rawCategory, rawValue] of Object.entries(categories ?? {})) {
			const category = String(rawCategory ?? "").trim();
			const value = typeof rawValue === "string" ? rawValue.trim() : "";
			if (!category || !value) continue;

			if (knownKeys.has(category)) {
				mapped[category] = value;
				continue;
			}

			const remapped = idToKey.get(category);
			if (remapped) {
				mapped[remapped] = value;
			}
		}

		return Object.keys(mapped).length ? mapped : null;
	};

	const mappings = sanitized.mappings
		.map((mapping) => {
			const categories = remapCategories(mapping.categories);
			if (!categories) return null;
			return sanitizeCriteriaMappingEntry({
				...mapping,
				categories,
				key: computeCriteriaMappingKey(categories)
			});
		})
		.filter(Boolean);

	let current = sanitized.current;
	if (current?.categories) {
		const categories = remapCategories(current.categories);
		current = categories
			? {
				...current,
				categories
			}
			: null;
	}

	return sanitizeWallCriteriaState({
		...sanitized,
		mappings,
		current
	});
}

export function sanitizeWallCriteriaState(state) {
	const duplicated = duplicateData(state);
	if (!duplicated || typeof duplicated !== "object") {
		return duplicateData(EMPTY_STATE);
	}

	const baseState = sanitizeWallConfigPayload(duplicated.base);

	const mappingEntries = Array.isArray(duplicated.mappings) ? duplicated.mappings : [];
	const deduped = new Map();
	for (const entry of mappingEntries) {
		const sanitized = sanitizeCriteriaMappingEntry(entry);
		if (!sanitized) continue;
		deduped.set(sanitized.key, sanitized);
	}

	const mappings = Array.from(deduped.values());
	const mappingById = new Map(mappings.map((mapping) => [mapping.id, mapping]));

	let current = sanitizeCurrentSelection(duplicated.current);
	if (current) {
		const hasCategories = current.categories && Object.keys(current.categories).length > 0;
		if (current.mappingId && !mappingById.has(current.mappingId)) {
			const matchedId = hasCategories
				? mappings.find((mapping) => mapping.key === computeCriteriaMappingKey(current.categories))?.id ?? null
				: null;
			if (matchedId) {
				current = {
					...current,
					mappingId: matchedId
				};
			} else if (!hasCategories) {
				// keep mappingId (could be base sentinel)
			} else {
				current = {
					mappingId: null,
					categories: current.categories,
					updatedAt: current.updatedAt
				};
			}
		}
	}

	return {
		base: baseState ?? null,
		mappings,
		current
	};
}

export function sanitizeWallConfigPayload(payload) {
	const duplicated = duplicateData(payload);
	if (!duplicated || typeof duplicated !== "object") return null;

	const ALLOWED_KEYS = new Set(["door", "ds", "dir", "light", "move", "sight", "sound", "threshold"]);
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

	return Object.keys(duplicated).length > 0 ? duplicated : null;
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

function sanitizeCurrentSelection(selection) {
	if (!selection || typeof selection !== "object") return null;

	const mappingId =
		typeof selection.mappingId === "string" && selection.mappingId.trim()
			? selection.mappingId.trim()
			: null;
	const categories = sanitizeCriteriaCategories(selection.categories);

	if (!mappingId && !categories) return null;

	return {
		mappingId,
		categories,
		updatedAt: Number.isFinite(selection.updatedAt) ? Number(selection.updatedAt) : Date.now()
	};
}

export function sanitizeCriteriaCategories(categories) {
	const sanitized = {};
	if (Array.isArray(categories)) {
		for (const entry of categories) {
			const categoryId = normalizeCategoryId(entry?.id ?? entry?.categoryId ?? entry?.category);
			const value = normalizeCategoryValue(entry?.value ?? entry?.selection ?? entry?.label);
			if (!categoryId || !value) continue;
			sanitized[categoryId] = value;
		}
	} else if (categories && typeof categories === "object") {
		for (const [categoryIdRaw, valueRaw] of Object.entries(categories)) {
			const categoryId = normalizeCategoryId(categoryIdRaw);
			const value = normalizeCategoryValue(valueRaw);
			if (!categoryId || !value) continue;
			sanitized[categoryId] = value;
		}
	}

	return Object.keys(sanitized).length > 0 ? sanitized : null;
}

export function computeCriteriaMappingKey(categories) {
	if (!categories || typeof categories !== "object") return "";
	const pieces = Object.entries(categories)
		.filter(([, value]) => typeof value === "string" && value)
		.map(([categoryId, value]) => `${categoryId}:${value}`);
	pieces.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
	return pieces.join("|");
}

export function generateWallMappingId() {
	if (foundry?.utils?.randomID) {
		return foundry.utils.randomID();
	}
	if (typeof crypto?.randomUUID === "function") {
		return crypto.randomUUID();
	}
	return Math.random().toString(36).slice(2, 10);
}

function normalizeCategoryId(value) {
	if (typeof value !== "string") return null;
	const trimmed = value.trim();
	return trimmed ? trimmed : null;
}

function normalizeCategoryValue(value) {
	if (typeof value !== "string") return null;
	const trimmed = value.trim();
	return trimmed ? trimmed : null;
}
