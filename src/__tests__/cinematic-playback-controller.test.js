import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
	resolveAllTargets: vi.fn(),
	captureSnapshot: vi.fn(),
	gatherAllStateMaps: vi.fn(),
	stopAllCinematicSounds: vi.fn(),
	buildTimeline: vi.fn(),
	waitForTweenAPI: vi.fn(),
	waitForTagger: vi.fn(),
	applyAllSegmentLandingStates: vi.fn(),
	applyCinematicSetup: vi.fn(),
	applyCompletedSegmentStates: vi.fn(),
	applySegmentLanding: vi.fn(),
	applySegmentSetup: vi.fn(),
	getSegmentOrder: vi.fn(),
	resolveSavedSegmentProgress: vi.fn(),
	getSavedProgress: vi.fn(),
	saveSegmentProgress: vi.fn(),
	clearProgress: vi.fn(),
	seenFlagKey: vi.fn(),
	emitPlaybackEvent: vi.fn(),
	handleCrossSceneTransition: vi.fn(),
	processGate: vi.fn(),
}));

vi.mock("../../scripts/cinematic/runtime.js", () => ({
	resolveAllTargets: mocks.resolveAllTargets,
	buildTimeline: mocks.buildTimeline,
	captureSnapshot: mocks.captureSnapshot,
	gatherAllStateMaps: mocks.gatherAllStateMaps,
	stopAllCinematicSounds: mocks.stopAllCinematicSounds,
}));

vi.mock("../../scripts/cinematic/controllers/cinematic-dependency-waits.js", () => ({
	waitForTweenAPI: mocks.waitForTweenAPI,
	waitForTagger: mocks.waitForTagger,
}));

vi.mock("../../scripts/cinematic/controllers/cinematic-gate-controller.js", () => ({
	processGate: mocks.processGate,
}));

vi.mock("../../scripts/cinematic/controllers/cinematic-segment-controller.js", () => ({
	applyAllSegmentLandingStates: mocks.applyAllSegmentLandingStates,
	applyCinematicSetup: mocks.applyCinematicSetup,
	applyCompletedSegmentStates: mocks.applyCompletedSegmentStates,
	applySegmentLanding: mocks.applySegmentLanding,
	applySegmentSetup: mocks.applySegmentSetup,
	getSegmentOrder: mocks.getSegmentOrder,
	resolveSavedSegmentProgress: mocks.resolveSavedSegmentProgress,
}));

vi.mock("../../scripts/cinematic/model/cinematic-data-store.js", () => ({
	getNamedCinematic: vi.fn(),
}));

vi.mock("../../scripts/cinematic/model/cinematic-progress-store.js", () => ({
	clearProgress: mocks.clearProgress,
	getSavedProgress: mocks.getSavedProgress,
	saveSegmentProgress: mocks.saveSegmentProgress,
	seenFlagKey: mocks.seenFlagKey,
}));

vi.mock("../../scripts/cinematic/model/playback-progress-bus.js", () => ({
	emitPlaybackEvent: mocks.emitPlaybackEvent,
}));

vi.mock("../../scripts/cinematic/controllers/cinematic-cross-scene-transition-controller.js", () => ({
	handleCrossSceneTransition: mocks.handleCrossSceneTransition,
}));

const { createCinematicPlaybackController } = await import("../../scripts/cinematic/controllers/cinematic-playback-controller.js");

function makePlaybackSession() {
	const abort = new AbortController();
	return {
		cancelRunning: vi.fn(),
		setSnapshot: vi.fn(),
		startWalker: vi.fn(() => abort),
		setActiveHandle: vi.fn(),
		clearActiveRun: vi.fn(),
		clearSnapshot: vi.fn(),
	};
}

function makeData(overrides = {}) {
	return {
		tracking: true,
		entry: "main",
		segments: {
			main: { timeline: [] },
		},
		...overrides,
	};
}

