import { pointWithinTile } from "../../common/geometry/point-within-tile.js";
import { pointWithinDrawing } from "../../common/geometry/point-within-drawing.js";

export function canvasEventToLocalPoint(event, canvasRef = globalThis.canvas) {
	const layer = canvasRef?.activeLayer;
	if (!layer) return null;

	const point = layer.toLocal(event);
	if (!point || Number.isNaN(point.x) || Number.isNaN(point.y)) return null;
	return point;
}

export function hitTestWatchedPlaceables(
	point,
	watchedPlaceables,
	{
		pointWithinTileFn = pointWithinTile,
		pointWithinDrawingFn = pointWithinDrawing
	} = {}
) {
	let best = null;
	let bestScore = -Infinity;

	for (const entry of watchedPlaceables.values()) {
		const isHit = entry.placeableType === "drawing"
			? pointWithinDrawingFn(entry.doc, point)
			: pointWithinTileFn(entry.doc, point);
		if (!isHit) continue;

		const score = getPlaceableSortScore(entry);
		if (score > bestScore) {
			best = entry;
			bestScore = score;
		}
	}

	return best;
}

export function getPlaceableSortScore(entry) {
	return (entry.doc.sort ?? 0) + (entry.placeableType === "drawing" ? 1e9 : 0);
}
