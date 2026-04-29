import { CLICK_ATTRIBUTES, EFFECT_BEHAVIOURS } from "./animation-config-schema.js";

export function summarizeEffectConfig(config) {
	if (!config) return "";
	const name = config.name ?? "float";
	if (name === "tween-prop") {
		const attr = config.attribute ?? "alpha";
		return `Tween ${attr} ${config.from ?? "?"}\u2192${config.to ?? "?"} (${config.period ?? "?"}ms)`;
	}
	if (name === "tween-tint") {
		return `Tween Tint ${config.fromColor ?? "?"}\u2192${config.toColor ?? "?"} (${config.period ?? "?"}ms)`;
	}
	if (name === "tween-scale") {
		const from = config.fromScale != null ? `${Math.round(config.fromScale * 100)}%` : "?";
		const to = config.toScale != null ? `${Math.round(config.toScale * 100)}%` : "?";
		return `Tween Scale ${from}\u2192${to} (${config.period ?? "?"}ms)`;
	}
	const def = EFFECT_BEHAVIOURS.find((behaviour) => behaviour.value === name);
	return def?.label ?? name;
}

export function summarizeClickConfig(config) {
	if (!config) return "";
	const type = config.type ?? "tile-prop";
	const mode = config.mode ?? "bounce";
	const modeLabel = mode.charAt(0).toUpperCase() + mode.slice(1);

	if (type === "tile-tint") {
		return `${modeLabel} Tint ${config.fromColor ?? "?"} \u2192 ${config.toColor ?? "?"} (${config.period ?? "?"}ms)`;
	}
	if (type === "tile-scale") {
		const from = config.fromScale != null ? `${Math.round(config.fromScale * 100)}%` : "?";
		const to = config.toScale != null ? `${Math.round(config.toScale * 100)}%` : "?";
		return `${modeLabel} Scale ${from} \u2192 ${to} (${config.period ?? "?"}ms)`;
	}
	const attrDef = CLICK_ATTRIBUTES.find((attribute) => attribute.value === config.attribute);
	const label = attrDef?.label ?? config.attribute ?? "?";
	return `${modeLabel} ${label} ${config.from ?? "?"} \u2192 ${config.to ?? "?"} (${config.period ?? "?"}ms)`;
}
