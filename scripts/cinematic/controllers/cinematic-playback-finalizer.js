import { MODULE_ID } from "../../time-triggers/core/constants.js";
import { seenFlagKey } from "../model/cinematic-progress-store.js";
import { applyAllSegmentLandingStates } from "./cinematic-segment-controller.js";

export async function finalizeCinematicPlayback({
	id,
	cinematicName,
	data,
	targets,
	cancelled,
	errored,
	playbackSession,
	clearSceneProgress,
	stopSounds,
	emitEvent,
	logger,
	setSeenFlag = (key) => game.user.setFlag(MODULE_ID, key, true),
	seenKey = seenFlagKey,
	applyLandingStates = applyAllSegmentLandingStates
}) {
	playbackSession.clearActiveRun();
	clearSceneProgress(id, cinematicName);
	stopSounds();
	playbackSession.clearSnapshot();
	emitEvent({ type: "playback-end", cancelled: !!cancelled });

	if (cancelled) {
		logger.log(`[${MODULE_ID}] Cinematic "${cinematicName}" cancelled on scene ${id}.`);
		applyLandingStates(data, targets);
		return { status: "cancelled" };
	}

	if (errored) {
		applyLandingStates(data, targets);
		return { status: "errored" };
	}

	if (data.tracking !== false) {
		await setSeenFlag(seenKey(id, cinematicName));
	}
	logger.log(`[${MODULE_ID}] Cinematic "${cinematicName}" complete on scene ${id}.`);
	return { status: "complete" };
}
