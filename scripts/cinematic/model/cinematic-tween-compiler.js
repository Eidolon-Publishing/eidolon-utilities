import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("cinematic.tween-compiler");

/**
 * Known params fields per tween type. Everything else goes to params as a best guess.
 * @type {Record<string, Set<string>>}
 */
const PARAMS_FIELDS = {
	"tile-prop": new Set(["uuid", "attribute", "value"]),
	"light-color": new Set(["uuid", "toColor", "toAlpha", "mode"]),
	"light-state": new Set(["uuid", "enabled"]),
	"particles-prop": new Set(["attribute", "value"]),
	"camera-pan": new Set(["x", "y", "scale"]),
	"token-prop": new Set(["uuid", "attribute", "value"]),
	"drawing-prop": new Set(["uuid", "attribute", "value"]),
	"sound-prop": new Set(["uuid", "attribute", "value"]),
};

/** Fields that are always routed to opts regardless of tween type. */
const OPTS_FIELDS = new Set(["easing"]);

/** Fields consumed by the cinematic compiler itself. */
const META_FIELDS = new Set(["type", "target"]);

function resolveTweenTargetParams(selector, targets) {
	if (selector === "$particles") return { target: "$particles" };
	if (!selector) return {};

	const resolved = targets.get(selector);
	if (!resolved) return null;
	if (resolved.kind === "multi-placeable") {
		return { uuid: resolved.placeables.map((placeable) => placeable.doc.uuid) };
	}
	return { uuid: resolved.doc.uuid };
}

/**
 * Compile a single cinematic tween entry into Timeline .add() arguments.
 *
 * @param {object} tweenEntry Flat cinematic tween
 * @param {Map<string, object>} targets Resolved target map
 * @returns {{ type: string, params: object, opts: object } | null}
 */
export function compileTween(tweenEntry, targets) {
	const { type, target: selector, ...rest } = tweenEntry;

	if (!type) {
		logger.warn("Tween entry missing type; skipping.");
		return null;
	}

	const targetParams = resolveTweenTargetParams(selector, targets);
	if (targetParams === null) return null;

	const params = { ...targetParams };
	const opts = {};
	const knownParams = PARAMS_FIELDS[type];

	for (const [key, value] of Object.entries(rest)) {
		if (META_FIELDS.has(key)) continue;

		if (OPTS_FIELDS.has(key)) {
			opts[key] = value;
		} else if (knownParams?.has(key)) {
			params[key] = value;
		} else {
			params[key] = value;
		}
	}

	return { type, params, opts };
}
