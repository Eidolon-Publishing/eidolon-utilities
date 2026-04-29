import { MODULE_ID } from "../../time-triggers/core/constants.js";
import { resolveSelector } from "../../placeable-picker/core/resolver.js";
import { collectTargetSelectors } from "../model/cinematic-target-selectors.js";

/**
 * Adapt the shared resolver's result into the shape expected by the cinematic runtime.
 */
export function adaptResolvedCinematicTarget(resolved) {
	if (!resolved) return null;

	if (resolved.kind === "particles") {
		return { kind: "particles", target: resolved.target };
	}

	if (resolved.kind === "multi-placeable") {
		return { kind: "multi-placeable", placeables: resolved.placeables };
	}

	if (resolved.placeables?.length) {
		const first = resolved.placeables[0];
		return { kind: "placeable", placeable: first.placeable, doc: first.doc };
	}

	return null;
}

/**
 * Resolve all unique target selectors found in cinematic data.
 */
export function resolveAllTargets(
	cinematicData,
	{
		collectSelectors = collectTargetSelectors,
		resolve = resolveSelector,
		logger = console,
		moduleId = MODULE_ID,
	} = {},
) {
	const targets = new Map();
	const unresolved = [];
	for (const selector of collectSelectors(cinematicData)) {
		const adapted = adaptResolvedCinematicTarget(resolve(selector));
		if (adapted) {
			targets.set(selector, adapted);
		} else {
			unresolved.push(selector);
		}
	}

	if (unresolved.length) {
		logger.warn?.(`[${moduleId}] Cinematic: ${unresolved.length} unresolved target(s): ${unresolved.join(", ")}`);
	}

	return { targets, unresolved };
}
