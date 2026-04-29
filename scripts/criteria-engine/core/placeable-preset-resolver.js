import { MODULE_ID } from "./constants.js";
import { convertLightCriteriaStateToPresets } from "../../light-criteria/core/storage.js";
import { convertWallCriteriaStateToPresets } from "../../wall-criteria/core/storage.js";

let presetCache = new WeakMap();

export function getPresetsForDocument(doc, type) {
	const flags = doc?.flags?.[MODULE_ID] ?? {};
	const rawPresets = flags?.presets ?? null;
	const rawLightCriteria = type === "AmbientLight" ? (flags?.lightCriteria ?? null) : null;
	const rawWallCriteria = type === "Wall" ? (flags?.wallCriteria ?? null) : null;

	const cached = presetCache.get(doc);
	if (
		cached
		&& cached.type === type
		&& cached.rawPresets === rawPresets
		&& cached.rawLightCriteria === rawLightCriteria
		&& cached.rawWallCriteria === rawWallCriteria
	) {
		return cached.presets;
	}

	const presets = resolvePresetsFromFlags(flags, type);
	presetCache.set(doc, {
		type,
		rawPresets,
		rawLightCriteria,
		rawWallCriteria,
		presets
	});

	return presets;
}

export function invalidatePlaceablePresetCache(doc = null) {
	if (doc) {
		presetCache.delete(doc);
	} else {
		presetCache = new WeakMap();
	}
}

function resolvePresetsFromFlags(flags, type) {
	const directPresets = resolveDirectPresets(flags);
	if (directPresets) return directPresets;

	if (type === "AmbientLight" && flags?.lightCriteria) {
		return resolveConvertedPresets(convertLightCriteriaStateToPresets(flags.lightCriteria));
	}

	if (type === "Wall" && flags?.wallCriteria) {
		return resolveConvertedPresets(convertWallCriteriaStateToPresets(flags.wallCriteria));
	}

	return null;
}

function resolveDirectPresets(flags) {
	if (!flags?.presets) return null;

	const base = flags.presets.base ?? null;
	const rules = Array.isArray(flags.presets.rules) ? flags.presets.rules : [];
	const hasBase = base && Object.keys(base).length > 0;
	if (!hasBase && rules.length === 0) return null;

	return {
		base: base ?? {},
		rules
	};
}

function resolveConvertedPresets(converted) {
	const hasBase = converted.base && Object.keys(converted.base).length > 0;
	if (!hasBase && converted.rules.length === 0) return null;

	return {
		base: converted.base,
		rules: converted.rules
	};
}
