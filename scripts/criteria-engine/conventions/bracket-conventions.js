import { getTileConventions, registerTileConvention } from "../core/hooks-registry.js";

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
	const source = Array.isArray(inline) ? inline : getTileConventions().values();
	const map = new Map();
	for (const convention of source) {
		if (!convention?.tag) continue;
		map.set(convention.tag, {
			...convention,
			positionMap: convention.positionMap && typeof convention.positionMap === "object"
				? { ...convention.positionMap }
				: convention.positionMap,
			positionMap4: convention.positionMap4 ? { ...convention.positionMap4 } : convention.positionMap4,
			valueOverrides: convention.valueOverrides ? structuredClone(convention.valueOverrides) : convention.valueOverrides
		});
	}
	return map;
}
