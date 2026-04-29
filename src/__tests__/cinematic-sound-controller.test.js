import { beforeEach, describe, expect, it, vi } from "vitest";
import {
	getActiveCinematicSoundCount,
	playLocalSound,
	resetCinematicSoundController,
	stopAllCinematicSounds,
	stopCinematicSound
} from "../../scripts/cinematic/controllers/cinematic-sound-controller.js";

describe("cinematic sound controller", () => {
	beforeEach(() => {
		resetCinematicSoundController();
		globalThis.game = {};
		globalThis.foundry = {
			audio: {
				AudioHelper: {
					play: vi.fn()
				}
			}
		};
		vi.spyOn(console, "warn").mockImplementation(() => {});
		vi.spyOn(console, "error").mockImplementation(() => {});
		vi.spyOn(console, "log").mockImplementation(() => {});
	});

	it("plays and tracks a local sound through Foundry AudioHelper", async () => {
		const sound = { stop: vi.fn(), fade: vi.fn() };
		foundry.audio.AudioHelper.play.mockResolvedValue(sound);

		await playLocalSound({
			id: "intro",
			src: "audio/intro.ogg",
			volume: 0.4,
			loop: true,
			fadeIn: 250
		});

		expect(foundry.audio.AudioHelper.play).toHaveBeenCalledWith({
			src: "audio/intro.ogg",
			autoplay: true,
			loop: true,
			volume: 0.4
		}, false);
		expect(sound.fade).toHaveBeenCalledWith(0.4, { duration: 250, from: 0 });
		expect(getActiveCinematicSoundCount()).toBe(1);
	});

	it("warns and skips missing sources", async () => {
		await playLocalSound({ id: "missing" });

		expect(foundry.audio.AudioHelper.play).not.toHaveBeenCalled();
		expect(getActiveCinematicSoundCount()).toBe(0);
		expect(console.warn).toHaveBeenCalledWith(
			"eidolon-utilities | cinematic.sound |",
			"Missing sound source; skipping.",
			{ id: "missing" }
		);
	});

	it("stops a sound immediately or through fade out", async () => {
		const immediate = { stop: vi.fn() };
		const faded = { stop: vi.fn(), fade: vi.fn(() => Promise.resolve()) };
		foundry.audio.AudioHelper.play
			.mockResolvedValueOnce(immediate)
			.mockResolvedValueOnce(faded);

		await playLocalSound({ id: "hit", src: "audio/hit.ogg" });
		await playLocalSound({ id: "ambience", src: "audio/ambience.ogg", fadeOut: 500 });

		stopCinematicSound("hit");
		stopCinematicSound("ambience");

		expect(immediate.stop).toHaveBeenCalledOnce();
		expect(faded.fade).toHaveBeenCalledWith(0, { duration: 500 });
		expect(getActiveCinematicSoundCount()).toBe(0);
	});

	it("stops all tracked sounds", async () => {
		const soundA = { stop: vi.fn() };
		const soundB = { stop: vi.fn() };
		foundry.audio.AudioHelper.play
			.mockResolvedValueOnce(soundA)
			.mockResolvedValueOnce(soundB);

		await playLocalSound({ id: "a", src: "audio/a.ogg" });
		await playLocalSound({ id: "b", src: "audio/b.ogg" });

		stopAllCinematicSounds();

		expect(soundA.stop).toHaveBeenCalledOnce();
		expect(soundB.stop).toHaveBeenCalledOnce();
		expect(getActiveCinematicSoundCount()).toBe(0);
	});
});
