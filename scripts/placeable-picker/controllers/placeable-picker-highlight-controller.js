import { addHighlight, removeHighlight, clearAllHighlights, hasHighlight } from "../core/canvas-highlight.js";
import { resolveSelector } from "../core/resolver.js";
import { getPickerSelectedIds } from "../model/placeable-picker-state.js";

export function createPlaceablePickerHighlightController({
	getSelections,
	getTilePlaceables,
	resolveSelectorFn = resolveSelector
}) {
	let hoveredPlaceable = null;

	const refreshSelectionHighlights = () => {
		const selectedIds = getPickerSelectedIds(getSelections(), resolveSelectorFn);
		const tiles = getTilePlaceables();

		for (const tile of tiles) {
			const docId = tile.document?.id;
			if (!docId) continue;

			const isSelected = selectedIds.has(docId);
			const isHovered = tile === hoveredPlaceable;
			const highlighted = hasHighlight(tile);

			if (isSelected && !isHovered && !highlighted) {
				addHighlight(tile, { mode: "selected" });
			} else if (!isSelected && highlighted && !isHovered) {
				removeHighlight(tile);
			}
		}
	};

	const hoverByDocumentId = (docId) => {
		const tile = getTilePlaceables().find((placeable) => placeable.document?.id === docId);
		if (!tile) return;

		hoveredPlaceable = tile;
		addHighlight(tile, { mode: "hover" });
	};

	const clearHover = () => {
		if (!hoveredPlaceable) return;

		removeHighlight(hoveredPlaceable);
		hoveredPlaceable = null;
		refreshSelectionHighlights();
	};

	const clearAll = () => {
		hoveredPlaceable = null;
		clearAllHighlights();
	};

	return {
		refreshSelectionHighlights,
		hoverByDocumentId,
		clearHover,
		clearAll
	};
}
