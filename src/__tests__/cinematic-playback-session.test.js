import { describe, expect, it, vi } from "vitest";
import { MODULE_ID } from "../../scripts/time-triggers/core/constants.js";
import { CinematicPlaybackSession } from "../../scripts/cinematic/model/cinematic-playback-session.js";

class FakeAbortController {
	constructor() {
		this.abort = vi.fn();
		this.signal = {};
	}
}

describe("cinematic playback session", () => {
	it("cancels active timeline handles and walker abort controllers", () => {
		const session = new CinematicPlaybackSession();
		const handle = { status: "running", cancel: vi.fn() };
		const abort = { abort: vi.fn() };
		session.activeHandle = handle;
		session.activeWalkerAbort = abort;

		session.cancelRunning("replaced");

		expect(handle.cancel).toHaveBeenCalledWith("replaced");
		expect(abort.abort).toHaveBeenCalledWith("replaced");
		expect(session.activeHandle).toBe(null);
		expect(session.activeWalkerAbort).toBe(null);
	});

	it("tracks walker and active timeline handles", () => {
		const session = new CinematicPlaybackSession();
		const abortController = session.startWalker(FakeAbortController);
		const handle = { status: "running" };

		session.setActiveHandle(handle);

		expect(session.activeWalkerAbort).toBe(abortController);
		expect(session.activeHandle).toBe(handle);

		session.clearActiveRun();

		expect(session.activeWalkerAbort).toBe(null);
		expect(session.activeHandle).toBe(null);
	});

	it("warns and skips revert when no snapshot is available", () => {
		const session = new CinematicPlaybackSession();
		const logger = { warn: vi.fn() };

		expect(session.revert({ applyState: vi.fn(), logger })).toBe(false);

		expect(logger.warn).toHaveBeenCalledWith(`[${MODULE_ID}] Cinematic: no snapshot available for revert.`);
	});

	it("reverts snapshot state, cancels active work, refreshes perception, and clears the snapshot", () => {
		const session = new CinematicPlaybackSession();
		const snapshot = { "tag:tile": { alpha: 0 } };
		const targets = new Map();
		const applyState = vi.fn();
		const canvas = { perception: { update: vi.fn() } };
		const logger = { log: vi.fn(), error: vi.fn(), warn: vi.fn() };
		const handle = { status: "running", cancel: vi.fn() };
		const abort = { abort: vi.fn() };

		session.setSnapshot(snapshot, targets);
		session.activeHandle = handle;
		session.activeWalkerAbort = abort;

		expect(session.revert({ applyState, canvas, logger })).toBe(true);

		expect(handle.cancel).toHaveBeenCalledWith("reverted");
		expect(abort.abort).toHaveBeenCalledWith("reverted");
		expect(applyState).toHaveBeenCalledWith(snapshot, targets);
		expect(canvas.perception.update).toHaveBeenCalledWith({ refreshLighting: true, refreshVision: true });
		expect(logger.log).toHaveBeenCalledWith(`[${MODULE_ID}] Cinematic: reverted to pre-cinematic state.`);
		expect(session.preSnapshot).toBe(null);
		expect(session.preTargets).toBe(null);
	});

	it("logs revert errors and still clears the snapshot", () => {
		const session = new CinematicPlaybackSession();
		const err = new Error("apply failed");
		const logger = { log: vi.fn(), error: vi.fn(), warn: vi.fn() };

		session.setSnapshot({ alpha: 0 }, new Map());

		expect(session.revert({
			applyState: () => { throw err; },
			logger
		})).toBe(true);

		expect(logger.error).toHaveBeenCalledWith(`[${MODULE_ID}] Cinematic: error during revert:`, err);
		expect(session.preSnapshot).toBe(null);
		expect(session.preTargets).toBe(null);
	});
});
