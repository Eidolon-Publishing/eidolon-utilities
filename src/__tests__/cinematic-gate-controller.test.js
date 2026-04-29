import { describe, expect, it, vi } from "vitest";
import { processGate } from "../../scripts/cinematic/controllers/cinematic-gate-controller.js";

describe("cinematic gate controller", () => {
	it("starts and detaches a temporary animator for tile-click gates", async () => {
		const start = vi.fn();
		const detach = vi.fn();
		const AnimatorClass = vi.fn(() => ({ start, detach }));
		const createAwaitPromiseFn = vi.fn(() => Promise.resolve());
		const placeable = {};
		const targets = new Map([
			["tag:door", { kind: "placeable", placeable }]
		]);

		await processGate(
			{ event: "tile-click", target: "tag:door", animation: { idle: ["pulse"] } },
			targets,
			{ signal: new AbortController().signal },
			{ AnimatorClass, createAwaitPromiseFn }
		);

		expect(AnimatorClass).toHaveBeenCalledWith(placeable, { idle: ["pulse"] });
		expect(start).toHaveBeenCalledOnce();
		expect(createAwaitPromiseFn).toHaveBeenCalledWith(
			{ event: "tile-click", target: "tag:door", animation: { idle: ["pulse"] } },
			{ signal: expect.any(AbortSignal), eventBus: null }
		);
		expect(detach).toHaveBeenCalledOnce();
	});

	it("detaches the animator when the gate promise rejects", async () => {
		const detach = vi.fn();
		const AnimatorClass = vi.fn(() => ({ start: vi.fn(), detach }));
		const createAwaitPromiseFn = vi.fn(() => Promise.reject(new Error("cancelled")));
		const targets = new Map([
			["tag:door", { kind: "placeable", placeable: {} }]
		]);

		await expect(processGate(
			{ event: "tile-click", target: "tag:door", animation: {} },
			targets,
			{ signal: new AbortController().signal },
			{ AnimatorClass, createAwaitPromiseFn }
		)).rejects.toThrow("cancelled");

		expect(detach).toHaveBeenCalledOnce();
	});
});
