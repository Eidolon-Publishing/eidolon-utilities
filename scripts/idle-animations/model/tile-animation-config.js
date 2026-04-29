export const TILE_ANIMATION_FLAG_KEY = "idle-animation";
export const TILE_ANIMATION_TAB_ID = "eidolon-idle-animation";
export const TILE_ANIMATION_TAB_ICON = "fa-solid fa-wave-pulse";

export const ATTRIBUTES = [
	{ value: "alpha", label: "Alpha (Opacity)", from: 0.85, to: 1.0, step: "0.01" },
	{ value: "rotation", label: "Rotation", from: -5, to: 5, step: "1" },
	{ value: "texture.rotation", label: "Texture Rotation", from: -5, to: 5, step: "1" },
];

export const TILE_PROP_DEFAULTS = {
	type: "tile-prop",
	attribute: "alpha",
	from: 0.85,
	to: 1.0,
	period: 1500,
	easing: "easeInOutCosine",
};

export const TILE_TINT_DEFAULTS = {
	type: "tile-tint",
	fromColor: "#ffffff",
	toColor: "#ffcc88",
	mode: "oklch",
	period: 3000,
	easing: "easeInOutCosine",
};

export const TILE_SCALE_DEFAULTS = {
	type: "tile-scale",
	fromScale: 0.95,
	toScale: 1.05,
	period: 2000,
	easing: "easeInOutCosine",
};

export function getTileDocument(app) {
	return app?.document ?? app?.object?.document ?? app?.object ?? null;
}

export function getAttributeDefaults(attribute, doc) {
	const attrDef = ATTRIBUTES.find((candidate) => candidate.value === attribute);
	if (attrDef && attrDef.from !== null) {
		return { from: attrDef.from, to: attrDef.to, step: attrDef.step };
	}

	const current = globalThis.foundry?.utils?.getProperty?.(doc?._source ?? {}, attribute);
	if (typeof current === "number" && current > 0) {
		return { from: Math.round(current * 0.95), to: Math.round(current * 1.05), step: "1" };
	}
	return { from: 0, to: 100, step: "1" };
}

export function summarizeConfig(config) {
	if (!config) return "";
	const type = config.type ?? "tile-prop";
	if (type === "tile-tint") {
		return `Tint ${config.fromColor ?? "?"} \u2192 ${config.toColor ?? "?"} (${config.period ?? "?"}ms)`;
	}
	if (type === "tile-scale") {
		const from = config.fromScale != null ? `${Math.round(config.fromScale * 100)}%` : "?";
		const to = config.toScale != null ? `${Math.round(config.toScale * 100)}%` : "?";
		return `Scale ${from} \u2192 ${to} (${config.period ?? "?"}ms)`;
	}
	const attrDef = ATTRIBUTES.find((candidate) => candidate.value === config.attribute);
	const label = attrDef?.label ?? config.attribute ?? "?";
	return `${label} ${config.from ?? "?"} \u2192 ${config.to ?? "?"} (${config.period ?? "?"}ms)`;
}
