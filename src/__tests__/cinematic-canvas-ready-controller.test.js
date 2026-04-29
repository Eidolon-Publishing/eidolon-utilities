import { describe, expect, it, vi } from "vitest";

import { createCinematicCanvasReadyController } from "../../scripts/cinematic/controllers/cinematic-canvas-ready-controller.js";

function makeLogger() {
	const runLogger = {
		event: vi.fn(),
		debug: vi.fn(),
		info: vi.fn(),
		error: vi.fn()
	};
	return {
		runLogger,
		logger: {
			withOperation: vi.fn(() => runLogger)
		}
	};
}

function makeController(overrides = {}) {
	const { logger, runLogger } = makeLogger();
	const deps = {
		logger,
		playCinematic: vi.fn(),
		playbackSession: { cancelActiveHandle: vi.fn() },
		waitForReady: vi.fn(async () => {}),
		waitForTagger: vi.fn(async () => {}),
		getCinematicData: vi.fn(() => null),
		listCanvasReadyCinematics: vi.fn(() => []),
		findSavedProgressCandidate: vi.fn(() => null),
		findFirstUnseenCinematic: vi.fn(() => null),
		listSeenCinematics: vi.fn(() => []),
		getSavedProgress: vi.fn(),
		hasSeenCinematic: vi.fn(),
		clearProgress: vi.fn(),
		resolveAllTargets: vi.fn(() => ({ targets: new Map() })),
		applyAllSegmentLandingStates: vi.fn(),
		getCanvas: vi.fn(() => ({
			scene: { id: "scene-a" },
			perception: { update: vi.fn() }
		})),
		getGame: vi.fn(() => ({ ready: true })),
		...overrides
	};
	return {
		controller: createCinematicCanvasReadyController(deps),
		deps,
		runLogger
	};
}

describe("cinematic canvas ready controller", () => {
	it("continues a pending cross-scene cinematic for the active scene", async () => {
		const playCinematic = vi.fn(async () => {});
		const { controller, deps } = makeController({ playCinematic });
		const visitedChain = new Set(["scene-a:intro"]);

		controller.setPendingCinematic({ sceneId: "scene-a", cinematicName: "intro", visitedChain });
		await controller.onCanvasReady();

		expect(deps.waitForReady).toHaveBeenCalledOnce();
		expect(playCinematic).toHaveBeenCalledWith("scene-a", "intro", visitedChain);
		expect(deps.getCinematicData).not.toHaveBeenCalled();
	});

	it("clears stale pending transitions before normal canvasReady selection", async () => {
		const wrapper = { cinematics: { intro: {} } };
		const canvasReady = [{ name: "intro", data: { segments: {} } }];
		const { controller, deps } = makeController({
			getCinematicData: vi.fn(() => wrapper),
			listCanvasReadyCinematics: vi.fn(() => canvasReady),
			findFirstUnseenCinematic: vi.fn(() => canvasReady[0])
		});

		controller.setPendingCinematic({ sceneId: "other-scene", cinematicName: "intro" });
		await controller.onCanvasReady();

		expect(deps.getCinematicData).toHaveBeenCalledWith("scene-a");
		expect(deps.playCinematic).toHaveBeenCalledWith("scene-a", "intro");
	});

	it("applies landing states and clears progress when all canvasReady cinematics are already seen", async () => {
		const perception = { update: vi.fn() };
		const cinematicA = { name: "intro", data: { id: "a" } };
		const cinematicB = { name: "outro", data: { id: "b" } };
		const targets = new Map([["tag:door", {}]]);
		const { controller, deps } = makeController({
			getCanvas: vi.fn(() => ({ scene: { id: "scene-a" }, perception })),
			getCinematicData: vi.fn(() => ({ cinematics: { intro: {}, outro: {} } })),
			listCanvasReadyCinematics: vi.fn(() => [cinematicA, cinematicB]),
			findFirstUnseenCinematic: vi.fn(() => null),
			resolveAllTargets: vi.fn(() => ({ targets }))
		});

		await controller.onCanvasReady();

		expect(deps.clearProgress).toHaveBeenCalledWith("scene-a", "intro");
		expect(deps.clearProgress).toHaveBeenCalledWith("scene-a", "outro");
		expect(deps.playbackSession.cancelActiveHandle).toHaveBeenCalledWith("already-seen");
		expect(deps.waitForTagger).toHaveBeenCalledOnce();
		expect(deps.applyAllSegmentLandingStates).toHaveBeenCalledWith(cinematicA.data, targets);
		expect(deps.applyAllSegmentLandingStates).toHaveBeenCalledWith(cinematicB.data, targets);
		expect(perception.update).toHaveBeenCalledWith({ refreshLighting: true, refreshVision: true });
	});

	it("applies landing states for seen cinematics before playing the first unseen one", async () => {
		const seen = { name: "intro", data: { id: "seen" } };
		const unseen = { name: "outro", data: { id: "unseen" } };
		const { controller, deps } = makeController({
			getCinematicData: vi.fn(() => ({ cinematics: { intro: {}, outro: {} } })),
			listCanvasReadyCinematics: vi.fn(() => [seen, unseen]),
			findFirstUnseenCinematic: vi.fn(() => unseen),
			listSeenCinematics: vi.fn(() => [seen])
		});

		await controller.onCanvasReady();

		expect(deps.listSeenCinematics).toHaveBeenCalledWith(
			"scene-a",
			[seen, unseen],
			deps.hasSeenCinematic,
			{ exceptName: "outro" }
		);
		expect(deps.applyAllSegmentLandingStates).toHaveBeenCalledWith(seen.data, expect.any(Map));
		expect(deps.playCinematic).toHaveBeenCalledWith("scene-a", "outro");
	});
});
