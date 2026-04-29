const MODULE_ID = "eidolon-utilities";
export const TILE_ANIMATIONS_FLAG = "tile-animations";
export const LEGACY_TILE_INTERACTIONS_FLAG = "tile-interactions";
export const LEGACY_IDLE_ANIMATION_FLAG = "idle-animation";

export function migrateIdleTweenToAlways(config) {
	const type = config.type ?? "tile-prop";
	if (type === "tile-tint") {
		return {
			name: "tween-tint",
			fromColor: config.fromColor,
			toColor: config.toColor,
			mode: config.mode,
			period: config.period,
			easing: config.easing
		};
	}
	if (type === "tile-scale") {
		return {
			name: "tween-scale",
			fromScale: config.fromScale,
			toScale: config.toScale,
			period: config.period,
			easing: config.easing
		};
	}
	return {
		name: "tween-prop",
		attribute: config.attribute,
		from: config.from,
		to: config.to,
		period: config.period,
		easing: config.easing
	};
}

export function readUnifiedConfig(doc) {
	const unified = doc?.getFlag?.(MODULE_ID, TILE_ANIMATIONS_FLAG);
	if (unified) return unified;

	const oldIdleRaw = doc?.getFlag?.(MODULE_ID, LEGACY_IDLE_ANIMATION_FLAG);
	const oldInteractions = doc?.getFlag?.(MODULE_ID, LEGACY_TILE_INTERACTIONS_FLAG);

	let always = [];
	let idle = [];
	let hover = [];
	let click = [];

	if (oldIdleRaw) {
		let entries;
		if (Array.isArray(oldIdleRaw)) {
			entries = oldIdleRaw;
		} else if (typeof oldIdleRaw === "object" && "0" in oldIdleRaw) {
			entries = Object.values(oldIdleRaw);
		} else if (typeof oldIdleRaw === "object" && (oldIdleRaw.type || oldIdleRaw.attribute)) {
			entries = [oldIdleRaw];
		} else {
			entries = [];
		}
		always = entries.filter((entry) => entry && typeof entry === "object").map(migrateIdleTweenToAlways);
	}

	if (oldInteractions) {
		if (oldInteractions.hover) {
			if (Array.isArray(oldInteractions.hover)) {
				hover = oldInteractions.hover;
			} else if (typeof oldInteractions.hover === "object") {
				idle = Array.isArray(oldInteractions.hover.idle) ? oldInteractions.hover.idle : [];
				hover = Array.isArray(oldInteractions.hover.enter) ? oldInteractions.hover.enter : [];
			}
		}
		if (Array.isArray(oldInteractions.click) && oldInteractions.click.length) {
			click = oldInteractions.click;
		}
	}

	const hasData = always.length > 0 || idle.length > 0 || hover.length > 0 || click.length > 0;
	if (!hasData) return null;

	return { always, idle, hover, click };
}
