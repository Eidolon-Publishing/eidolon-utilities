import { createSceneCriterion } from "../../scene-criteria/core/storage.js";
import { DEFAULT_BRACKET_VALUE } from "./bracket-tag-parser.js";

const LABEL_MAP = {
	nolights: "No Lights"
};

export function buildCriteriaDefinitions(criterionOrder, valuesByKey, labelsByKey = {}) {
	return criterionOrder.map((key, index) => {
		const values = [...(valuesByKey[key] ?? new Set())].sort();
		const hasStandard = values.includes(DEFAULT_BRACKET_VALUE);
		const fallbackDefault = hasStandard ? DEFAULT_BRACKET_VALUE : values[0] ?? DEFAULT_BRACKET_VALUE;

		const criterion = createSceneCriterion(key);
		criterion.key = key;
		criterion.label = labelsByKey[key] ?? LABEL_MAP[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
		criterion.values = values.length ? values : [DEFAULT_BRACKET_VALUE];
		criterion.default = criterion.values.includes(fallbackDefault)
			? fallbackDefault
			: criterion.values[0];
		criterion.order = index;
		return criterion;
	});
}

export function buildCriterionOrder(primaryMap, conventions) {
	const criterionOrder = [];
	const sortedPositions = Object.keys(primaryMap).map(Number).sort((a, b) => a - b);
	for (const pos of sortedPositions) {
		const key = primaryMap[pos];
		if (!criterionOrder.includes(key)) criterionOrder.push(key);
	}

	for (const [, convention] of conventions) {
		if (!convention.valueOverrides) continue;
		for (const overrides of Object.values(convention.valueOverrides)) {
			for (const targetKey of Object.values(overrides)) {
				if (!criterionOrder.includes(targetKey)) criterionOrder.push(targetKey);
			}
		}
	}

	return criterionOrder;
}

export function seedValuesByKey(criterionOrder, conventions, { tagCount, primaryMap, resolvePositionMap }) {
	const valuesByKey = {};
	for (const key of criterionOrder) {
		valuesByKey[key] = new Set();
	}

	for (const [, convention] of conventions) {
		if (!convention.valueOverrides) continue;
		for (const overrides of Object.values(convention.valueOverrides)) {
			for (const targetKey of Object.values(overrides)) {
				if (valuesByKey[targetKey]) valuesByKey[targetKey].add(DEFAULT_BRACKET_VALUE);
			}
		}
	}

	for (const [, convention] of conventions) {
		if (convention.positionMap === "inherit") continue;
		const posMap = resolvePositionMap(convention, tagCount, primaryMap);
		for (const key of Object.values(posMap)) {
			if (!valuesByKey[key]) {
				valuesByKey[key] = new Set();
				if (!criterionOrder.includes(key)) criterionOrder.push(key);
			}
		}
	}

	return valuesByKey;
}
