import { describe, expect, it, vi } from "vitest";

import { createCanvasPopupEventBus } from "../../scripts/canvas-popup/core/canvas-popup-events.js";

describe("canvas popup event bus", () => {
	it("dispatches lifecycle events with the popup as first argument", () => {
		const logger = { error: vi.fn() };
		const bus = createCanvasPopupEventBus({ logger });
		const popup = { id: "popup" };
		const listener = vi.fn();

		bus.on("open", listener);
		bus.emit(popup, "open", "payload");

		expect(listener).toHaveBeenCalledWith(popup, "payload");
		expect(logger.error).not.toHaveBeenCalled();
	});

	it("isolates listener failures and logs the event name", () => {
		const logger = { error: vi.fn() };
		const bus = createCanvasPopupEventBus({ logger });
		const error = new Error("listener failed");
		const healthy = vi.fn();

		bus.on("close", () => {
			throw error;
		});
		bus.on("close", healthy);
		bus.emit({ id: "popup" }, "close");

		expect(healthy).toHaveBeenCalledOnce();
		expect(logger.error).toHaveBeenCalledWith(
			"Canvas popup listener failed.",
			error,
			{ event: "close" }
		);
	});

	it("removes listeners", () => {
		const bus = createCanvasPopupEventBus({ logger: { error: vi.fn() } });
		const listener = vi.fn();

		bus.on("dismiss", listener);
		bus.off("dismiss", listener);
		bus.emit({}, "dismiss", "escape");

		expect(listener).not.toHaveBeenCalled();
	});
});
