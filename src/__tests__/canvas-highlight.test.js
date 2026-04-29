import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
	addHighlight,
	clearAllHighlights,
	hasHighlight,
	removeHighlight
} from "../../scripts/placeable-picker/core/canvas-highlight.js";

class FakeGraphics {
	constructor() {
		this.alpha = 1;
		this.destroy = vi.fn();
		this.drawRect = vi.fn();
		this.lineStyle = vi.fn();
		this.parent = null;
	}
}

function createContainer() {
	return {
		children: [],
		addChild(child) {
			this.children.push(child);
			child.parent = this;
		},
		removeChild(child) {
			this.children = this.children.filter((candidate) => candidate !== child);
			child.parent = null;
		}
	};
}

function createSprite() {
	return {
		anchor: { set: vi.fn() },
		destroy: vi.fn(),
		parent: null
	};
}

function createPlaceable(id) {
	const container = createContainer();
	return {
		...container,
		center: { x: 0, y: 0 },
		document: { id, width: 40, height: 30 },
		mesh: {
			anchor: { x: 0, y: 0 },
			angle: 0,
			height: 30,
			scale: { x: 1, y: 1 },
			texture: { baseTexture: {} },
			width: 40
		}
	};
}

beforeEach(() => {
	globalThis.canvas = {
		app: {
			ticker: {
				add: vi.fn(),
				remove: vi.fn()
			}
		},
		controls: {
			debug: createContainer()
		}
	};
	globalThis.PIXI = {
		Graphics: FakeGraphics,
		Sprite: {
			from: vi.fn(() => createSprite())
		}
	};
});

afterEach(() => {
	clearAllHighlights();
	delete globalThis.canvas;
	delete globalThis.PIXI;
});

describe("canvas highlight registry", () => {
	it("adds, checks, and removes a highlight for a placeable", () => {
		const placeable = createPlaceable("tile-a");

		expect(addHighlight(placeable, { mode: "hover" })).toBe(true);
		expect(hasHighlight(placeable)).toBe(true);
		expect(placeable.children).toHaveLength(1);
		expect(globalThis.canvas.controls.debug.children).toHaveLength(1);

		removeHighlight(placeable);

		expect(hasHighlight(placeable)).toBe(false);
		expect(placeable.children).toHaveLength(0);
		expect(globalThis.canvas.controls.debug.children).toHaveLength(0);
	});

	it("replaces an existing highlight before adding a new one", () => {
		const placeable = createPlaceable("tile-a");

		addHighlight(placeable, { mode: "hover" });
		const firstBorder = placeable.children[0];
		addHighlight(placeable, { mode: "selected" });

		expect(firstBorder.destroy).toHaveBeenCalledWith({ children: true });
		expect(hasHighlight(placeable)).toBe(true);
		expect(placeable.children).toHaveLength(1);
		expect(globalThis.canvas.controls.debug.children).toHaveLength(1);
		expect(globalThis.canvas.app.ticker.add).toHaveBeenCalledOnce();
	});

	it("clears all active highlights without relying on canvas layer traversal", () => {
		const first = createPlaceable("tile-a");
		const second = createPlaceable("tile-b");

		addHighlight(first, { mode: "selected" });
		addHighlight(second, { mode: "pick" });
		clearAllHighlights();

		expect(hasHighlight(first)).toBe(false);
		expect(hasHighlight(second)).toBe(false);
		expect(first.children).toHaveLength(0);
		expect(second.children).toHaveLength(0);
		expect(globalThis.canvas.controls.debug.children).toHaveLength(0);
		expect(globalThis.canvas.app.ticker.remove).toHaveBeenCalledOnce();
	});

	it("returns false when no renderer can create a highlight", () => {
		const placeable = createPlaceable("tile-a");
		delete globalThis.PIXI;

		expect(addHighlight(placeable)).toBe(false);
		expect(hasHighlight(placeable)).toBe(false);
	});
});
