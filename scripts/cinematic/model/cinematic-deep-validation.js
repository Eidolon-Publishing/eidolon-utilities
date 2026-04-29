import { getTweenType } from "../../tween/core/registry.js";
import { compileTween } from "./cinematic-tween-compiler.js";

/**
 * Validate a state map's structure: must be { selector: { prop: value } }.
 */
export function validateCinematicStateMap(map, path, diagnostics) {
	if (map == null) return;
	if (typeof map !== "object" || Array.isArray(map)) {
		diagnostics.push({ path, level: "error", message: `Expected object, got ${Array.isArray(map) ? "array" : typeof map}` });
		return;
	}
	for (const [selector, overrides] of Object.entries(map)) {
		if (typeof overrides !== "object" || overrides === null || Array.isArray(overrides)) {
			diagnostics.push({ path: `${path}["${selector}"]`, level: "error", message: `Expected property overrides object, got ${Array.isArray(overrides) ? "array" : typeof overrides}` });
		}
	}
}

export function validateCinematicEntries(entries, pathPrefix, targets, diagnostics) {
	for (let i = 0; i < entries.length; i++) {
		const entry = entries[i];
		const path = `${pathPrefix}[${i}]`;

		if (entry.delay != null || entry.await != null || entry.emit != null) continue;
		if (entry.transitionTo != null || entry.sound != null || entry.stopSound != null) continue;

		if (entry.parallel?.branches) {
			for (let branchIndex = 0; branchIndex < entry.parallel.branches.length; branchIndex++) {
				validateCinematicEntries(entry.parallel.branches[branchIndex], `${path}.parallel.branches[${branchIndex}]`, targets, diagnostics);
			}
			continue;
		}

		validateCinematicStateMap(entry.before, `${path}.before`, diagnostics);
		validateCinematicStateMap(entry.after, `${path}.after`, diagnostics);

		if (entry.tweens) {
			for (let tweenIndex = 0; tweenIndex < entry.tweens.length; tweenIndex++) {
				validateCinematicTween(entry.tweens[tweenIndex], `${path}.tweens[${tweenIndex}]`, targets, diagnostics);
			}
		}
	}
}

function validateCinematicTween(tween, path, targets, diagnostics) {
	if (!tween.type) {
		diagnostics.push({ path, level: "error", message: "Missing 'type' field" });
		return;
	}

	const tweenDef = getTweenType(tween.type);
	if (!tweenDef) {
		diagnostics.push({ path, level: "error", message: `Unknown tween type: "${tween.type}"` });
		return;
	}

	if (targets) {
		try {
			const compiled = compileTween(tween, targets);
			if (compiled) {
				tweenDef.validate(compiled.params);
			} else if (tween.target) {
				diagnostics.push({ path, level: "warn", message: `Target "${tween.target}" could not be resolved for compilation` });
			}
		} catch (err) {
			diagnostics.push({ path, level: "error", message: err.message });
		}
	}

	if (targets && tween.target && !targets.has(tween.target)) {
		diagnostics.push({ path: `${path}.target`, level: "warn", message: `Target "${tween.target}" is not resolved` });
	}
}

/**
 * Deep-validate cinematic data without throwing. Returns an array of diagnostics.
 * Checks tween types against the registry, validates state map structure,
 * and optionally checks target resolution. Supports both v3 (flat) and v4 (segments).
 */
export function validateCinematicDeep(data, targets = null) {
	const diagnostics = [];

	if (!data || typeof data !== "object") {
		diagnostics.push({ path: "", level: "error", message: "Cinematic data is not an object" });
		return diagnostics;
	}

	if (data.segments) {
		validateSegmentGraph(data, diagnostics);
		for (const [name, segment] of Object.entries(data.segments)) {
			const prefix = `segments.${name}`;
			validateCinematicStateMap(segment.setup, `${prefix}.setup`, diagnostics);
			validateCinematicStateMap(segment.landing, `${prefix}.landing`, diagnostics);
			if (segment.timeline && Array.isArray(segment.timeline)) {
				validateCinematicEntries(segment.timeline, `${prefix}.timeline`, targets, diagnostics);
			}
			if (segment.next && typeof segment.next === "string" && !data.segments[segment.next]) {
				diagnostics.push({ path: `${prefix}.next`, level: "error", message: `Next segment "${segment.next}" not found` });
			}
		}
	} else {
		validateCinematicStateMap(data.setup, "setup", diagnostics);
		validateCinematicStateMap(data.landing, "landing", diagnostics);
		if (data.timeline && Array.isArray(data.timeline)) {
			validateCinematicEntries(data.timeline, "timeline", targets, diagnostics);
		}
	}

	return diagnostics;
}

function validateSegmentGraph(data, diagnostics) {
	if (!data.entry) {
		diagnostics.push({ path: "entry", level: "error", message: "Missing 'entry' field" });
		return;
	}
	if (!data.segments[data.entry]) {
		diagnostics.push({ path: "entry", level: "error", message: `Entry segment "${data.entry}" not found in segments` });
	}

	const visited = new Set();
	let current = data.entry;
	while (current && typeof current === "string") {
		if (visited.has(current)) {
			diagnostics.push({ path: `segments.${current}.next`, level: "error", message: `Cycle detected in segment graph at "${current}"` });
			break;
		}
		visited.add(current);
		current = data.segments[current]?.next;
	}
}
