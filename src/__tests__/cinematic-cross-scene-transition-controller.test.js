import { describe, expect, it, vi } from "vitest";
import { MODULE_ID } from "../../scripts/time-triggers/core/constants.js";
import { seenFlagKey } from "../../scripts/cinematic/model/cinematic-progress-store.js";
import {
	getCrossSceneTransition,
	handleCrossSceneTransition
} from "../../scripts/cinematic/controllers/cinematic-cross-scene-transition-controller.js";

describe("cinematic cross-scene transition controller", () => {
	it("detects only object next edges with a scene", () => {
		expect(getCrossSceneTransition({ next: "outro" })).toBe(null);
		expect(getCrossSceneTransition({ next: { segment: "outro" } })).toBe(null);
		expect(getCrossSceneTransition({ next: { scene: "scene-b" } })).toEqual({ scene: "scene-b" });
	});

	it("cleans up, marks seen, creates pending transition, and views the target scene", async () => {
		const scene = { view: vi.fn() };
		const clearProgress = vi.fn();
		const stopSounds = vi.fn();
		const setFlag = vi.fn();
		const visitedChain = new Set(["scene-a:intro"]);
		const logger = { log: vi.fn(), warn: vi.fn() };

		await expect(handleCrossSceneTransition({
			sceneId: "scene-a",
			cinematicName: "intro",
			data: { entry: "main", tracking: true },
			segment: { next: { scene: "scene-b", segment: "outro" } },
			visitedChain,
			game: {
				user: { setFlag },
				scenes: new Map([["scene-b", scene]])
			},
			clearProgress,
			stopSounds,
			logger
		})).resolves.toEqual({
			handled: true,
			pending: { sceneId: "scene-b", cinematicName: "intro", visitedChain }
		});

		expect(clearProgress).toHaveBeenCalledWith("scene-a", "intro");
		expect(stopSounds).toHaveBeenCalled();
		expect(setFlag).toHaveBeenCalledWith(MODULE_ID, seenFlagKey("scene-a", "intro"), true);
		expect(scene.view).toHaveBeenCalled();
		expect(logger.warn).not.toHaveBeenCalled();
	});

	it("does not mark seen when tracking is disabled", async () => {
		const setFlag = vi.fn();

		await handleCrossSceneTransition({
			sceneId: "scene-a",
			cinematicName: "intro",
			data: { entry: "main", tracking: false },
			segment: { next: { scene: "scene-b" } },
			game: {
				user: { setFlag },
				scenes: new Map([["scene-b", { view: vi.fn() }]])
			},
			clearProgress: vi.fn(),
			stopSounds: vi.fn(),
			logger: { log: vi.fn(), warn: vi.fn() }
		});

		expect(setFlag).not.toHaveBeenCalled();
	});

	it("returns handled with no pending transition when the target scene is missing", async () => {
		const logger = { log: vi.fn(), warn: vi.fn() };

		await expect(handleCrossSceneTransition({
			sceneId: "scene-a",
			cinematicName: "intro",
			data: { entry: "main" },
			segment: { next: { scene: "missing-scene" } },
			game: {
				user: { setFlag: vi.fn() },
				scenes: new Map()
			},
			clearProgress: vi.fn(),
			stopSounds: vi.fn(),
			logger
		})).resolves.toEqual({ handled: true, pending: null });

		expect(logger.warn).toHaveBeenCalledWith(`[${MODULE_ID}] Cinematic: cross-scene transition target scene "missing-scene" not found.`);
	});

	it("returns unhandled when no cross-scene transition exists", async () => {
		await expect(handleCrossSceneTransition({
			segment: { next: "outro" }
		})).resolves.toEqual({ handled: false, pending: null });
	});
});
