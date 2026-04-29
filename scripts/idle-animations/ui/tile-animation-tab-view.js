import { buildColorGroup, buildNumberGroup, buildSelectGroup } from "../../common/ui/form-builders.js";
import { makeDraggable, makeDropContainer } from "../../common/ui/drag-reorder.js";
import { listInterpolationModes } from "../../tween/core/color-interpolation.js";
import { listEasingNames } from "../../tween/core/easing.js";
import { getIdleAnimationConfigs } from "../loop-runner.js";
import {
	ATTRIBUTES,
	TILE_PROP_DEFAULTS,
	TILE_SCALE_DEFAULTS,
	TILE_TINT_DEFAULTS,
	getAttributeDefaults,
	summarizeConfig
} from "../model/tile-animation-config.js";
import { readSlotConfig } from "./tile-animation-form-reader.js";

export function buildTabContent(doc) {
	const configs = getIdleAnimationConfigs(doc);
	const section = document.createElement("section");
	section.classList.add("eidolon-idle-animation");

	const slotsContainer = document.createElement("div");
	slotsContainer.classList.add("idle-anim__slots");
	for (let i = 0; i < configs.length; i++) {
		slotsContainer.appendChild(buildSlot(doc, configs[i], i));
	}
	section.appendChild(slotsContainer);

	makeDropContainer(slotsContainer, {
		dropGroup: "idle-anim",
		onDrop() {
			renumberSlots(slotsContainer);
		},
	});

	const addBtn = document.createElement("button");
	addBtn.type = "button";
	addBtn.classList.add("idle-anim__add");
	addBtn.innerHTML = '<i class="fa-solid fa-plus"></i> Add Animation';
	addBtn.addEventListener("click", () => {
		const count = slotsContainer.querySelectorAll(".idle-anim__slot").length;
		const slot = buildSlot(doc, TILE_PROP_DEFAULTS, count);
		slot.classList.remove("is-collapsed");
		slotsContainer.appendChild(slot);
	});
	section.appendChild(addBtn);

	const actions = document.createElement("div");
	actions.classList.add("idle-anim__actions");
	const previewBtn = document.createElement("button");
	previewBtn.type = "button";
	previewBtn.classList.add("idle-anim__preview");
	previewBtn.innerHTML = '<i class="fa-solid fa-play"></i> Preview All';
	actions.append(previewBtn);
	section.appendChild(actions);

	return section;
}

function buildSlot(doc, config, index) {
	const type = config.type ?? "tile-prop";
	const easingNames = listEasingNames();
	const card = document.createElement("div");
	card.classList.add("idle-anim__slot", "is-collapsed");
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
	summary.textContent = summarizeConfig(config);
	const removeBtn = document.createElement("button");
	removeBtn.type = "button";
	removeBtn.classList.add("idle-anim__slot-remove");
	removeBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
	removeBtn.title = "Remove animation";
	header.append(chevron, title, summary, removeBtn);
	card.appendChild(header);

	const body = document.createElement("div");
	body.classList.add("idle-anim__slot-body");
	body.appendChild(buildTypeSelector(type));

	const fieldsContainer = document.createElement("div");
	fieldsContainer.classList.add("idle-anim__type-fields");
	body.appendChild(fieldsContainer);
	renderTypeFields({ fieldsContainer, currentType: type, currentConfig: config, doc });

	const period = config.period ?? (type === "tile-tint" ? TILE_TINT_DEFAULTS.period : TILE_PROP_DEFAULTS.period);
	const easing = config.easing ?? "easeInOutCosine";
	body.appendChild(buildNumberGroup("Period (ms)", "idle-anim__period", period, { min: "100", step: "100" }));
	body.appendChild(buildSelectGroup("Easing", "idle-anim__easing",
		easingNames.map((name) => ({ value: name, label: name, selected: name === easing }))
	));
	card.appendChild(body);

	bindSlotEvents({ card, header, removeBtn, summary, fieldsContainer, doc });
	makeDraggable(card, { dropGroup: "idle-anim" });
	return card;
}

function buildTypeSelector(type) {
	return buildSelectGroup("Type", "idle-anim__type", [
		{ value: "tile-prop", label: "Numeric", selected: type === "tile-prop" || (type !== "tile-tint" && type !== "tile-scale") },
		{ value: "tile-tint", label: "Tint", selected: type === "tile-tint" },
		{ value: "tile-scale", label: "Scale", selected: type === "tile-scale" },
	]);
}

function renderTypeFields({ fieldsContainer, currentType, currentConfig, doc }) {
	fieldsContainer.innerHTML = "";

	if (currentType === "tile-tint") {
		renderTintFields(fieldsContainer, currentConfig);
	} else if (currentType === "tile-scale") {
		renderScaleFields(fieldsContainer, currentConfig);
	} else {
		renderNumericFields({ fieldsContainer, currentConfig, doc });
	}
}

