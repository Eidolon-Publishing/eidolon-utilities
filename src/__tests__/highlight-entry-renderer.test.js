import { describe, expect, it, vi } from "vitest";
import {
	createHighlightEntry,
	destroyHighlightEntry,
	resolveHighlightStyle
} from "../../scripts/placeable-picker/core/highlight-entry-renderer.js";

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
		alpha: 1,
		anchor: { set: vi.fn() },
		destroy: vi.fn(),
		parent: null
	};
}

function createPixi(sprite) {
	return {
		Graphics: FakeGraphics,
		Sprite: {
			from: vi.fn(() => sprite)
		}
	};
}

function createTicker() {
	return {
		add: vi.fn(),
		remove: vi.fn()
	};
}

function createPlaceable() {
	const container = createContainer();
	return {
		...container,
		center: { x: 10, y: 20 },
		document: { width: 120, height: 80 },
		mesh: {
			anchor: { x: 0.5, y: 0.5 },
			angle: 45,
			height: 80,
			scale: { x: 1, y: 1 },
			texture: { baseTexture: {} },
			width: 120
		}
	};
}

describe("highlight entry renderer", () => {
	it("resolves preset and custom highlight styles", () => {
		expect(resolveHighlightStyle({ mode: "selected" })).toMatchObject({
			mode: "selected",
			borderColor: 0xD9A441,
			pulse: true
		});

		expect(resolveHighlightStyle({ color: 0x123456, alpha: 0.25 })).toMatchObject({
			mode: "custom",
			borderColor: 0x123456,
			borderAlpha: 0.25,
			spriteTint: 0x123456
		});
	});

	it("creates border, sprite, and pulse ticker entries", () => {
		const sprite = createSprite();
		const ticker = createTicker();
		const debugLayer = createContainer();
		const pixi = createPixi(sprite);
		const placeable = createPlaceable();

		const entry = createHighlightEntry(placeable, { mode: "selected" }, {
			canvasRef: { app: { ticker }, controls: { debug: debugLayer } },
			PIXIRef: pixi
		});

		expect(entry.mode).toBe("selected");
		expect(entry.border).toBeInstanceOf(FakeGraphics);
		expect(entry.border.lineStyle).toHaveBeenCalledWith(3, 0xD9A441, 0.8);
		expect(entry.border.drawRect).toHaveBeenCalledWith(0, 0, 120, 80);
		expect(placeable.children).toContain(entry.border);
		expect(debugLayer.children).toContain(sprite);
		expect(sprite.anchor.set).toHaveBeenCalledWith(0.5, 0.5);
		expect(sprite.tint).toBe(0xD9A441);
		expect(ticker.add).toHaveBeenCalledWith(entry.pulseData.fn);

		entry.pulseData.fn(1);
		expect(entry.border.alpha).toBeGreaterThan(0);
		expect(sprite.alpha).toBeGreaterThan(0);
	});

	it("destroys rendered entries and removes pulse tickers", () => {
		const sprite = createSprite();
		const ticker = createTicker();
		const debugLayer = createContainer();
		const placeable = createPlaceable();
		const entry = createHighlightEntry(placeable, { mode: "selected" }, {
			canvasRef: { app: { ticker }, controls: { debug: debugLayer } },
			PIXIRef: createPixi(sprite)
		});

		destroyHighlightEntry(entry, { canvasRef: { app: { ticker } } });

		expect(ticker.remove).toHaveBeenCalledWith(expect.any(Function));
		expect(placeable.children).toEqual([]);
		expect(debugLayer.children).toEqual([]);
		expect(entry.border).toBeNull();
		expect(entry.sprite).toBeNull();
		expect(entry.pulseData).toBeNull();
		expect(sprite.destroy).toHaveBeenCalledWith({ children: true });
	});
});
