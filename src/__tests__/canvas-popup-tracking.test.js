import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { CanvasPopupTrackingController } from "../../scripts/canvas-popup/core/canvas-popup-tracking.js";

describe("CanvasPopupTrackingController", () => {
	let hooks;
	let ticker;

	beforeEach(() => {
		hooks = {
			nextId: 1,
			callbacks: new Map(),
			on: vi.fn((event, fn) => {
				const id = hooks.nextId++;
				hooks.callbacks.set(id, { event, fn });
				return id;
			}),
			off: vi.fn((event, id) => {
				hooks.callbacks.delete(id);
			})
		};
		ticker = {
			add: vi.fn(),
			remove: vi.fn()
		};
		globalThis.Hooks = hooks;
		globalThis.canvas = { app: { ticker } };
	});

	afterEach(() => {
		delete globalThis.Hooks;
		delete globalThis.canvas;
	});

	it("binds canvas pan tracking and placeable ticker tracking", () => {
		const tracking = new CanvasPopupTrackingController();
		const reposition = vi.fn();

		tracking.bind({ placeable: {} }, reposition);
		hooks.callbacks.get(1).fn();
		ticker.add.mock.calls[0][0]();

		expect(hooks.on).toHaveBeenCalledWith("canvasPan", expect.any(Function));
		expect(ticker.add).toHaveBeenCalledWith(expect.any(Function));
		expect(reposition).toHaveBeenCalledTimes(2);
	});

	it("adds and removes ticker tracking as anchor type changes", () => {
		const tracking = new CanvasPopupTrackingController();

		tracking.bind({ x: 1, y: 2 }, vi.fn());
		expect(ticker.add).not.toHaveBeenCalled();

		tracking.syncAnchor({ placeable: {} });
		expect(ticker.add).toHaveBeenCalledOnce();

		const tickerFn = ticker.add.mock.calls[0][0];
		tracking.syncAnchor({ x: 3, y: 4 });
		expect(ticker.remove).toHaveBeenCalledWith(tickerFn);
	});

	it("disposes hook and ticker subscriptions", () => {
		const tracking = new CanvasPopupTrackingController();

		tracking.bind({ placeable: {} }, vi.fn());
		const tickerFn = ticker.add.mock.calls[0][0];
		tracking.dispose();

		expect(hooks.off).toHaveBeenCalledWith("canvasPan", 1);
		expect(ticker.remove).toHaveBeenCalledWith(tickerFn);
	});
});
