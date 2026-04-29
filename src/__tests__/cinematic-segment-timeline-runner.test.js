import { describe, expect, it, vi } from "vitest";

import { runSegmentTimeline } from "../../scripts/cinematic/controllers/cinematic-segment-timeline-runner.js";

function createTimelineHarness() {
	const callbacks = {};
	const handle = { id: "timeline-handle" };
	const tl = {
		run: vi.fn(() => handle),
		onComplete: vi.fn((fn) => { callbacks.complete = fn; }),
		onCancel: vi.fn((fn) => { callbacks.cancel = fn; }),
		onError: vi.fn((fn) => { callbacks.error = fn; }),
	};
	return { tl, callbacks, handle };
}

function makeBaseOptions(overrides = {}) {
	const harness = createTimelineHarness();
	const emitEvent = vi.fn();
	const playbackSession = { setActiveHandle: vi.fn() };
	const buildSegmentTimeline = vi.fn((_data, _targets, _Timeline, options) => {
		harness.options = options;
		return { tl: harness.tl };
	});
	return {
		harness,
		options: {
			id: "scene-a",
			cinematicName: "intro",
			segmentName: "main",
			segment: { timeline: [{ duration: 1000 }] },
			targets: new Map(),
			Timeline: class FakeTimeline {},
			isSynchronized: true,
			abortController: new AbortController(),
			playbackSession,
			emitEvent,
			buildSegmentTimeline,
			computeDuration: vi.fn(() => 1234),
			...overrides
		}
	};
}

describe("cinematic segment timeline runner", () => {
	it("builds and runs a synchronized timeline while emitting lifecycle events", async () => {
		const { harness, options } = makeBaseOptions();
		const resultPromise = runSegmentTimeline(options);

		harness.options.onStepComplete(2);
		harness.callbacks.complete();
		const result = await resultPromise;

		expect(options.emitEvent).toHaveBeenCalledWith({ type: "timeline-start", segmentName: "main", durationMs: 1234 });
		expect(options.emitEvent).toHaveBeenCalledWith({ type: "step-complete", segmentName: "main", stepIndex: 2 });
		expect(options.emitEvent).toHaveBeenCalledWith({ type: "timeline-end", segmentName: "main" });
		expect(harness.tl.run).toHaveBeenCalledWith({ broadcast: true, commit: true });
		expect(options.playbackSession.setActiveHandle).toHaveBeenCalledWith(harness.handle);
		expect(result).toEqual({ cancelled: false });
	});

	it("returns cancelled when the timeline cancels", async () => {
		const { harness, options } = makeBaseOptions({ isSynchronized: false });
		const resultPromise = runSegmentTimeline(options);

		harness.callbacks.cancel();
		await expect(resultPromise).resolves.toEqual({ cancelled: true });
		expect(harness.tl.run).toHaveBeenCalledWith({ broadcast: false, commit: false });
		expect(options.emitEvent).not.toHaveBeenCalledWith({ type: "timeline-end", segmentName: "main" });
	});

	it("returns cancelled when the abort signal fires", async () => {
		const { options } = makeBaseOptions();
		const resultPromise = runSegmentTimeline(options);

		options.abortController.abort();
		await expect(resultPromise).resolves.toEqual({ cancelled: true });
	});

	it("propagates timeline errors", async () => {
		const { harness, options } = makeBaseOptions();
		const resultPromise = runSegmentTimeline(options);

		harness.callbacks.error("failed-step");
		await expect(resultPromise).rejects.toThrow("timeline error: failed-step");
	});
});
