import {
	CLICK_TILE_PROP_DEFAULTS,
	CLICK_TILE_TINT_DEFAULTS
} from "../model/animation-config-schema.js";

export function readEffectSlot(slot, effectParamDefs) {
	const name = slot.querySelector(".ti-effect__type")?.value ?? "float";
	const paramDefs = effectParamDefs[name];
	const config = { name };

	if (paramDefs) {
		for (const def of paramDefs) {
			const el = slot.querySelector(`.ti-effect__${def.key}`);
			if (!el) continue;

			if (def.type === "color") {
				config[def.key] = el.value;
			} else if (def.type === "select") {
				config[def.key] = el.value;
			} else {
				const num = Number.parseFloat(el.value);
				if (!Number.isNaN(num)) config[def.key] = num;
			}
		}
	}

	return config;
}

export function readClickSlot(slot) {
	const type = slot.querySelector(".ti-click__type")?.value ?? "tile-prop";
	const mode = slot.querySelector(".ti-click__mode")?.value ?? "bounce";
	const period = Number.parseInt(slot.querySelector(".ti-click__period")?.value, 10);
	const easing = slot.querySelector(".ti-click__easing")?.value ?? "easeOutCubic";

	if (!period || period <= 0) return null;

	const base = { mode, period, easing };

	if (type === "tile-tint") {
		const fromColor = slot.querySelector(".ti-click__from-color")?.value
			?? slot.querySelector(".ti-click__from-color-text")?.value
			?? CLICK_TILE_TINT_DEFAULTS.fromColor;
		const toColor = slot.querySelector(".ti-click__to-color")?.value
			?? slot.querySelector(".ti-click__to-color-text")?.value
			?? CLICK_TILE_TINT_DEFAULTS.toColor;
		const colorMode = slot.querySelector(".ti-click__color-mode")?.value ?? "oklch";
		return { type: "tile-tint", fromColor, toColor, mode: colorMode, ...base };
	}

	if (type === "tile-scale") {
		const fromScale = Number.parseFloat(slot.querySelector(".ti-click__from-scale")?.value);
		const toScale = Number.parseFloat(slot.querySelector(".ti-click__to-scale")?.value);
		if (Number.isNaN(fromScale) || Number.isNaN(toScale) || fromScale <= 0 || toScale <= 0) return null;
		return { type: "tile-scale", fromScale, toScale, ...base };
	}

	const attribute = slot.querySelector(".ti-click__attribute")?.value ?? CLICK_TILE_PROP_DEFAULTS.attribute;
	const from = Number.parseFloat(slot.querySelector(".ti-click__from")?.value);
	const to = Number.parseFloat(slot.querySelector(".ti-click__to")?.value);
	if (Number.isNaN(from) || Number.isNaN(to)) return null;
	return { type: "tile-prop", attribute, from, to, ...base };
}

export function readTileAnimationFormConfig(section, effectParamDefs) {
	const macroValue = section.querySelector(".ti-macro__uuid")?.value?.trim() || null;
	const cursorChecked = section.querySelector(".ti-cursor-check")?.checked ?? false;
	const config = {
		always: readAllEffectSlots(section, "ti-always-slot", effectParamDefs),
		idle: readAllEffectSlots(section, "ti-idle-slot", effectParamDefs),
		hover: readAllEffectSlots(section, "ti-hover-slot", effectParamDefs),
		click: readAllClickConfigs(section),
	};
	if (macroValue) config.macro = macroValue;
	if (cursorChecked) config.cursor = true;
	return config;
}

function readAllEffectSlots(section, slotClass, effectParamDefs) {
	const configs = [];
	for (const slot of section.querySelectorAll(`.${slotClass}`)) {
		const config = readEffectSlot(slot, effectParamDefs);
		if (config) configs.push(config);
	}
	return configs;
}

function readAllClickConfigs(section) {
	const configs = [];
	for (const slot of section.querySelectorAll(".ti-click-slot")) {
		const config = readClickSlot(slot);
		if (config) configs.push(config);
	}
	return configs;
}
