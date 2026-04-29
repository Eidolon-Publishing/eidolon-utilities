import {
	ATTRIBUTES,
	TILE_PROP_DEFAULTS,
	TILE_SCALE_DEFAULTS,
	TILE_TINT_DEFAULTS
} from "../model/tile-animation-config.js";

export function readSlotConfig(slot) {
	const typeEl = slot.querySelector(".idle-anim__type");
	const type = typeEl?.value ?? "tile-prop";
	const period = Number.parseInt(slot.querySelector(".idle-anim__period")?.value, 10);
	const easing = slot.querySelector(".idle-anim__easing")?.value ?? "easeInOutCosine";

	if (!period || period <= 0) return null;

	if (type === "tile-tint") {
		const fromColor = slot.querySelector(".idle-anim__from-color")?.value
			?? slot.querySelector(".idle-anim__from-color-text")?.value
			?? TILE_TINT_DEFAULTS.fromColor;
		const toColor = slot.querySelector(".idle-anim__to-color")?.value
			?? slot.querySelector(".idle-anim__to-color-text")?.value
			?? TILE_TINT_DEFAULTS.toColor;
		const mode = slot.querySelector(".idle-anim__mode")?.value ?? TILE_TINT_DEFAULTS.mode;
		return { type: "tile-tint", fromColor, toColor, mode, period, easing };
	}

	if (type === "tile-scale") {
		const fromScale = Number.parseFloat(slot.querySelector(".idle-anim__from-scale")?.value);
		const toScale = Number.parseFloat(slot.querySelector(".idle-anim__to-scale")?.value);
		if (Number.isNaN(fromScale) || Number.isNaN(toScale) || fromScale <= 0 || toScale <= 0) {
			return null;
		}
		return { type: "tile-scale", fromScale, toScale, period, easing };
	}

	const attribute = slot.querySelector(".idle-anim__attribute")?.value ?? TILE_PROP_DEFAULTS.attribute;
	const from = Number.parseFloat(slot.querySelector(".idle-anim__from")?.value);
	const to = Number.parseFloat(slot.querySelector(".idle-anim__to")?.value);
	if (Number.isNaN(from) || Number.isNaN(to)) return null;

	const attrDef = ATTRIBUTES.find((candidate) => candidate.value === attribute);
	return {
		type: "tile-prop",
		attribute: attrDef?.value ?? attribute,
		from,
		to,
		period,
		easing
	};
}

export function readAllFormValues(panel) {
	const slots = panel.querySelectorAll(".idle-anim__slot");
	const configs = [];
	for (const slot of slots) {
		const config = readSlotConfig(slot);
		if (config) configs.push(config);
	}
	return configs;
}
