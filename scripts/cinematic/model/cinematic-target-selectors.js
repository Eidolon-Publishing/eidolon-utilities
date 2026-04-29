function mergeStateMapInto(target, map) {
	if (!map) return;
	for (const [selector, overrides] of Object.entries(map)) {
		if (!target[selector]) target[selector] = {};
		Object.assign(target[selector], overrides);
	}
}

/**
 * Gather all state maps from cinematic data.
 * Includes setup, landing, nested before/after maps, and tween snapshot scope.
 */
export function gatherAllStateMaps(cinematicData) {
	const merged = {};
	const mergeMap = (map) => mergeStateMapInto(merged, map);

	if (cinematicData.segments) {
		mergeMap(cinematicData.setup);
		mergeMap(cinematicData.landing);
		for (const seg of Object.values(cinematicData.segments)) {
			mergeMap(seg.setup);
			mergeMap(seg.landing);
			if (seg.timeline) gatherStateMapsFromEntries(seg.timeline, merged, mergeMap);
		}
	} else {
		mergeMap(cinematicData.setup);
		mergeMap(cinematicData.landing);
		if (cinematicData.timeline) gatherStateMapsFromEntries(cinematicData.timeline, merged, mergeMap);
	}

	return merged;
}

function gatherStateMapsFromEntries(entries, merged, mergeMap) {
	for (const entry of entries) {
		if (entry.delay != null || entry.await != null || entry.emit != null) continue;
		if (entry.transitionTo != null || entry.sound != null || entry.stopSound != null) continue;

		if (entry.parallel?.branches) {
			for (const branch of entry.parallel.branches) {
				gatherStateMapsFromEntries(branch, merged, mergeMap);
			}
			continue;
		}

		mergeMap(entry.before);
		mergeMap(entry.after);

		if (entry.tweens) {
			for (const tween of entry.tweens) {
				if (tween.target && tween.attribute) {
					if (!merged[tween.target]) merged[tween.target] = {};
					merged[tween.target][tween.attribute] = "__snapshot__";
				}
			}
		}
	}
}

/**
 * Collect all target selectors referenced by cinematic data.
 */
export function collectTargetSelectors(cinematicData) {
	const selectors = new Set();

	if (cinematicData.segments) {
		if (cinematicData.setup) addStateSelectors(cinematicData.setup, selectors);
		if (cinematicData.landing) addStateSelectors(cinematicData.landing, selectors);
		for (const seg of Object.values(cinematicData.segments)) {
			if (seg.setup) addStateSelectors(seg.setup, selectors);
			if (seg.landing) addStateSelectors(seg.landing, selectors);
			if (seg.timeline) collectSelectorsFromEntries(seg.timeline, selectors);
			if (seg.gate?.target) selectors.add(seg.gate.target);
		}
	} else {
		if (cinematicData.setup) addStateSelectors(cinematicData.setup, selectors);
		if (cinematicData.landing) addStateSelectors(cinematicData.landing, selectors);
		if (cinematicData.timeline) collectSelectorsFromEntries(cinematicData.timeline, selectors);
	}

	return selectors;
}

function addStateSelectors(stateMap, selectors) {
	for (const selector of Object.keys(stateMap)) selectors.add(selector);
}

function collectSelectorsFromEntries(entries, selectors) {
	for (const entry of entries) {
		if (entry.delay != null) continue;
		if (entry.await != null) continue;
		if (entry.emit != null) continue;
		if (entry.transitionTo != null) continue;
		if (entry.sound != null) continue;
		if (entry.stopSound != null) continue;

		if (entry.parallel?.branches) {
			for (const branch of entry.parallel.branches) {
				collectSelectorsFromEntries(branch, selectors);
			}
			continue;
		}

		if (entry.before) addStateSelectors(entry.before, selectors);
		if (entry.after) addStateSelectors(entry.after, selectors);
		if (entry.tweens) {
			for (const tween of entry.tweens) {
				if (tween.target) selectors.add(tween.target);
			}
		}
	}
}
