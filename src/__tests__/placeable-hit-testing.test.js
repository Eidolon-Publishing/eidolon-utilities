import { describe, expect, it } from "vitest";
import {
	canvasEventToLocalPoint,
	getPlaceableSortScore,
	hitTestWatchedPlaceables
} from "../../scripts/tile-interactions/controllers/placeable-hit-testing.js";

describe("placeable hit testing", () => {
	it("returns the topmost hit and gives drawings a layer bonus", () => {
		const tile = { doc: { id: "tile", sort: 999 }, placeableType: "tile" };
		const drawing = { doc: { id: "drawing", sort: 1 }, placeableType: "drawing" };
		const watched = new Map([
			["tile", tile],
			["drawing", drawing]
		]);

		const hit = hitTestWatchedPlaceables({ x: 10, y: 10 }, watched, {
			pointWithinTileFn: () => true,
			pointWithinDrawingFn: () => true
		});

		expect(hit).toBe(drawing);
		expect(getPlaceableSortScore(drawing)).toBeGreaterThan(getPlaceableSortScore(tile));
	});

	it("ignores entries that do not contain the point", () => {
		const tile = { doc: { id: "tile", sort: 1 }, placeableType: "tile" };
		const drawing = { doc: { id: "drawing", sort: 2 }, placeableType: "drawing" };
		const watched = new Map([
			["tile", tile],
			["drawing", drawing]
		]);

		const hit = hitTestWatchedPlaceables({ x: 10, y: 10 }, watched, {
			pointWithinTileFn: () => true,
			pointWithinDrawingFn: () => false
		});

		expect(hit).toBe(tile);
	});

	it("normalizes canvas events to active layer local points", () => {
		const point = { x: 4, y: 9 };
		expect(canvasEventToLocalPoint({}, {
			activeLayer: {
				toLocal: () => point
			}
		})).toBe(point);

		expect(canvasEventToLocalPoint({}, {
			activeLayer: {
				toLocal: () => ({ x: Number.NaN, y: 0 })
			}
		})).toBeNull();
	});
});
