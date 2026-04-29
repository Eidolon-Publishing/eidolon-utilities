import { beforeEach, describe, expect, it, vi } from "vitest";
import {
	clearPlaybackProgressListeners,
	emitPlaybackEvent,
	onPlaybackProgress
} from "../../scripts/cinematic/model/playback-progress-bus.js";

describe("playback progress bus", () => {
	beforeEach(() => {
		clearPlaybackProgressListeners();
		vi.spyOn(console, "error").mockImplementation(() => {});
	});

	it("emits events to subscribers until they unsubscribe", () => {
		const listener = vi.fn();
		const unsubscribe = onPlaybackProgress(listener);

		emitPlaybackEvent({ type: "playback-start" });
		unsubscribe();
		emitPlaybackEvent({ type: "playback-end" });

		expect(listener).toHaveBeenCalledOnce();
		expect(listener).toHaveBeenCalledWith({ type: "playback-start" });
	});

	it("continues notifying listeners after one listener fails", () => {
		const failing = vi.fn(() => {
			throw new Error("listener failed");
		});
		const succeeding = vi.fn();

		onPlaybackProgress(failing);
		onPlaybackProgress(succeeding);
		emitPlaybackEvent({ type: "segment-start", segmentName: "main" });

		expect(failing).toHaveBeenCalledOnce();
		expect(succeeding).toHaveBeenCalledWith({ type: "segment-start", segmentName: "main" });
		expect(console.error).toHaveBeenCalledOnce();
	});
});
