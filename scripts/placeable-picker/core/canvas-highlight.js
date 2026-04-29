/**
 * Canvas highlight utilities — adds/removes visual highlights on placeables.
 *
 * Two highlight modes:
 *   - **hover**: bright tinted sprite overlay + border (temporary, one at a time)
 *   - **selected**: subtle tinted overlay + pulsing border (persistent, multiple)
 *
 * Sprite overlays are added to canvas.controls.debug (non-destructive).
 * Border graphics are added as children of the placeable (auto-move).
 *
 * Tinted sprite technique inspired by tile-sort by theripper93:
 * https://github.com/theripper93/tile-sort
 */

import {
	createHighlightEntry,
	destroyHighlightEntry
} from "./highlight-entry-renderer.js";

/** WeakMap: placeable → rendered highlight entry */
const highlightMap = new WeakMap();

/** Strong entry registry for bulk cleanup. */
const activeEntries = new Set();

// ── Public API ───────────────────────────────────────────────────────────

/**
 * Add a highlight to a placeable.
 *
 * @param {PlaceableObject} placeable
 * @param {{ mode?: "hover"|"selected"|"pick", color?: number, alpha?: number, pulse?: boolean }} [options]
 * @returns {boolean} true if highlight was added
 */
export function addHighlight(placeable, options = {}) {
	if (!placeable) return false;

	// Remove any existing highlight on this placeable first
	removeHighlight(placeable);

	const entry = createHighlightEntry(placeable, options);
	if (!entry) return false;
	highlightMap.set(placeable, entry);
	activeEntries.add(entry);
	return true;
}

/**
 * Remove highlight from a placeable.
 *
 * @param {PlaceableObject} placeable
 */
export function removeHighlight(placeable) {
	if (!placeable) return;

	const entry = highlightMap.get(placeable);
	if (!entry) return;

	destroyHighlightEntry(entry);
	activeEntries.delete(entry);
	highlightMap.delete(placeable);
}

/**
 * Check if a placeable has a highlight.
 *
 * @param {PlaceableObject} placeable
 * @returns {boolean}
 */
export function hasHighlight(placeable) {
	return highlightMap.has(placeable);
}

/**
 * Remove all picker highlights from the canvas.
 */
export function clearAllHighlights() {
	for (const entry of activeEntries) {
		destroyHighlightEntry(entry);
		highlightMap.delete(entry.placeable);
	}
	activeEntries.clear();
}
