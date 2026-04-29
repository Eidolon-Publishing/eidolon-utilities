import { buildSelectGroup, buildNumberGroup, buildColorGroup } from "../../common/ui/form-builders.js";
import { makeDraggable } from "../../common/ui/drag-reorder.js";
import { listEasingNames } from "../../tween/core/easing.js";
import { listInterpolationModes } from "../../tween/core/color-interpolation.js";
import { readClickSlot } from "../controllers/tile-animation-form-reader.js";
import {
	CLICK_ATTRIBUTES,
	CLICK_TILE_PROP_DEFAULTS,
	CLICK_TILE_SCALE_DEFAULTS,
	CLICK_TILE_TINT_DEFAULTS
} from "../model/animation-config-schema.js";
import { summarizeClickConfig } from "../model/animation-config-view-model.js";
import { renumberSlots } from "./tile-animation-slot-list-view.js";

export function buildClickSlot(config, index) {
	const type = config.type ?? "tile-prop";
	const mode = config.mode ?? "bounce";
	const easingNames = listEasingNames();

	const card = document.createElement("div");
	card.classList.add("idle-anim__slot", "is-collapsed", "ti-click-slot");
	card.dataset.index = String(index);

	const header = document.createElement("div");
	header.classList.add("idle-anim__slot-header");
	const chevron = document.createElement("i");
	chevron.classList.add("fa-solid", "fa-chevron-right", "idle-anim__slot-chevron");
	const title = document.createElement("span");
	title.classList.add("idle-anim__slot-title");
	title.textContent = `Animation ${index + 1}`;
	const summary = document.createElement("span");
	summary.classList.add("idle-anim__slot-summary");
	summary.textContent = summarizeClickConfig(config);
	const removeBtn = document.createElement("button");
	removeBtn.type = "button";
	removeBtn.classList.add("idle-anim__slot-remove");
	removeBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
	removeBtn.title = "Remove animation";
	header.append(chevron, title, summary, removeBtn);
	card.appendChild(header);

	const body = document.createElement("div");
	body.classList.add("idle-anim__slot-body");

	const modeTypeRow = document.createElement("div");
	modeTypeRow.classList.add("idle-anim__range-row");
	modeTypeRow.appendChild(buildSelectGroup("Mode", "ti-click__mode", [
		{ value: "bounce", label: "Bounce", selected: mode === "bounce" },
		{ value: "toggle", label: "Toggle", selected: mode === "toggle" },
	]));
	modeTypeRow.appendChild(buildSelectGroup("Type", "ti-click__type", [
		{ value: "tile-prop", label: "Numeric", selected: type === "tile-prop" },
		{ value: "tile-tint", label: "Tint", selected: type === "tile-tint" },
		{ value: "tile-scale", label: "Scale", selected: type === "tile-scale" },
	]));
	body.appendChild(modeTypeRow);

	const fieldsContainer = document.createElement("div");
	fieldsContainer.classList.add("idle-anim__type-fields");
	body.appendChild(fieldsContainer);

	function renderTypeFields(currentType, currentConfig) {
		fieldsContainer.innerHTML = "";

		if (currentType === "tile-tint") {
			const modes = listInterpolationModes();
			const fromColor = currentConfig.fromColor ?? CLICK_TILE_TINT_DEFAULTS.fromColor;
			const toColor = currentConfig.toColor ?? CLICK_TILE_TINT_DEFAULTS.toColor;
			const colorMode = currentConfig.mode ?? "oklch";

			const colorRow = document.createElement("div");
			colorRow.classList.add("idle-anim__range-row");
			colorRow.appendChild(buildColorGroup("From", "ti-click__from-color", fromColor));
			colorRow.appendChild(buildColorGroup("To", "ti-click__to-color", toColor));
			fieldsContainer.appendChild(colorRow);
			fieldsContainer.appendChild(buildSelectGroup("Interpolation", "ti-click__color-mode",
				modes.map((modeName) => ({ value: modeName, label: modeName, selected: modeName === colorMode }))
			));
		} else if (currentType === "tile-scale") {
			const fromScale = currentConfig.fromScale ?? CLICK_TILE_SCALE_DEFAULTS.fromScale;
			const toScale = currentConfig.toScale ?? CLICK_TILE_SCALE_DEFAULTS.toScale;

			const scaleRow = document.createElement("div");
			scaleRow.classList.add("idle-anim__range-row");
			scaleRow.appendChild(buildNumberGroup("From", "ti-click__from-scale", fromScale, { step: "0.01", min: "0.01" }));
			scaleRow.appendChild(buildNumberGroup("To", "ti-click__to-scale", toScale, { step: "0.01", min: "0.01" }));
			fieldsContainer.appendChild(scaleRow);

			const hint = document.createElement("p");
			hint.classList.add("idle-anim__hint");
			hint.textContent = "1.0 = original size. Scales from center.";
			fieldsContainer.appendChild(hint);
		} else {
			const attribute = currentConfig.attribute ?? CLICK_TILE_PROP_DEFAULTS.attribute;
			const from = currentConfig.from ?? CLICK_TILE_PROP_DEFAULTS.from;
			const to = currentConfig.to ?? CLICK_TILE_PROP_DEFAULTS.to;

			fieldsContainer.appendChild(buildSelectGroup("Attribute", "ti-click__attribute",
				CLICK_ATTRIBUTES.map((attr) => ({ value: attr.value, label: attr.label, selected: attr.value === attribute }))
			));

			const rangeRow = document.createElement("div");
			rangeRow.classList.add("idle-anim__range-row");
			rangeRow.appendChild(buildNumberGroup("From", "ti-click__from", from, { step: "0.01" }));
			rangeRow.appendChild(buildNumberGroup("To", "ti-click__to", to, { step: "0.01" }));
			fieldsContainer.appendChild(rangeRow);
		}
	}

	renderTypeFields(type, config);

	const period = config.period ?? (type === "tile-tint" ? CLICK_TILE_TINT_DEFAULTS.period : CLICK_TILE_PROP_DEFAULTS.period);
	const easing = config.easing ?? "easeOutCubic";

	body.appendChild(buildNumberGroup("Period (ms)", "ti-click__period", period, { min: "50", step: "50" }));
	body.appendChild(buildSelectGroup("Easing", "ti-click__easing",
		easingNames.map((easingName) => ({ value: easingName, label: easingName, selected: easingName === easing }))
	));

	card.appendChild(body);

	const typeSelect = card.querySelector(".ti-click__type");
	typeSelect?.addEventListener("change", () => {
		const newType = typeSelect.value;
		const defaults = newType === "tile-tint" ? CLICK_TILE_TINT_DEFAULTS
			: newType === "tile-scale" ? CLICK_TILE_SCALE_DEFAULTS
			: CLICK_TILE_PROP_DEFAULTS;
		renderTypeFields(newType, defaults);
	});

	header.addEventListener("click", (event) => {
		if (event.target.closest(".idle-anim__slot-remove")) return;
		card.classList.toggle("is-collapsed");
		if (card.classList.contains("is-collapsed")) {
			const cfg = readClickSlot(card);
			if (cfg) summary.textContent = summarizeClickConfig(cfg);
		}
	});

	removeBtn.addEventListener("click", (event) => {
		event.stopPropagation();
		const container = card.parentElement;
		card.remove();
		if (container) renumberSlots(container, "ti-click-slot", "Animation");
	});

	makeDraggable(card, { dropGroup: "click" });

	return card;
}
