import { MODULE_ID } from "../time-triggers/core/constants.js";
import { createHookRegistrationGuard } from "../common/foundry/hook-registration.js";
import { createLogger } from "../common/observability/logger.js";
import { resolveAllTargets, applyState } from "./runtime.js";
import CinematicEditorApplication from "./ui/CinematicEditorApplication.js";
import { TileAnimator, registerBehaviour, getBehaviour } from "./tile-animator.js";
import {
	waitForReady,
	waitForTagger
} from "./controllers/cinematic-dependency-waits.js";
import {
	applyAllSegmentLandingStates
} from "./controllers/cinematic-segment-controller.js";
import {
	getCinematicData,
	getNamedCinematic,
	listCinematicNames
} from "./model/cinematic-data-store.js";
import {
	getCinematicSeenStatus,
	hasCinematicData,
	resetCinematicSeen,
	resetCinematicSeenForAll,
	resetCinematicSeenForUser
} from "./controllers/cinematic-api-progress-controller.js";
import { registerCinematicEditorButton } from "./controllers/cinematic-editor-button-controller.js";
import {
	cleanupStaleProgressFlags,
	clearProgress,
	getSavedProgress,
	hasSeenCinematic
} from "./model/cinematic-progress-store.js";
import {
	findFirstUnseenCinematic,
	findSavedProgressCandidate,
	listCanvasReadyCinematics,
	listSeenCinematics
} from "./model/cinematic-canvas-ready-selection.js";
import { CinematicPlaybackSession } from "./model/cinematic-playback-session.js";
import { onPlaybackProgress } from "./model/playback-progress-bus.js";
import { createCinematicPlaybackController } from "./controllers/cinematic-playback-controller.js";
import { createCinematicCanvasReadyController } from "./controllers/cinematic-canvas-ready-controller.js";
export { onPlaybackProgress } from "./model/playback-progress-bus.js";

const playbackSession = new CinematicPlaybackSession();
const logger = createLogger("cinematic");
const hookRegistration = createHookRegistrationGuard("cinematic", { logger });

let playCinematic = null;

const canvasReadyController = createCinematicCanvasReadyController({
	logger,
	playbackSession,
	playCinematic: (...args) => playCinematic(...args),
	waitForReady,
	waitForTagger,
	getCinematicData,
	listCanvasReadyCinematics,
	findSavedProgressCandidate,
	findFirstUnseenCinematic,
	listSeenCinematics,
	getSavedProgress,
	hasSeenCinematic,
	clearProgress,
	resolveAllTargets,
	applyAllSegmentLandingStates,
});

({ playCinematic } = createCinematicPlaybackController({
	playbackSession,
	setPendingCinematic: canvasReadyController.setPendingCinematic,
}));

const resetCinematic = (sceneId, cinematicName = "default") => resetCinematicSeen({ sceneId, cinematicName });
const resetCinematicForUser = (sceneId, userId, cinematicName = "default") => resetCinematicSeenForUser({ sceneId, userId, cinematicName });
const resetCinematicForAll = (sceneId, cinematicName = "default") => resetCinematicSeenForAll({ sceneId, cinematicName });
const getSeenStatus = (sceneId, cinematicName = "default") => getCinematicSeenStatus({ sceneId, cinematicName });
const hasCinematic = (sceneId, cinematicName) => hasCinematicData({ sceneId, cinematicName });

/**
 * Revert the scene to its pre-cinematic state using the captured snapshot.
 */
function revertCinematic() {
	playbackSession.revert({ applyState, canvas });
}

// ── Scene Control Button ─────────────────────────────────────────────────

function registerEditorButton() {
	Hooks.on("getSceneControlButtons", (controls) => {
		registerCinematicEditorButton({
			controls,
			isGM: game.user.isGM,
			openEditor: () => {
				new CinematicEditorApplication({ scene: canvas.scene }).render(true);
			},
		});
	});
}

// ── Hook Registration ────────────────────────────────────────────────────

export function registerCinematicHooks() {
	return hookRegistration.run(() => {
		Hooks.on("canvasReady", canvasReadyController.onCanvasReady);
		registerEditorButton();

		Hooks.once("ready", () => {
			cleanupStaleProgressFlags();

			const mod = game.modules.get(MODULE_ID);
			if (!mod.api) mod.api = {};

			mod.api.cinematic = {
				play: playCinematic,
				reset: resetCinematic,
				resetForUser: resetCinematicForUser,
				resetForAll: resetCinematicForAll,
				getSeenStatus: getSeenStatus,
				has: hasCinematic,
				get: getNamedCinematic,
				list: listCinematicNames,
				revert: revertCinematic,
				onPlaybackProgress,
				TileAnimator,
				registerBehaviour,
				getBehaviour,
				trigger: async (triggerName, sceneId, cinematicName = "default") => {
					const id = sceneId ?? canvas.scene?.id;
					if (!id) return;
					const data = getNamedCinematic(id, cinematicName);
					if (!data) return;
					if (data.trigger && data.trigger !== triggerName) return;
					await playCinematic(id, cinematicName);
				},
			};

			logger.info("Cinematic API registered.", { version: 5 });
		});
	});
}
