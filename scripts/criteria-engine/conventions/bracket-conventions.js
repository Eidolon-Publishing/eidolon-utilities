import { getTileConventions, registerTileConvention } from "../core/hooks-registry.js";
import { parseFileTags } from "./bracket-tag-parser.js";

export function registerDefaultConventions() {
	registerTileConvention({
		tag: "Map",
		positionMap: { 0: "mood", 1: "variant", 2: "effect" },
		positionMap4: { 0: "mood", 1: "stage", 2: "variant", 3: "effect" },
		required: true,
		maxCount: 1
	});
	registerTileConvention({ tag: "Floor", positionMap: "inherit" });
	registerTileConvention({ tag: "Roof", positionMap: "inherit" });
	registerTileConvention({
		tag: "Weather",
		positionMap: { 1: "effect" }
	});
}

export function resolvePositionMap(convention, tagCount, primaryMap) {
	if (convention.positionMap === "inherit") {
		return primaryMap;
	}
	if (tagCount >= 4 && convention.positionMap4) {
		return convention.positionMap4;
	}
	return convention.positionMap;
}

export function resolvePrimaryPositionMap(convention, tagCount) {
	if (tagCount >= 4 && convention.positionMap4) {
		return convention.positionMap4;
	}
	return convention.positionMap;
}

export function resolveConventions(inline) {
	if (!Array.isArray(inline)) return getTileConventions();

	const map = new Map();
	for (const convention of inline) {
		if (!convention?.tag) continue;
		map.set(convention.tag, { ...convention });
	}
	return map;
}

export function applyNoLightsHeuristic({ conventions, tag, convention, tagCount, files, callerConventions }) {
	if (callerConventions) return convention;
	if (tagCount !== 3 || convention.positionMap?.[2] !== "effect") return convention;

	const hasNoLights = files.some((file) => {
		const tags = parseFileTags(file?.name);
		return tags?.[2] === "No Lights";
	});
	if (!hasNoLights) return convention;

	const remapped = {
		...convention,
		positionMap: { ...convention.positionMap, 2: "nolights" }
	};
	conventions.set(tag, remapped);
	return remapped;
}
