import {
	ALL_DIRECTIONS,
	DIRECTION_ICONS,
	DIRECTION_LABELS
} from "../model/direction-matching.js";

export function getRegionPickerDisplayLabel(uuid, { fromUuidSyncFn = globalThis.fromUuidSync } = {}) {
	if (!uuid) return "";
	try {
		const doc = fromUuidSyncFn?.(uuid);
		if (!doc) return uuid;
		const scene = doc.parent;
		return `${doc.name} — ${scene?.name || "?"}`;
	} catch {
		return uuid;
	}
}

export function buildRegionPickerInputHtml({ name, uuid = "", displayLabel = "", escape, disabled = false }) {
	const nameAttribute = name ? ` name="${escape(name)}"` : "";
	const disabledAttribute = disabled ? " disabled" : "";
	return (
		`<input type="hidden"${nameAttribute}${disabledAttribute} value="${escape(uuid)}">` +
		`<input type="text" class="eidutil-region-search" placeholder="Search regions…" autocomplete="off"` +
		` value="${escape(displayLabel)}">` +
		`<input type="text" class="eidutil-region-uuid" placeholder="Paste UUID… (Scene.x.Region.y)" autocomplete="off"` +
		` value="${escape(uuid)}" style="display:none">` +
		`<a class="eidutil-region-mode" title="Switch to UUID paste"><i class="fa-solid fa-keyboard"></i></a>` +
		`<a class="eidutil-region-clear" ${uuid ? "" : 'style="display:none"'}><i class="fa-solid fa-xmark"></i></a>` +
		`<div class="eidutil-region-dropdown" style="display:none"></div>`
	);
}

export function buildDirectionPillsInputHtml({ name, currentValue = "", escape }) {
	const selected = getSelectedDirections(currentValue);
	const pillsHtml = selected
		.map(
			(dir) =>
				`<span class="eidutil-pill" data-value="${escape(dir)}">` +
				`<i class="fa-solid ${DIRECTION_ICONS[dir]}"></i> ` +
				`<span>${DIRECTION_LABELS[dir]}</span>` +
				`<a class="eidutil-pill-remove"><i class="fa-solid fa-xmark"></i></a>` +
				`</span>`
		)
		.join("");

	const hintDisplay = selected.length > 0 ? ' style="display:none"' : "";
	const addDisplay = selected.length >= ALL_DIRECTIONS.length ? ' style="display:none"' : "";
	const optionsHtml = ALL_DIRECTIONS.map(
		(dir) =>
			`<a class="eidutil-pill-option" data-value="${escape(dir)}"` +
			(selected.includes(dir) ? ' style="display:none"' : "") +
			`><i class="fa-solid ${DIRECTION_ICONS[dir]}"></i> ${DIRECTION_LABELS[dir]}</a>`
	).join("");

	return (
		`<input type="hidden" name="${escape(name)}" value="${escape(currentValue)}">` +
		`<div class="eidutil-pill-box">` +
		`<span class="eidutil-pill-empty-hint"${hintDisplay}>Any direction</span>` +
		pillsHtml +
		`</div>` +
		`<div class="eidutil-pill-add-wrapper"${addDisplay}>` +
		`<a class="eidutil-pill-add"><i class="fa-solid fa-plus"></i></a>` +
		`<div class="eidutil-pill-dropdown" style="display:none">${optionsHtml}</div>` +
		`</div>`
	);
}

export function getSelectedDirections(currentValue) {
	return currentValue
		? currentValue.split(",").filter((direction) => ALL_DIRECTIONS.includes(direction))
		: [];
}
