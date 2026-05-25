import { activateRegionPicker } from "../../directional-teleport/ui/region-picker-controller.js";
import { normalizeRegionUuids } from "../core/flag-utils.js";
import { buildRegionPillHtml } from "./region-multi-select-view.js";

/**
 * Wire the multi-select region control built by {@link buildRegionMultiSelectHtml}.
 *
 * Reuses the directional-teleport combobox as the "add a region" control: each
 * commit appends a removable pill, and the hidden `<select multiple>` is kept in
 * sync so WallConfig persists the UUIDs as a real string array.
 *
 * @param {HTMLElement} container
 * @param {{ currentSceneId?: string, currentSceneFolder?: string }} [options]
 */
export function activateRegionMultiSelect(container, { currentSceneId, currentSceneFolder } = {}) {
	const hiddenSelect = container.querySelector(".eidutil-rsw-uuids");
	const pillBox = container.querySelector(".eidutil-rsw-pills");
	const emptyHint = container.querySelector(".eidutil-pill-empty-hint");
	const addControl = container.querySelector(".eidutil-rsw-add .eidutil-region-picker");
	if (!hiddenSelect || !pillBox || !addControl) return;

	const currentUuids = () => [...pillBox.querySelectorAll(".eidutil-pill")].map((pill) => pill.dataset.uuid);

	const syncHiddenSelect = () => {
		const uuids = currentUuids();
		const options = uuids.map((uuid) => {
			const option = document.createElement("option");
			option.value = uuid;
			option.selected = true;
			return option;
		});
		hiddenSelect.replaceChildren(...options);

		const existingFallback = container.querySelector(".eidutil-rsw-empty");
		if (uuids.length === 0 && !existingFallback) {
			const fallback = document.createElement("input");
			fallback.type = "hidden";
			fallback.className = "eidutil-rsw-empty";
			fallback.name = hiddenSelect.name;
			fallback.value = "";
			container.insertBefore(fallback, hiddenSelect);
		} else if (uuids.length > 0) {
			existingFallback?.remove();
		}
	};

	const updateHint = () => {
		if (emptyHint) emptyHint.style.display = currentUuids().length > 0 ? "none" : "";
	};

	const addRegion = (uuid, label) => {
		const existing = currentUuids();
		if (normalizeRegionUuids([...existing, uuid]).length === existing.length) return;
		pillBox.insertAdjacentHTML("beforeend", buildRegionPillHtml({ uuid, label }));
		syncHiddenSelect();
		updateHint();
	};

	pillBox.addEventListener("click", (event) => {
		const removeBtn = event.target.closest(".eidutil-pill-remove");
		if (!removeBtn) return;
		event.preventDefault();
		removeBtn.closest(".eidutil-pill")?.remove();
		syncHiddenSelect();
		updateHint();
	});

	activateRegionPicker(addControl, currentSceneId, currentSceneFolder, {
		onSelect: addRegion,
		resetAfterSelect: true
	});

	syncHiddenSelect();
	updateHint();
}
