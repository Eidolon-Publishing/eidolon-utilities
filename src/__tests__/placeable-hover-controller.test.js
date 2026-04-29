import { describe, expect, it, vi } from "vitest";
import {
	resetPlaceableHoverState,
	updatePlaceableHoverState
} from "../../scripts/tile-interactions/controllers/placeable-hover-controller.js";

function makeBoard(cursor = "default") {
	return { style: { cursor } };
}

describe("placeable hover controller", () => {
	it("leaves state unchanged when hover target does not change", () => {
		const animator = { setState: vi.fn() };
		const result = updatePlaceableHoverState({
			hit: { doc: { id: "a" }, clickConfig: [{}] },
			currentHoveredId: "a",
			activeHoverAnimators: new Map([["a", animator]]),
			board: makeBoard(),
			onTokenLayer: true,
			savedCursor: null,
		});

		expect(result).toEqual({ hoveredPlaceableId: "a", savedCursor: null });
		expect(animator.setState).not.toHaveBeenCalled();
	});

	it("transitions previous animator to idle, next animator to hover, and sets pointer cursor", () => {
		const previous = { setState: vi.fn() };
		const next = { setState: vi.fn() };
		const board = makeBoard("crosshair");

		const result = updatePlaceableHoverState({
			hit: { doc: { id: "b" }, animConfig: {}, clickConfig: [{}] },
			currentHoveredId: "a",
			activeHoverAnimators: new Map([["a", previous], ["b", next]]),
			board,
			onTokenLayer: true,
			savedCursor: null,
		});

		expect(previous.setState).toHaveBeenCalledWith("idle");
		expect(next.setState).toHaveBeenCalledWith("hover");
		expect(board.style.cursor).toBe("pointer");
		expect(result).toEqual({ hoveredPlaceableId: "b", savedCursor: "crosshair" });
	});

	it("restores saved cursor when hover leaves or cursor policy disables pointer", () => {
		const previous = { setState: vi.fn() };
		const board = makeBoard("pointer");

		const result = updatePlaceableHoverState({
			hit: null,
			currentHoveredId: "a",
			activeHoverAnimators: new Map([["a", previous]]),
			board,
			onTokenLayer: true,
			savedCursor: "grab",
		});

		expect(previous.setState).toHaveBeenCalledWith("idle");
		expect(board.style.cursor).toBe("grab");
		expect(result).toEqual({ hoveredPlaceableId: null, savedCursor: null });
	});

	it("resets hover state on board leave", () => {
		const previous = { setState: vi.fn() };
		const board = makeBoard("pointer");

		const result = resetPlaceableHoverState({
			currentHoveredId: "a",
			activeHoverAnimators: new Map([["a", previous]]),
			board,
			savedCursor: "default",
		});

		expect(previous.setState).toHaveBeenCalledWith("idle");
		expect(board.style.cursor).toBe("default");
		expect(result).toEqual({ hoveredPlaceableId: null, savedCursor: null });
	});
});
