import {
	addTagSelectorToPickerState,
	getTagPreviewMessage,
	removePickerSelectionAt,
	toggleIdSelectorInPickerState
} from "../model/placeable-picker-state.js";

export function bindPlaceablePickerEvents({
	root,
	state,
	render,
	togglePickMode,
	apply,
	cancel,
	highlightController,
	getTagger,
	getSceneId
}) {
	if (!(root instanceof HTMLElement)) return;

	const tagInput = root.querySelector("[data-role='tag-input']");
	const tagModeSelect = root.querySelector("[data-role='tag-mode']");

	tagModeSelect?.addEventListener("change", (event) => {
		state.tagMode = event.target.value;
	});

	tagInput?.addEventListener("input", () => {
		updateTagPreview({ root, state, getTagger, getSceneId });
	});

	tagInput?.addEventListener("keydown", (event) => {
		if (event.key !== "Enter") return;
		event.preventDefault();
		addTagSelector({ root, state, render });
	});

	root.querySelector("[data-action='add-tag-selector']")?.addEventListener("click", () => {
		addTagSelector({ root, state, render });
	});

	root.querySelector("[data-action='toggle-pick-mode']")?.addEventListener("click", () => {
		void togglePickMode();
	});

	root.querySelectorAll("[data-action='toggle-tile']").forEach((element) => {
		element.addEventListener("click", () => {
			const docId = element.dataset.docId;
			if (!docId) return;
			if (toggleIdSelectorInPickerState(state, docId)) {
				render();
			}
		});

		element.addEventListener("mouseenter", () => {
			const docId = element.dataset.docId;
			if (!docId) return;
			highlightController.hoverByDocumentId(docId);
		});

		element.addEventListener("mouseleave", () => {
			highlightController.clearHover();
		});
	});

	root.querySelectorAll("[data-action='remove-selection']").forEach((button) => {
		button.addEventListener("click", () => {
			const index = Number(button.dataset.selectionIndex);
			if (removePickerSelectionAt(state, index)) {
				render();
			}
		});
	});

	root.querySelector("[data-action='apply']")?.addEventListener("click", () => {
		apply();
	});

	root.querySelector("[data-action='cancel']")?.addEventListener("click", () => {
		cancel();
	});
}

function addTagSelector({ root, state, render }) {
	const input = root.querySelector("[data-role='tag-input']");
	const raw = input?.value?.trim();
	const changed = addTagSelectorToPickerState(state, raw);

	if (input) input.value = "";
	if (changed) render();
}

function updateTagPreview({ root, state, getTagger, getSceneId }) {
	const input = root.querySelector("[data-role='tag-input']");
	const preview = root.querySelector("[data-role='tag-preview']");
	if (!input || !preview) return;

	preview.textContent = getTagPreviewMessage({
		rawTags: input.value,
		tagMode: state.tagMode,
		tagger: getTagger(),
		sceneId: getSceneId()
	});
}
