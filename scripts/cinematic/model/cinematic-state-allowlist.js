import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("cinematic.state-allowlist");

/** Allowed properties per Foundry document type for cinematic state application. */
export const ALLOWED_STATE_PROPS = {
	Tile: new Set([
		"alpha", "hidden", "rotation", "elevation", "x", "y",
		"width", "height", "sort", "z", "texture.src", "texture.scaleX",
		"texture.scaleY", "occlusion.alpha", "occlusion.mode", "tint",
	]),
	AmbientLight: new Set([
		"hidden", "config.color", "config.alpha",
		"config.dim", "config.bright", "config.luminosity",
		"config.angle", "config.rotation",
	]),
	Token: new Set([
		"alpha", "hidden", "rotation", "elevation", "x", "y",
		"width", "height", "texture.src", "texture.scaleX",
		"texture.scaleY", "tint",
	]),
	Drawing: new Set([
		"hidden", "x", "y", "rotation",
		"shape.width", "shape.height", "fillAlpha", "strokeAlpha",
	]),
	AmbientSound: new Set([
		"hidden", "x", "y", "radius", "volume",
	]),
};

/** Allowed properties for $particles (PIXI container). */
export const ALLOWED_PARTICLES_PROPS = new Set([
	"alpha", "visible", "x", "y", "scale", "rotation",
]);

export function getAllowedStateProps(documentName) {
	return ALLOWED_STATE_PROPS[documentName] ?? null;
}

/**
 * Filter overrides against an allowlist, warning on blocked properties.
 */
export function filterOverrides(overrides, allowed, label) {
	const filtered = {};
	for (const [prop, value] of Object.entries(overrides)) {
		if (allowed.has(prop)) {
			filtered[prop] = value;
		} else {
			logger.warn("Blocked cinematic state property.", { property: prop, label });
		}
	}
	return filtered;
}
