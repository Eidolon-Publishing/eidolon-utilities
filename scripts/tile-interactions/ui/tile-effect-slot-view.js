import { buildSelectGroup, buildNumberGroup, buildColorGroup } from "../../common/ui/form-builders.js";
import { makeDraggable } from "../../common/ui/drag-reorder.js";
import { listEasingNames } from "../../tween/core/easing.js";
import { listInterpolationModes } from "../../tween/core/color-interpolation.js";
import { readEffectSlot } from "../controllers/tile-animation-form-reader.js";
import {
	EFFECT_BEHAVIOURS,
	EFFECT_PARAM_DEFS,
	TWEEN_BEHAVIOURS
} from "../model/animation-config-schema.js";
import { summarizeEffectConfig } from "../model/animation-config-view-model.js";
import { renumberSlots } from "./tile-animation-slot-list-view.js";

export function buildEffectSlot(config, index, slotClass, titlePrefix) {
	const name = config.name ?? "float";
	const easingNames = listEasingNames();
	const interpolationModes = listInterpolationModes();

	const card = document.createElement("div");
	card.classList.add("idle-anim__slot", "is-collapsed", slotClass);
	card.dataset.index = String(index);

	const header = document.createElement("div");
	header.classList.add("idle-anim__slot-header");
	const chevron = document.createElement("i");
	chevron.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
	const title = document.createElement("span");
	title.classList.add("idle-anim__slot-title");
	title.textContent = `${titlePrefix} ${index + 1}`;
	const summary = document.createElement("span");
	summary.classList.add("idle-anim__slot-summary");
	summary.textContent = summarizeEffectConfig(config);
	const removeBtn = document.createElement("button");
	removeBtn.type = "button";
	removeBtn.classList.add("idle-anim__slot-remove");
	removeBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
	removeBtn.title = "Remove effect";
	header.append(chevron, title, summary, removeBtn);
	card.appendChild(header);

	const body = document.createElement("div");
	body.classList.add("idle-anim__slot-body");
	body.appendChild(buildEffectTypeSelect(name, "ti-effect__type"));

	const paramsContainer = document.createElement("div");
	paramsContainer.classList.add("idle-anim__type-fields");
	body.appendChild(paramsContainer);

	function renderParams(behaviourName, currentConfig) {
		paramsContainer.innerHTML = "";
		const paramDefs = EFFECT_PARAM_DEFS[behaviourName];
		if (!paramDefs) return;

		for (const def of paramDefs) {
			const value = currentConfig[def.key] ?? def.default;

			if (def.type === "color") {
				paramsContainer.appendChild(buildColorGroup(def.label, `ti-effect__${def.key}`, value));
			} else if (def.type === "select") {
				let options;
				if (def.options === "interpolation") {
					options = interpolationModes.map((mode) => ({ value: mode, label: mode, selected: mode === value }));
				} else if (Array.isArray(def.options)) {
					options = def.options.map((option) => ({ value: option.value, label: option.label, selected: option.value === value }));
				} else {
					options = easingNames.map((easing) => ({ value: easing, label: easing, selected: easing === value }));
				}
				paramsContainer.appendChild(buildSelectGroup(def.label, `ti-effect__${def.key}`, options));
			} else {
				paramsContainer.appendChild(buildNumberGroup(def.label, `ti-effect__${def.key}`, value, def.attrs ?? {}));
			}
		}
	}

	renderParams(name, config);
	card.appendChild(body);

	const typeSelect = card.querySelector(".ti-effect__type");
	typeSelect?.addEventListener("change", () => {
		renderParams(typeSelect.value, {});
	});

	header.addEventListener("click", (event) => {
		if (event.target.closest(".idle-anim__slot-remove")) return;
		card.classList.toggle("is-collapsed");
		if (card.classList.contains("is-collapsed")) {
			const cfg = readEffectSlot(card, EFFECT_PARAM_DEFS);
			if (cfg) summary.textContent = summarizeEffectConfig(cfg);
		}
	});

	removeBtn.addEventListener("click", (event) => {
		event.stopPropagation();
		const container = card.parentElement;
		card.remove();
		if (container) renumberSlots(container, slotClass, titlePrefix);
	});

	makeDraggable(card, { dropGroup: "effect" });

	return card;
}

function buildEffectTypeSelect(selectedName, cssClass) {
	const group = document.createElement("div");
	group.classList.add("form-group");

	const label = document.createElement("label");
	label.textContent = "Type";
	group.appendChild(label);

	const select = document.createElement("select");
	select.classList.add(cssClass);

	const effectsGroup = document.createElement("optgroup");
	effectsGroup.label = "Effects";
	for (const behaviour of EFFECT_BEHAVIOURS) {
		const option = document.createElement("option");
		option.value = behaviour.value;
		option.textContent = behaviour.label;
		if (behaviour.value === selectedName) option.selected = true;
		effectsGroup.appendChild(option);
	}
	select.appendChild(effectsGroup);

	const tweensGroup = document.createElement("optgroup");
	tweensGroup.label = "Tweens";
	for (const behaviour of TWEEN_BEHAVIOURS) {
		const option = document.createElement("option");
		option.value = behaviour.value;
		option.textContent = behaviour.label;
		if (behaviour.value === selectedName) option.selected = true;
		tweensGroup.appendChild(option);
	}
	select.appendChild(tweensGroup);

	group.appendChild(select);
	return group;
}
