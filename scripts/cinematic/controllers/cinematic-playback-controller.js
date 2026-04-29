import { MODULE_ID } from "../../time-triggers/core/constants.js";
import {
	resolveAllTargets,
	captureSnapshot,
	gatherAllStateMaps,
	stopAllCinematicSounds
} from "../runtime.js";
import {
	waitForTagger,
	waitForTweenAPI
} from "./cinematic-dependency-waits.js";
import { processGate } from "./cinematic-gate-controller.js";
import {
	applyAllSegmentLandingStates,
	applyCinematicSetup,
	applyCompletedSegmentStates,
	applySegmentLanding,
	applySegmentSetup,
	getSegmentOrder,
	resolveSavedSegmentProgress
} from "./cinematic-segment-controller.js";
import { getNamedCinematic } from "../model/cinematic-data-store.js";
import {
	clearProgress,
	getSavedProgress,
	saveSegmentProgress
} from "../model/cinematic-progress-store.js";
import { emitPlaybackEvent } from "../model/playback-progress-bus.js";
import { handleCrossSceneTransition } from "./cinematic-cross-scene-transition-controller.js";
import { runSegmentTimeline } from "./cinematic-segment-timeline-runner.js";
import { finalizeCinematicPlayback } from "./cinematic-playback-finalizer.js";

export function createCinematicPlaybackController({
	playbackSession,
	setPendingCinematic,
	getSceneId = () => canvas.scene?.id,
	getSceneName = () => canvas.scene?.name,
	getSceneCinematic = getNamedCinematic,
	resolveTargets = resolveAllTargets,
	waitForTimeline = waitForTweenAPI,
	waitForSelectorDependencies = waitForTagger,
	stopSounds = stopAllCinematicSounds,
	emitEvent = emitPlaybackEvent,
	getProgress = getSavedProgress,
	saveProgress = saveSegmentProgress,
	clearSceneProgress = clearProgress,
	handleTransition = handleCrossSceneTransition,
	logger = console,
	notifications = () => ui.notifications,
} = {}) {
	if (!playbackSession) {
		throw new Error("createCinematicPlaybackController requires a playbackSession.");
	}

	async function playCinematic(sceneId, cinematicName = "default", visitedChain = null) {
		const id = sceneId ?? getSceneId();
		if (!id) return;

		const chainKey = `${id}:${cinematicName}`;
		if (!visitedChain) visitedChain = new Set();
		if (visitedChain.has(chainKey)) {
			logger.warn(`[${MODULE_ID}] Cinematic: circular transition detected at "${chainKey}". Stopping chain.`);
			notifications()?.warn?.("Cinematic: circular transition detected, stopping.");
			return;
		}
		visitedChain.add(chainKey);

		playbackSession.cancelRunning("replaced");

		const data = getSceneCinematic(id, cinematicName);
		if (!data) {
			logger.warn(`[${MODULE_ID}] Cinematic: no cinematic "${cinematicName}" on scene ${id}.`);
			return;
		}

		const Timeline = await waitForTimeline();
		if (!Timeline) return;
		if (getSceneId() !== id) return;

		await waitForSelectorDependencies();
		if (getSceneId() !== id) return;

		const { targets, unresolved } = resolveTargets(data);
		logger.log(`[${MODULE_ID}] Cinematic "${cinematicName}": resolved ${targets.size} targets`);
		if (unresolved.length) {
			logger.warn(`[${MODULE_ID}] Cinematic "${cinematicName}": skipping ${unresolved.length} unresolved: ${unresolved.join(", ")}`);
		}
		if (targets.size === 0) {
			logger.warn(`[${MODULE_ID}] Cinematic "${cinematicName}": no targets could be resolved on scene ${id}.`);
			return;
		}

		const allStateMaps = gatherAllStateMaps(data);
		playbackSession.setSnapshot(captureSnapshot(allStateMaps, targets), targets);

		const savedProgress = getProgress(id, cinematicName);
		const abortController = playbackSession.startWalker();
		const isSynchronized = data.synchronized === true && game.user.isGM;

		const segmentOrder = getSegmentOrder(data);
		if (segmentOrder.length === 0) {
			logger.warn(`[${MODULE_ID}] Cinematic "${cinematicName}": no segments to execute.`);
			return;
		}

		const { startIdx, completedSegments } = resolveSavedSegmentProgress(segmentOrder, savedProgress);
		if (savedProgress && startIdx > 0) {
			logger.log(`[${MODULE_ID}] Cinematic "${cinematicName}": resuming from segment "${savedProgress.currentSegment}" (${completedSegments.size} completed)`);
		}

		applyCinematicSetup(data, targets, { cinematicName });
		applyCompletedSegmentStates(data, targets, segmentOrder, startIdx);

		let cancelled = false;
		let errored = false;

		emitEvent({ type: "playback-start", sceneName: getSceneName() ?? id });

		try {
			for (let i = startIdx; i < segmentOrder.length; i++) {
				if (abortController.signal.aborted) { cancelled = true; break; }
				if (getSceneId() !== id) { cancelled = true; break; }

				const segmentName = segmentOrder[i];
				const segment = data.segments[segmentName];
				logger.log(`[${MODULE_ID}] Cinematic "${cinematicName}": entering segment "${segmentName}"`);

				emitEvent({ type: "segment-start", segmentName });
				saveProgress(id, cinematicName, segmentName, [...completedSegments]);

				if (segment.gate) {
					emitEvent({ type: "gate-wait", segmentName, gate: segment.gate });
					try {
						await processGate(segment.gate, targets, abortController);
					} catch (err) {
						if (abortController.signal.aborted) { cancelled = true; break; }
						throw err;
					}
					emitEvent({ type: "gate-resolved", segmentName });
				}

				if (abortController.signal.aborted) { cancelled = true; break; }

				applySegmentSetup(segment, targets, { cinematicName, segmentName });

				if (segment.timeline?.length) {
					const timelineResult = await runSegmentTimeline({
						id,
						cinematicName,
						segmentName,
						segment,
						targets,
						Timeline,
						isSynchronized,
						abortController,
						playbackSession,
						emitEvent,
					});
					if (timelineResult.cancelled) {
						cancelled = true;
						break;
					}
				}

				if (abortController.signal.aborted) { cancelled = true; break; }

				applySegmentLanding(segment, targets, { cinematicName, segmentName });

				emitEvent({ type: "segment-complete", segmentName });
				completedSegments.add(segmentName);

				const transition = await handleTransition({
					sceneId: id,
					cinematicName,
					data,
					segment,
					visitedChain,
					clearProgress: clearSceneProgress,
					stopSounds,
				});
				if (transition.handled) {
					playbackSession.clearActiveRun();
					setPendingCinematic?.(transition.pending);
					return;
				}
			}
		} catch (err) {
			errored = true;
			logger.error(`[${MODULE_ID}] Cinematic "${cinematicName}" error on scene ${id}:`, err);
		}

		await finalizeCinematicPlayback({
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
			logger
		});
	}

	return { playCinematic };
}
