import { describe, expect, it, vi } from "vitest";
import { handleWatchedPlaceableClick } from "../../scripts/tile-interactions/controllers/placeable-click-controller.js";

function makeEntry(overrides = {}) {
	return {
		doc: { id: "placeable-a" },
		placeable: { id: "object-a" },
		animConfig: { always: [{ name: "glow" }], idle: [], hover: [] },
		clickConfig: [{ type: "tile-prop" }],
		macroUuid: "Macro.abc",
		...overrides,
	};
}

describe("placeable click controller", () => {
	it("debounces clicks already in progress", async () => {
		const clickingPlaceables = new Set(["placeable-a"]);
		const playAnimation = vi.fn();

		const handled = await handleWatchedPlaceableClick(makeEntry(), {
			clickingPlaceables,
			toggleStates: new WeakMap(),
			stopHoverAnimator: vi.fn(),
			startHoverAnimator: vi.fn(),
			activeHoverAnimators: new Map(),
			playAnimation,
		});

		expect(handled).toBe(false);
		expect(playAnimation).not.toHaveBeenCalled();
	});

	it("stops hover, plays click animations, executes macro, and restores hover state", async () => {
		const animator = { setState: vi.fn() };
		const macro = { execute: vi.fn() };
		const clickConfig = [{ type: "tile-prop" }, { type: "tile-scale" }];
		const entry = makeEntry({ clickConfig });
		const clickingPlaceables = new Set();
		const toggleStates = new WeakMap();
		const stopHoverAnimator = vi.fn();
		const startHoverAnimator = vi.fn();
		const playAnimation = vi.fn(() => Promise.resolve());

		const handled = await handleWatchedPlaceableClick(entry, {
			clickingPlaceables,
			toggleStates,
			stopHoverAnimator,
			startHoverAnimator,
			activeHoverAnimators: new Map([["placeable-a", animator]]),
			getHoveredPlaceableId: () => "placeable-a",
			playAnimation,
			resolveUuid: vi.fn(() => Promise.resolve(macro)),
		});

		expect(handled).toBe(true);
		expect(stopHoverAnimator).toHaveBeenCalledWith("placeable-a");
		expect(playAnimation).toHaveBeenCalledTimes(2);
		expect(playAnimation).toHaveBeenNthCalledWith(1, entry.doc, clickConfig[0], { toggleStates });
		expect(macro.execute).toHaveBeenCalledWith({ placeable: entry.placeable });
		expect(clickingPlaceables.has("placeable-a")).toBe(false);
		expect(startHoverAnimator).toHaveBeenCalledWith("placeable-a", entry.placeable, entry.animConfig);
		expect(animator.setState).toHaveBeenCalledWith("hover");
	});

	it("logs missing macros and still clears click state", async () => {
		const clickingPlaceables = new Set();
		const logger = { warn: vi.fn() };

		await handleWatchedPlaceableClick(makeEntry({ clickConfig: [] }), {
			clickingPlaceables,
			toggleStates: new WeakMap(),
			stopHoverAnimator: vi.fn(),
			startHoverAnimator: vi.fn(),
			activeHoverAnimators: new Map(),
			resolveUuid: vi.fn(() => Promise.resolve(null)),
			logger,
		});

		expect(logger.warn).toHaveBeenCalledWith("[eidolon-utilities] tile-interactions: macro not found: Macro.abc");
		expect(clickingPlaceables.has("placeable-a")).toBe(false);
	});
});
