import { describe, expect, it, vi } from "vitest";
import {
	exportCinematicJsonFromEditor,
	playCinematicFromEditor,
	resetCinematicTrackingFromEditor,
	saveCinematicFromEditor
} from "../../scripts/cinematic/controllers/cinematic-editor-toolbar-controller.js";

function makeDialogClass(action) {
	return class FakeDialog {
		constructor(options) {
			this.options = options;
		}

		render = vi.fn(() => {
			const button = this.options.buttons[action];
			if (button) button.callback();
			else this.options.close();
		});
	};
}

describe("cinematic editor toolbar controller", () => {
	it("saves the current state and reloads a fresh state", async () => {
		const freshState = { id: "fresh" };
		const scene = { id: "scene-a" };
		const state = {
			activeCinematicName: "intro",
			isStale: vi.fn(() => false),
			save: vi.fn()
		};
		const flushPending = vi.fn();
		const loadState = vi.fn(() => freshState);

		await expect(saveCinematicFromEditor({
			scene,
			state,
			loadState,
			flushPending
		})).resolves.toEqual({
			status: "saved",
			state: freshState,
			dirty: false,
			notify: "Cinematic saved."
		});

		expect(flushPending).toHaveBeenCalled();
		expect(state.save).toHaveBeenCalledWith(scene);
		expect(loadState).toHaveBeenCalledWith(scene, "intro");
	});

	it("cancels save when stale data is not overwritten", async () => {
		const state = {
			activeCinematicName: "intro",
			isStale: vi.fn(() => true),
			save: vi.fn()
		};

		await expect(saveCinematicFromEditor({
			scene: {},
			state,
			loadState: vi.fn(),
			DialogClass: makeDialogClass("cancel")
		})).resolves.toEqual({ status: "cancelled", state });

		expect(state.save).not.toHaveBeenCalled();
	});

	it("reloads stale data when requested", async () => {
		const freshState = { id: "fresh" };
		const scene = { id: "scene-a" };
		const state = {
			activeCinematicName: "intro",
			isStale: vi.fn(() => true),
			save: vi.fn()
		};
		const loadState = vi.fn(() => freshState);

		await expect(saveCinematicFromEditor({
			scene,
			state,
			loadState,
			DialogClass: makeDialogClass("reload")
		})).resolves.toEqual({
			status: "reloaded",
			state: freshState,
			dirty: false,
			resetHistory: true,
			notify: "Cinematic reloaded from scene."
		});

		expect(state.save).not.toHaveBeenCalled();
		expect(loadState).toHaveBeenCalledWith(scene, "intro");
	});

	it("overwrites stale data when requested", async () => {
		const freshState = { id: "fresh" };
		const scene = { id: "scene-a" };
		const state = {
			activeCinematicName: "intro",
			isStale: vi.fn(() => true),
			save: vi.fn()
		};

		await expect(saveCinematicFromEditor({
			scene,
			state,
			loadState: () => freshState,
			DialogClass: makeDialogClass("overwrite")
		})).resolves.toMatchObject({ status: "saved", state: freshState });

		expect(state.save).toHaveBeenCalledWith(scene);
	});

	it("reports save failures without replacing state", async () => {
		const err = new Error("write failed");
		const logger = { error: vi.fn() };
		const notifications = { error: vi.fn() };
		const state = {
			activeCinematicName: "intro",
			isStale: vi.fn(() => false),
			save: vi.fn(() => { throw err; })
		};

		await expect(saveCinematicFromEditor({
			scene: {},
			state,
			loadState: vi.fn(),
			logger,
			notifications
		})).resolves.toEqual({ status: "failed", state, error: err });

		expect(logger.error).toHaveBeenCalled();
		expect(notifications.error).toHaveBeenCalledWith("Failed to save cinematic data.");
	});

	it("warns when playback API is unavailable", async () => {
		const notifications = { warn: vi.fn() };

		await expect(playCinematicFromEditor({
			sceneId: "scene-a",
			cinematicName: "intro",
			api: null,
			notifications
		})).resolves.toBe(false);

		expect(notifications.warn).toHaveBeenCalledWith("Cinematic API not available.");
	});

	it("plays and resets cinematic tracking through the injected API", async () => {
		const api = {
			play: vi.fn(),
			reset: vi.fn()
		};
		const notifications = { info: vi.fn() };

		await expect(playCinematicFromEditor({
			sceneId: "scene-a",
			cinematicName: "intro",
			api,
			notifications
		})).resolves.toBe(true);
		await expect(resetCinematicTrackingFromEditor({
			sceneId: "scene-a",
			cinematicName: "intro",
			api,
			notifications
		})).resolves.toBe(true);

		expect(api.play).toHaveBeenCalledWith("scene-a", "intro");
		expect(api.reset).toHaveBeenCalledWith("scene-a", "intro");
		expect(notifications.info).toHaveBeenCalledWith("Cinematic tracking reset.");
	});

	it("copies exported JSON to the clipboard", async () => {
		const clipboard = { writeText: vi.fn() };
		const notifications = { info: vi.fn() };

		const result = await exportCinematicJsonFromEditor({
			data: { trigger: "manual" },
			clipboard,
			notifications
		});

		expect(result).toEqual({
			copied: true,
			json: JSON.stringify({ trigger: "manual" }, null, 2)
		});
		expect(clipboard.writeText).toHaveBeenCalledWith(result.json);
		expect(notifications.info).toHaveBeenCalledWith("Cinematic JSON copied to clipboard.");
	});

	it("falls back to a dialog when clipboard export fails", async () => {
		let dialogOptions = null;
		class FakeDialog {
			constructor(options) {
				dialogOptions = options;
			}

			render = vi.fn();
		}

		const result = await exportCinematicJsonFromEditor({
			data: { text: "<unsafe>" },
			clipboard: { writeText: vi.fn(() => { throw new Error("denied"); }) },
			DialogClass: FakeDialog
		});

		expect(result.copied).toBe(false);
		expect(dialogOptions.title).toBe("Cinematic JSON");
		expect(dialogOptions.content).toContain("&lt;unsafe&gt;");
	});
});
