export function scanCanvasInteractionPlaceables(canvasRef, registerPlaceable) {
	const tiles = canvasRef?.tiles?.placeables;
	if (Array.isArray(tiles)) {
		for (const tile of tiles) {
			registerPlaceable(tile.document, tile, "tile");
		}
	}

	const drawings = canvasRef?.drawings?.placeables;
	if (Array.isArray(drawings)) {
		for (const drawing of drawings) {
			registerPlaceable(drawing.document, drawing, "drawing");
		}
	}
}
