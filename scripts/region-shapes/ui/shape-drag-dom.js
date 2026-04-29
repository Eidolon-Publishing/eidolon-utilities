const INSERT_CLASSES = ["rs-shape--insert-before", "rs-shape--insert-after"];
const DRAG_STATE_CLASSES = ["is-dragging", "rs-drop-over"];

export function clearAllShapeDragIndicators(root = document) {
	for (const el of root.querySelectorAll(INSERT_CLASSES.map((className) => `.${className}`).join(", "))) {
		el.classList.remove(...INSERT_CLASSES);
	}
}

export function setShapeDragContainersActive(containers, active) {
	for (const container of containers) {
		container?.classList.toggle("rs-drag-active", active);
	}
}

export function cleanupShapeDragClasses(containers, root = document) {
	clearAllShapeDragIndicators(root);
	setShapeDragContainersActive(containers, false);
	for (const el of root.querySelectorAll(DRAG_STATE_CLASSES.map((className) => `.${className}`).join(", "))) {
		el.classList.remove(...DRAG_STATE_CLASSES);
	}
}

export function ensureShapeDragHandle(fieldset) {
	const existing = fieldset.querySelector(".rs-drag-handle");
	if (existing) return existing;

	const grip = document.createElement("i");
	grip.className = "fa-solid fa-grip-vertical rs-drag-handle";
	grip.title = "Drag to reorder or copy to another region";
	fieldset.prepend(grip);
	return grip;
}

export function computeShapeDropMode(fieldset, clientY) {
	const rect = fieldset.getBoundingClientRect();
	const midY = rect.top + rect.height / 2;
	return clientY < midY ? "before" : "after";
}

export function markShapeInsertPosition(fieldset, mode) {
	clearAllShapeDragIndicators();
	fieldset.classList.add(mode === "before" ? "rs-shape--insert-before" : "rs-shape--insert-after");
}
