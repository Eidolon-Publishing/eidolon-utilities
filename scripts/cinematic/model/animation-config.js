const DEFAULT_CONFIG = {
	always: [],
	idle: ["float", "glow"],
	hover: ["scale"],
	dim: ["none"],
};

function normalizeBehaviourList(value, fallback) {
	if (value === undefined) return fallback;
	if (typeof value === "string") return [value];
	if (typeof value === "object" && !Array.isArray(value) && value.name) return [value];
	if (Array.isArray(value)) return value;
	return fallback;
}

/**
 * Normalize animation config from shorthand forms into a consistent
 * { always, idle, hover, dim } shape.
 */
export function normalizeConfig(raw) {
	if (!raw) return { ...DEFAULT_CONFIG };

	return {
		always: normalizeBehaviourList(raw.always, DEFAULT_CONFIG.always),
		idle: normalizeBehaviourList(raw.idle, DEFAULT_CONFIG.idle),
		hover: normalizeBehaviourList(raw.hover, DEFAULT_CONFIG.hover),
		dim: normalizeBehaviourList(raw.dim, DEFAULT_CONFIG.dim),
	};
}
