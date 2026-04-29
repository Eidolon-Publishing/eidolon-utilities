import { describe, expect, it, vi } from "vitest";
import {
	addIdSelectorToPickerState,
	addTagSelectorToPickerState,
	createPlaceablePickerState,
	createPlaceablePickerViewModel,
	getPickerSelectedIds,
	getTagPreviewMessage,
	removePickerSelectionAt,
	toggleIdSelectorInPickerState
} from "../../scripts/placeable-picker/model/placeable-picker-state.js";

describe("placeable picker state", () => {
	it("adds tag selectors using the active tag mode", () => {
		const state = createPlaceablePickerState({ tagMode: "all" });

		expect(addTagSelectorToPickerState(state, "door, locked")).toBe(true);
		expect(state.selections).toEqual(["tags-all:door,locked"]);
		expect(addTagSelectorToPickerState(state, "door, locked")).toBe(false);
		expect(state.selections).toEqual(["tags-all:door,locked"]);
	});

	it("toggles and removes id selectors", () => {
		const state = createPlaceablePickerState();

		expect(addIdSelectorToPickerState(state, "tile-a")).toBe(true);
		expect(addIdSelectorToPickerState(state, "tile-a")).toBe(false);
		expect(toggleIdSelectorInPickerState(state, "tile-a")).toBe(true);
		expect(state.selections).toEqual([]);
		expect(toggleIdSelectorInPickerState(state, "tile-b")).toBe(true);
		expect(removePickerSelectionAt(state, 0)).toBe(true);
		expect(removePickerSelectionAt(state, 0)).toBe(false);
	});

	it("builds selected ids from id and resolved selectors", () => {
		const resolveSelector = vi.fn((selector) => {
			if (selector !== "tag:door") return null;
			return {
				placeables: [
					{ doc: { id: "tile-b" } },
					{ doc: { id: "tile-c" } }
				]
			};
		});

		const ids = getPickerSelectedIds(["id:tile-a", "tag:door"], resolveSelector);

		expect([...ids]).toEqual(["tile-a", "tile-b", "tile-c"]);
		expect(resolveSelector).toHaveBeenCalledWith("tag:door");
	});

	it("builds tile browser view data from canvas placeables", () => {
		const state = createPlaceablePickerState({ selections: ["id:tile-a"] });
		const viewModel = createPlaceablePickerViewModel({
			state,
			tilePlaceables: [
				{ document: { id: "tile-a", texture: { src: "maps/very-long-tile-name-alpha.webp" } } },
				{ document: { id: "tile-b", texture: {} } }
			],
			resolveSelector: () => null
		});

		expect(viewModel).toMatchObject({
			selectionCount: 1,
			tileCount: 2,
			tagModeIsAny: true,
			tagModeIsAll: false
		});
		expect(viewModel.tiles[0]).toMatchObject({
			id: "tile-a",
			name: "very-long-tile-nam...",
			selected: true
		});
		expect(viewModel.tiles[1]).toMatchObject({
			id: "tile-b",
			name: "Tile 2",
			selected: false
		});
	});

	it("formats tag preview text without touching DOM", () => {
		const tagger = {
			getByTag: vi.fn(() => [{}, {}])
		};

		expect(
			getTagPreviewMessage({
				rawTags: "door, locked",
				tagMode: "any",
				tagger,
				sceneId: "scene-a"
			})
		).toBe("2 matching placeable(s)");
		expect(tagger.getByTag).toHaveBeenCalledWith(["door", "locked"], {
			sceneId: "scene-a",
			matchAny: true
		});
		expect(getTagPreviewMessage({ rawTags: "", tagMode: "any", tagger, sceneId: "scene-a" })).toBe("");
		expect(getTagPreviewMessage({ rawTags: "door", tagMode: "all", tagger: null, sceneId: "scene-a" }))
			.toBe("Tagger not available");
	});
});
