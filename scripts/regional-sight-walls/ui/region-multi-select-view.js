import { escapeHTML as defaultEscape } from "../../common/ui/foundry-compat.js";
import {
	buildRegionPickerInputHtml,
	getRegionPickerDisplayLabel
} from "../../directional-teleport/ui/config-field-view.js";

/**
 * Resolve a list of region UUIDs into `{ uuid, label }` display entries.
 *
 * @param {string[]} uuids
 * @param {{ fromUuidSyncFn?: Function }} [options]
 * @returns {Array<{ uuid: string, label: string }>}
 */
export function buildRegionEntries(uuids, { fromUuidSyncFn = globalThis.fromUuidSync } = {}) {
	const list = Array.isArray(uuids) ? uuids : [];
	return list.map((uuid) => ({
		uuid,
		label: getRegionPickerDisplayLabel(uuid, { fromUuidSyncFn }) || uuid
	}));
}

/**
 * Markup for a single selected-region pill (label + remove control).
 *
 * @param {{ uuid: string, label?: string, escape?: Function }} params
 * @returns {string}
 */
export function buildRegionPillHtml({ uuid, label, escape = defaultEscape }) {
	return (
		`<span class="eidutil-pill" data-uuid="${escape(uuid)}">` +
		`<i class="fa-solid fa-draw-polygon"></i> ` +
		`<span>${escape(label || uuid)}</span>` +
		`<a class="eidutil-pill-remove" aria-label="Remove region"><i class="fa-solid fa-xmark"></i></a>` +
		`</span>`
	);
}

/**
 * Hidden `<select multiple>` that serializes the chosen UUIDs into a real
 * string array via Foundry's FormDataExtended on WallConfig submit.
 *
 * @param {{ name: string, entries?: Array<{ uuid: string, label?: string }>, escape?: Function }} params
 * @returns {string}
 */
export function buildHiddenRegionSelectHtml({ name, entries = [], escape = defaultEscape }) {
	const options = entries
		.map((entry) => `<option value="${escape(entry.uuid)}" selected>${escape(entry.label || entry.uuid)}</option>`)
		.join("");
	const emptyFallback = entries.length === 0
		? `<input type="hidden" class="eidutil-rsw-empty" name="${escape(name)}" value="">`
		: "";
	return (
		emptyFallback +
		`<select class="eidutil-rsw-uuids" name="${escape(name)}" multiple style="display:none">${options}</select>`
	);
}

/**
 * Full multi-select region control: the hidden persistence select, the pill
 * list of current selections, and the reused directional-teleport combobox as
 * the "add a region" control.
 *
 * @param {{ selectName: string, entries?: Array<{ uuid: string, label?: string }>, escape?: Function }} params
 * @returns {string}
 */
export function buildRegionMultiSelectHtml({ selectName, entries = [], escape = defaultEscape }) {
	const pills = entries
		.map((entry) => buildRegionPillHtml({ uuid: entry.uuid, label: entry.label, escape }))
		.join("");
	const hidden = buildHiddenRegionSelectHtml({ name: selectName, entries, escape });
	const emptyHintDisplay = entries.length > 0 ? ' style="display:none"' : "";
	const addControl =
		`<div class="eidutil-region-picker">` +
		buildRegionPickerInputHtml({ name: "", uuid: "", displayLabel: "", escape, disabled: true }) +
		`</div>`;

	return (
		hidden +
		`<div class="eidutil-rsw-pills">` +
		`<span class="eidutil-pill-empty-hint"${emptyHintDisplay}>No regions selected</span>` +
		pills +
		`</div>` +
		`<div class="eidutil-rsw-add">${addControl}</div>`
	);
}
