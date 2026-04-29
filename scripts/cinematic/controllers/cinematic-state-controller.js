import {
	ALLOWED_PARTICLES_PROPS,
	filterOverrides,
	getAllowedStateProps
} from "../model/cinematic-state-allowlist.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("cinematic.state-controller");

/**
 * Capture a snapshot of current values for all properties a state map would overwrite.
 */
export function captureSnapshot(stateMap, targets) {
	if (!stateMap) return {};
	const snapshot = {};

	for (const [selector, overrides] of Object.entries(stateMap)) {
		const resolved = targets.get(selector);
		if (!resolved) continue;

		if (resolved.kind === "particles") {
			if (resolved.target.destroyed) continue;
			const props = {};
			for (const prop of Object.keys(overrides)) {
				props[prop] = resolved.target[prop];
			}
			snapshot[selector] = props;
		} else if (resolved.kind === "multi-placeable") {
			const first = resolved.placeables[0];
			if (!first?.doc) continue;
			const props = {};
			for (const prop of Object.keys(overrides)) {
				props[prop] = foundry.utils.getProperty(first.doc._source, prop);
			}
			snapshot[selector] = props;
		} else {
			if (!resolved.doc) continue;
			const props = {};
			for (const prop of Object.keys(overrides)) {
				props[prop] = foundry.utils.getProperty(resolved.doc._source, prop);
			}
			snapshot[selector] = props;
		}
	}

	return snapshot;
}

/**
 * Apply a state map to resolved targets.
 */
export function applyState(stateMap, targets) {
	if (!stateMap) return;

	const toRefresh = [];

	for (const [selector, overrides] of Object.entries(stateMap)) {
		const resolved = targets.get(selector);
		if (!resolved) continue;

		if (resolved.kind === "particles") {
			if (resolved.target.destroyed) continue;
			const filtered = filterOverrides(overrides, ALLOWED_PARTICLES_PROPS, "$particles");
			for (const [prop, value] of Object.entries(filtered)) {
				resolved.target[prop] = value;
			}
		} else if (resolved.kind === "multi-placeable") {
			for (const { placeable, doc } of resolved.placeables) {
				if (!doc?.parent || !placeable?.scene) continue;
				const docType = doc.documentName;
				const allowed = getAllowedStateProps(docType);
				if (!allowed) {
					logger.warn("No allowlist for document type; skipping state.", { docType, selector });
					continue;
				}
				const filtered = filterOverrides(overrides, allowed, `${docType} "${selector}"`);
				doc.updateSource(filtered);
				toRefresh.push(placeable);
			}
		} else {
			if (!resolved.doc?.parent || !resolved.placeable?.scene) continue;

			const docType = resolved.doc.documentName;
			const allowed = getAllowedStateProps(docType);
			if (!allowed) {
				logger.warn("No allowlist for document type; skipping state.", { docType, selector });
				continue;
			}
			const filtered = filterOverrides(overrides, allowed, `${docType} "${selector}"`);
			resolved.doc.updateSource(filtered);
			toRefresh.push(resolved.placeable);
		}
	}

	for (const placeable of toRefresh) {
		placeable.refresh();
	}
}

/**
 * If any resolved target in a state map is an AmbientLight, trigger perception refresh.
 */
export function refreshPerceptionIfNeeded(stateMap, targets) {
	if (!stateMap) return;
	for (const selector of Object.keys(stateMap)) {
		const resolved = targets.get(selector);
		if (resolved?.kind === "placeable" && resolved.doc?.documentName === "AmbientLight") {
			canvas.perception.update({ refreshLighting: true, refreshVision: true });
			return;
		}
		if (resolved?.kind === "multi-placeable") {
			for (const { doc } of resolved.placeables) {
				if (doc?.documentName === "AmbientLight") {
					canvas.perception.update({ refreshLighting: true, refreshVision: true });
					return;
				}
			}
		}
	}
}