function renderTintFields(fieldsContainer, currentConfig) {
	const modes = listInterpolationModes();
	const fromColor = currentConfig.fromColor ?? TILE_TINT_DEFAULTS.fromColor;
	const toColor = currentConfig.toColor ?? TILE_TINT_DEFAULTS.toColor;
	const mode = currentConfig.mode ?? TILE_TINT_DEFAULTS.mode;

	const colorRow = document.createElement("div");
	colorRow.classList.add("idle-anim__range-row");
	colorRow.appendChild(buildColorGroup("From", "idle-anim__from-color", fromColor));
	colorRow.appendChild(buildColorGroup("To", "idle-anim__to-color", toColor));
	fieldsContainer.appendChild(colorRow);
	fieldsContainer.appendChild(buildSelectGroup("Mode", "idle-anim__mode",
		modes.map((name) => ({ value: name, label: name, selected: name === mode }))
	));
}

function renderScaleFields(fieldsContainer, currentConfig) {
	const fromScale = currentConfig.fromScale ?? TILE_SCALE_DEFAULTS.fromScale;
	const toScale = currentConfig.toScale ?? TILE_SCALE_DEFAULTS.toScale;

	const scaleRow = document.createElement("div");
	scaleRow.classList.add("idle-anim__range-row");
	scaleRow.appendChild(buildNumberGroup("From", "idle-anim__from-scale", fromScale, { step: "0.01", min: "0.01" }));
	scaleRow.appendChild(buildNumberGroup("To", "idle-anim__to-scale", toScale, { step: "0.01", min: "0.01" }));
	fieldsContainer.appendChild(scaleRow);

	const hint = document.createElement("p");
	hint.classList.add("idle-anim__hint");
	hint.textContent = "1.0 = original size. Scales from center.";
	fieldsContainer.appendChild(hint);
}

function renderNumericFields({ fieldsContainer, currentConfig, doc }) {
	const attribute = currentConfig.attribute ?? TILE_PROP_DEFAULTS.attribute;
	const attrDefaults = getAttributeDefaults(attribute, doc);
	const from = currentConfig.from ?? attrDefaults.from;
	const to = currentConfig.to ?? attrDefaults.to;

	fieldsContainer.appendChild(buildSelectGroup("Attribute", "idle-anim__attribute",
		ATTRIBUTES.map((entry) => ({ value: entry.value, label: entry.label, selected: entry.value === attribute }))
	));

	const rangeRow = document.createElement("div");
	rangeRow.classList.add("idle-anim__range-row");
	rangeRow.appendChild(buildNumberGroup("From", "idle-anim__from", from, { step: attrDefaults.step }));
	rangeRow.appendChild(buildNumberGroup("To", "idle-anim__to", to, { step: attrDefaults.step }));
	fieldsContainer.appendChild(rangeRow);

	const attrSelect = fieldsContainer.querySelector(".idle-anim__attribute");
	attrSelect?.addEventListener("change", () => {
		const defs = getAttributeDefaults(attrSelect.value, doc);
		const fromInput = fieldsContainer.querySelector(".idle-anim__from");
		const toInput = fieldsContainer.querySelector(".idle-anim__to");
		if (fromInput) { fromInput.value = String(defs.from); fromInput.step = defs.step; }
		if (toInput) { toInput.value = String(defs.to); toInput.step = defs.step; }
	});
}

function bindSlotEvents({ card, header, removeBtn, summary, fieldsContainer, doc }) {
	const typeSelect = card.querySelector(".idle-anim__type");
	typeSelect?.addEventListener("change", () => {
		const newType = typeSelect.value;
		const defaults = newType === "tile-tint"
			? TILE_TINT_DEFAULTS
			: newType === "tile-scale" ? TILE_SCALE_DEFAULTS : TILE_PROP_DEFAULTS;
		renderTypeFields({ fieldsContainer, currentType: newType, currentConfig: defaults, doc });
	});

	header.addEventListener("click", (event) => {
		if (event.target.closest(".idle-anim__slot-remove")) return;
		card.classList.toggle("is-collapsed");
		if (card.classList.contains("is-collapsed")) {
			const config = readSlotConfig(card);
			if (config) summary.textContent = summarizeConfig(config);
		}
	});

	removeBtn.addEventListener("click", (event) => {
		event.stopPropagation();
		const container = card.parentElement;
		card.remove();
		if (container) renumberSlots(container);
	});
}

function renumberSlots(container) {
	const slots = container.querySelectorAll(".idle-anim__slot");
	slots.forEach((slot, index) => {
		slot.dataset.index = String(index);
		const title = slot.querySelector(".idle-anim__slot-title");
		if (title) title.textContent = `Animation ${index + 1}`;
	});
}
