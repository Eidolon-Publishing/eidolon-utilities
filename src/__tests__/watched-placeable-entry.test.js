import { describe, expect, it } from "vitest";
import {
	buildWatchedPlaceableEntry,
	hasAnimationStates
} from "../../scripts/tile-interactions/model/watched-placeable-entry.js";

describe("watched placeable entry model", () => {
	it("detects always, idle, and hover animation states", () => {
		expect(hasAnimationStates(null)).toBe(false);
		expect(hasAnimationStates({ always: [], idle: [], hover: [] })).toBe(false);
		expect(hasAnimationStates({ always: [{}], idle: [], hover: [] })).toBe(true);
		expect(hasAnimationStates({ always: [], idle: [{}], hover: [] })).toBe(true);
		expect(hasAnimationStates({ always: [], idle: [], hover: [{}] })).toBe(true);
	});

	it("returns null when config or placeable is missing", () => {
		expect(buildWatchedPlaceableEntry({
			doc: { id: "tile-a" },
			placeable: {},
			placeableType: "tile",
			config: null
		})).toBeNull();

		expect(buildWatchedPlaceableEntry({
			doc: { id: "tile-a" },
			placeable: null,
			placeableType: "tile",
			config: { click: [{}] }
		})).toBeNull();
	});

	it("returns null for inert configs", () => {
		expect(buildWatchedPlaceableEntry({
			doc: { id: "tile-a" },
			placeable: {},
			placeableType: "tile",
			config: { always: [], idle: [], hover: [], click: [] }
		})).toBeNull();
	});

	it("builds entries for animation state configs", () => {
		const doc = { id: "tile-a" };
		const placeable = { name: "Tile A" };
		const config = { always: [{}], idle: [], hover: [], click: [] };

		expect(buildWatchedPlaceableEntry({
			doc,
			placeable,
			placeableType: "tile",
			config
		})).toEqual({
			doc,
			placeable,
			animConfig: config,
			clickConfig: null,
			macroUuid: null,
			placeableType: "tile",
			hasAnimations: true
		});
	});

	it("builds entries for click and macro only configs", () => {
		const clickConfig = [{ type: "tile-scale" }];

		expect(buildWatchedPlaceableEntry({
			doc: { id: "drawing-a" },
			placeable: {},
			placeableType: "drawing",
			config: { always: [], idle: [], hover: [], click: clickConfig, macro: "Macro.abc" }
		})).toMatchObject({
			clickConfig,
			macroUuid: "Macro.abc",
			placeableType: "drawing",
			hasAnimations: false
		});
	});
});
