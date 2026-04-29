import { describe, expect, it, vi } from "vitest";
import { createInteractionSession } from "../../scripts/tile-interactions/controllers/interaction-session.js";

function createSession({ board = null } = {}) {
	const startHoverAnimator = vi.fn((placeableId, placeable, config, activeHoverAnimators) => {
		activeHoverAnimators.set(placeableId, { placeable, config });
	});
	const stopHoverAnimator = vi.fn((placeableId, activeHoverAnimators) => {
		activeHoverAnimators.delete(placeableId);
		return true;
	});
	const readConfig = vi.fn((doc) => doc.config ?? null);

	const session = createInteractionSession({
		startHoverAnimator,
		stopHoverAnimator,
		readConfig,
		getBoard: () => board
	});

	return { session, startHoverAnimator, stopHoverAnimator, readConfig };
}

describe("tile interaction session", () => {
	it("registers animated placeables and starts hover animators", () => {
		const { session, startHoverAnimator } = createSession();
		const doc = {
			id: "tile-a",
			config: { always: [{ name: "pulse" }], idle: [], hover: [], click: [] }
		};
		const placeable = { id: "object-a" };

		const entry = session.registerPlaceable(doc, placeable, "tile");

		expect(entry).toMatchObject({
			doc,
			placeable,
			placeableType: "tile",
			hasAnimations: true
		});
		expect(session.watchedCount).toBe(1);
		expect(session.state.watchedPlaceables.get("tile-a")).toBe(entry);
		expect(session.state.activeHoverAnimators.has("tile-a")).toBe(true);
		expect(startHoverAnimator).toHaveBeenCalledWith(
			"tile-a",
			placeable,
			doc.config,
			session.state.activeHoverAnimators
		);
	});

	it("registers click-only placeables without starting hover animators", () => {
		const { session, startHoverAnimator } = createSession();
		const doc = {
			id: "drawing-a",
			config: { always: [], idle: [], hover: [], click: [{ name: "bounce" }] }
		};

		const entry = session.registerPlaceable(doc, {}, "drawing");

		expect(entry).toMatchObject({
			placeableType: "drawing",
			hasAnimations: false,
			clickConfig: [{ name: "bounce" }]
		});
		expect(session.watchedCount).toBe(1);
		expect(startHoverAnimator).not.toHaveBeenCalled();
	});

	it("updates an existing placeable by replacing the animator", () => {
		const { session, startHoverAnimator, stopHoverAnimator } = createSession();
		const doc = {
			id: "tile-a",
			object: { id: "object-a" },
			config: { always: [{ name: "old" }], idle: [], hover: [], click: [] }
		};
		session.registerPlaceable(doc, doc.object, "tile");
		startHoverAnimator.mockClear();
		stopHoverAnimator.mockClear();

		doc.config = { always: [{ name: "new" }], idle: [], hover: [], click: [] };
		const entry = session.updatePlaceable(doc, "tile");

		expect(entry.animConfig).toBe(doc.config);
		expect(stopHoverAnimator).toHaveBeenCalledWith("tile-a", session.state.activeHoverAnimators);
		expect(startHoverAnimator).toHaveBeenCalledWith(
			"tile-a",
			doc.object,
			doc.config,
			session.state.activeHoverAnimators
		);
	});

	it("removes inert updates and restores hovered cursor state", () => {
		const board = { style: { cursor: "pointer" } };
		const { session, stopHoverAnimator } = createSession({ board });
		const doc = {
			id: "tile-a",
			object: { id: "object-a" },
			config: { always: [{ name: "old" }], idle: [], hover: [], click: [] }
		};
		session.registerPlaceable(doc, doc.object, "tile");
		session.state.clickingPlaceables.add("tile-a");
		session.state.hoveredPlaceableId = "tile-a";
		session.state.savedCursor = "crosshair";

		doc.config = { always: [], idle: [], hover: [], click: [] };
		const entry = session.updatePlaceable(doc, "tile");

		expect(entry).toBeNull();
		expect(session.watchedCount).toBe(0);
		expect(session.state.clickingPlaceables.has("tile-a")).toBe(false);
		expect(session.state.hoveredPlaceableId).toBeNull();
		expect(session.state.savedCursor).toBeNull();
		expect(board.style.cursor).toBe("crosshair");
		expect(stopHoverAnimator).toHaveBeenCalledWith("tile-a", session.state.activeHoverAnimators);
	});

	it("resets all watched state before a rebuild", () => {
		const board = { style: { cursor: "move" } };
		const { session, stopHoverAnimator } = createSession({ board });
		session.registerPlaceable(
			{ id: "tile-a", config: { always: [{ name: "a" }], idle: [], hover: [], click: [] } },
			{},
			"tile"
		);
		session.registerPlaceable(
			{ id: "tile-b", config: { always: [{ name: "b" }], idle: [], hover: [], click: [] } },
			{},
			"tile"
		);
		session.state.clickingPlaceables.add("tile-a");
		session.state.hoveredPlaceableId = "tile-b";
		session.state.savedCursor = "default";

		session.resetForRebuild();

		expect(stopHoverAnimator).toHaveBeenCalledTimes(2);
		expect(session.watchedCount).toBe(0);
		expect(session.state.activeHoverAnimators.size).toBe(0);
		expect(session.state.clickingPlaceables.size).toBe(0);
		expect(session.state.hoveredPlaceableId).toBeNull();
		expect(session.state.savedCursor).toBeNull();
		expect(board.style.cursor).toBe("default");
	});
});
