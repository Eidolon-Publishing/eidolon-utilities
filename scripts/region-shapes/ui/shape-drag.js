// ── Region shape drag & drop ────────────────────────────────────────────────
//
// Injects drag handles onto RegionConfig "Shapes" tab fieldsets.
// Uses HTML5 dataTransfer to serialize shape data as JSON, enabling
// cross-window drops between two open RegionConfig instances.
//
// Default operation: copy shape to target region.
// Ctrl held during drop: move (removes from source region).
// Same region: reorder within the shapes array.

import { asHTMLElement } from "../../common/ui/foundry-compat.js";
import {
	createShapeDropPlan,
	parseShapeDragPayload,
	serializeShapeDragPayload,
	SHAPE_DRAG_MIME_TYPE
} from "../core/shape-drag-drop-plan.js";
import {
	cleanupShapeDragClasses,
	clearAllShapeDragIndicators,
	computeShapeDropMode,
	ensureShapeDragHandle,
	markShapeInsertPosition,
	setShapeDragContainersActive
} from "./shape-drag-dom.js";

/** @type {Map<string, { app: object, container: HTMLElement }>} */
const openRegionConfigs = new Map();

function trackedContainers() {
	return Array.from(openRegionConfigs.values(), (entry) => entry.container);
}

// ── Drop handler ────────────────────────────────────────────────────────────

/**
 * Handle a shape drop onto a target region.
 * @param {DragEvent} e
 * @param {object} targetRegion - The Foundry RegionDocument
 * @param {number} insertIndex - Index to insert before (-1 = append)
 */
async function handleShapeDrop(e, targetRegion, insertIndex) {
	const payload = parseShapeDragPayload(e.dataTransfer.getData(SHAPE_DRAG_MIME_TYPE));
	const plan = createShapeDropPlan({
		payload,
		targetRegionUuid: targetRegion.uuid,
		targetShapes: targetRegion.shapes,
		insertIndex,
		isMove: e.ctrlKey || e.metaKey,
		clone: foundry.utils.deepClone
	});
	if (!plan) return;

	await targetRegion.update({ shapes: plan.targetShapes });

	if (plan.sourceRemoval) {
		const sourceRegion = await fromUuid(plan.sourceRemoval.sourceRegionUuid);
		if (!sourceRegion) return;
		const sourceShapes = foundry.utils.deepClone(sourceRegion.shapes);
		sourceShapes.splice(plan.sourceRemoval.sourceIndex, 1);
		await sourceRegion.update({ shapes: sourceShapes });
	}
}

// ── Public API ──────────────────────────────────────────────────────────────

/**
 * Inject drag handles onto shape fieldsets in a RegionConfig's Shapes tab.
 * @param {object} app - The RegionConfig application instance
 * @param {HTMLElement|object} html - The render hook html parameter
 */
export function injectShapeDragHandles(app, html) {
	const root = asHTMLElement(html);
	if (!root) return;

	const region = app.document;
	if (!region) return;

	// Find shapes tab content section (not the nav <a> link which also has data-tab)
	const shapesTab = root.querySelector('section.tab[data-tab="shapes"]');
	if (!shapesTab) return;

	// The tab section itself is the drop container (no separate scrollable wrapper)
	const container = shapesTab;

	// Find shape fieldsets
	const fieldsets = container.querySelectorAll("fieldset[data-shape-index]");

	for (const fieldset of fieldsets) {
		const shapeIndex = Number(fieldset.dataset.shapeIndex);

		ensureShapeDragHandle(fieldset);

		// Make the fieldset draggable
		fieldset.setAttribute("draggable", "true");
		fieldset.classList.add("rs-shape-fieldset");

		// Track whether drag started on the handle
		let startedOnHandle = false;
		fieldset.addEventListener("pointerdown", (e) => {
			startedOnHandle = !!e.target.closest(".rs-drag-handle");
		});

		fieldset.addEventListener("dragstart", (e) => {
			if (!startedOnHandle) {
				e.preventDefault();
				return;
			}

			const shapeData = foundry.utils.deepClone(region.shapes[shapeIndex]);
			const payload = serializeShapeDragPayload({
				shape: shapeData,
				sourceRegionUuid: region.uuid,
				sourceIndex: shapeIndex,
			});

			e.dataTransfer.setData(SHAPE_DRAG_MIME_TYPE, payload);
			e.dataTransfer.effectAllowed = "copyMove";

			fieldset.classList.add("is-dragging");
			setShapeDragContainersActive(trackedContainers(), true);
		});

		fieldset.addEventListener("dragover", (e) => {
			if (!e.dataTransfer.types.includes(SHAPE_DRAG_MIME_TYPE)) return;
			e.preventDefault();

			e.dataTransfer.dropEffect =
				e.ctrlKey || e.metaKey ? "move" : "copy";

			markShapeInsertPosition(fieldset, computeShapeDropMode(fieldset, e.clientY));
		});

		fieldset.addEventListener("dragleave", () => {
			fieldset.classList.remove(
				"rs-shape--insert-before",
				"rs-shape--insert-after",
			);
		});

		fieldset.addEventListener("drop", (e) => {
			e.preventDefault();
			e.stopPropagation();
			clearAllShapeDragIndicators();

			if (!e.dataTransfer.types.includes(SHAPE_DRAG_MIME_TYPE)) return;

			const mode = computeShapeDropMode(fieldset, e.clientY);

			const insertIndex =
				mode === "before" ? shapeIndex : shapeIndex + 1;
			handleShapeDrop(e, region, insertIndex);
		});

		fieldset.addEventListener("dragend", () => {
			cleanupShapeDragClasses(trackedContainers());
		});
	}

	// Make the tab section itself a drop zone (for empty regions / appending)
	container.classList.add("rs-drop-container");

	container.addEventListener("dragover", (e) => {
		if (!e.dataTransfer.types.includes(SHAPE_DRAG_MIME_TYPE)) return;
		e.preventDefault();
		e.dataTransfer.dropEffect = e.ctrlKey || e.metaKey ? "move" : "copy";
	});

	container.addEventListener("dragenter", (e) => {
		if (!e.dataTransfer.types.includes(SHAPE_DRAG_MIME_TYPE)) return;
		e.preventDefault();
		container.classList.add("rs-drop-over");
	});

	container.addEventListener("dragleave", (e) => {
		if (e.relatedTarget && container.contains(e.relatedTarget)) return;
		container.classList.remove("rs-drop-over");
	});

	container.addEventListener("drop", (e) => {
		e.preventDefault();
		container.classList.remove("rs-drop-over");
		if (!e.dataTransfer.types.includes(SHAPE_DRAG_MIME_TYPE)) return;

		// Append to end
		handleShapeDrop(e, region, -1);
	});

	// Track this config in the open map
	openRegionConfigs.set(region.uuid, { app, container });
}

/**
 * Remove a RegionConfig from tracking when it closes.
 * @param {object} app - The RegionConfig application instance
 */
export function cleanupShapeDrag(app) {
	const region = app.document;
	if (!region) return;
	openRegionConfigs.delete(region.uuid);
}