describe("cinematic playback controller", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		globalThis.canvas = { scene: { id: "scene-a", name: "Scene A" } };
		globalThis.game = { user: { isGM: true, setFlag: vi.fn() } };
		globalThis.ui = { notifications: { warn: vi.fn() } };

		mocks.resolveAllTargets.mockReturnValue({
			targets: new Map([["tag:door", { kind: "placeable" }]]),
			unresolved: [],
		});
		mocks.captureSnapshot.mockReturnValue({ snapshot: true });
		mocks.gatherAllStateMaps.mockReturnValue({ "tag:door": { alpha: 1 } });
		mocks.waitForTweenAPI.mockResolvedValue(class FakeTimeline {});
		mocks.waitForTagger.mockResolvedValue();
		mocks.getSavedProgress.mockReturnValue(null);
		mocks.getSegmentOrder.mockReturnValue(["main"]);
		mocks.resolveSavedSegmentProgress.mockReturnValue({ startIdx: 0, completedSegments: new Set() });
		mocks.handleCrossSceneTransition.mockResolvedValue({ handled: false });
		mocks.seenFlagKey.mockReturnValue("cinematic-seen-scene-a-intro");
	});

	it("refuses circular transition chains before starting playback", async () => {
		const playbackSession = makePlaybackSession();
		const logger = { warn: vi.fn(), log: vi.fn(), error: vi.fn() };
		const { playCinematic } = createCinematicPlaybackController({
			playbackSession,
			logger,
			getSceneCinematic: vi.fn(() => makeData()),
		});

		await playCinematic("scene-a", "intro", new Set(["scene-a:intro"]));

		expect(logger.warn).toHaveBeenCalledWith("[eidolon-utilities] Cinematic: circular transition detected at \"scene-a:intro\". Stopping chain.");
		expect(ui.notifications.warn).toHaveBeenCalledWith("Cinematic: circular transition detected, stopping.");
		expect(playbackSession.cancelRunning).not.toHaveBeenCalled();
	});

	it("walks a simple no-timeline cinematic and marks it seen", async () => {
		const playbackSession = makePlaybackSession();
		const data = makeData();
		const { playCinematic } = createCinematicPlaybackController({
			playbackSession,
			getSceneCinematic: vi.fn(() => data),
		});

		await playCinematic("scene-a", "intro");

		expect(playbackSession.cancelRunning).toHaveBeenCalledWith("replaced");
		expect(playbackSession.setSnapshot).toHaveBeenCalledWith({ snapshot: true }, expect.any(Map));
		expect(mocks.applyCinematicSetup).toHaveBeenCalledWith(data, expect.any(Map), { cinematicName: "intro" });
		expect(mocks.applySegmentSetup).toHaveBeenCalledWith(data.segments.main, expect.any(Map), { cinematicName: "intro", segmentName: "main" });
		expect(mocks.applySegmentLanding).toHaveBeenCalledWith(data.segments.main, expect.any(Map), { cinematicName: "intro", segmentName: "main" });
		expect(mocks.clearProgress).toHaveBeenCalledWith("scene-a", "intro");
		expect(mocks.stopAllCinematicSounds).toHaveBeenCalled();
		expect(playbackSession.clearSnapshot).toHaveBeenCalled();
		expect(game.user.setFlag).toHaveBeenCalledWith("eidolon-utilities", "cinematic-seen-scene-a-intro", true);
		expect(mocks.emitPlaybackEvent).toHaveBeenCalledWith({ type: "playback-end", cancelled: false });
	});

	it("hands cross-scene transitions back to the hook layer without final cleanup", async () => {
		const playbackSession = makePlaybackSession();
		const setPendingCinematic = vi.fn();
		const pending = { sceneId: "scene-b", cinematicName: "intro", visitedChain: new Set() };
		mocks.handleCrossSceneTransition.mockResolvedValue({ handled: true, pending });

		const { playCinematic } = createCinematicPlaybackController({
			playbackSession,
			setPendingCinematic,
			getSceneCinematic: vi.fn(() => makeData()),
		});

		await playCinematic("scene-a", "intro");

		expect(playbackSession.clearActiveRun).toHaveBeenCalled();
		expect(setPendingCinematic).toHaveBeenCalledWith(pending);
		expect(mocks.clearProgress).not.toHaveBeenCalled();
		expect(mocks.stopAllCinematicSounds).not.toHaveBeenCalled();
	});
});
