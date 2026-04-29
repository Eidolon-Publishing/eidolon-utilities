import { describe, expect, it, vi } from "vitest";

import { finalizeCinematicPlayback } from "../../scripts/cinematic/controllers/cinematic-playback-finalizer.js";

function makeOptions(overrides = {}) {
	return {
		id: "scene-a",
		cinematicName: "intro",
		data: { tracking: true },
		targets: new Map([["tag:door", {}]]),
		cancelled: false,
		errored: false,
		playbackSession: {
			clearActiveRun: vi.fn(),
			clearSnapshot: vi.fn()
		},
		clearSceneProgress: vi.fn(),
		stopSounds: vi.fn(),
		emitEvent: vi.fn(),
		logger: { log: vi.fn() },
		setSeenFlag: vi.fn(async () => {}),
		seenKey: vi.fn(() => "seen-key"),
		applyLandingStates: vi.fn(),
		...overrides
	};
}

describe("cinematic playback finalizer", () => {
	it("cleans up and marks a completed tracked cinematic as seen", async () => {
		const options = makeOptions();

		await expect(finalizeCinematicPlayback(options)).resolves.toEqual({ status: "complete" });

		expect(options.playbackSession.clearActiveRun).toHaveBeenCalledOnce();
		expect(options.clearSceneProgress).toHaveBeenCalledWith("scene-a", "intro");
		expect(options.stopSounds).toHaveBeenCalledOnce();
		expect(options.playbackSession.clearSnapshot).toHaveBeenCalledOnce();
		expect(options.emitEvent).toHaveBeenCalledWith({ type: "playback-end", cancelled: false });
		expect(options.setSeenFlag).toHaveBeenCalledWith("seen-key");
		expect(options.logger.log).toHaveBeenCalledWith('[eidolon-utilities] Cinematic "intro" complete on scene scene-a.');
	});

	it("does not mark untracked cinematics as seen", async () => {
		const options = makeOptions({ data: { tracking: false } });

		await expect(finalizeCinematicPlayback(options)).resolves.toEqual({ status: "complete" });

		expect(options.setSeenFlag).not.toHaveBeenCalled();
	});

	it("applies landing states after cancellation and does not mark seen", async () => {
		const options = makeOptions({ cancelled: true });

		await expect(finalizeCinematicPlayback(options)).resolves.toEqual({ status: "cancelled" });

		expect(options.emitEvent).toHaveBeenCalledWith({ type: "playback-end", cancelled: true });
		expect(options.applyLandingStates).toHaveBeenCalledWith(options.data, options.targets);
		expect(options.setSeenFlag).not.toHaveBeenCalled();
		expect(options.logger.log).toHaveBeenCalledWith('[eidolon-utilities] Cinematic "intro" cancelled on scene scene-a.');
	});

	it("applies landing states after errors and does not mark seen", async () => {
		const options = makeOptions({ errored: true });

		await expect(finalizeCinematicPlayback(options)).resolves.toEqual({ status: "errored" });

		expect(options.emitEvent).toHaveBeenCalledWith({ type: "playback-end", cancelled: false });
		expect(options.applyLandingStates).toHaveBeenCalledWith(options.data, options.targets);
		expect(options.setSeenFlag).not.toHaveBeenCalled();
	});
});
