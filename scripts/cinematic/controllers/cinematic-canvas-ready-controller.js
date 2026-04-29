export function createCinematicCanvasReadyController({
	logger,
	playCinematic,
	playbackSession,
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
	getCanvas = () => globalThis.canvas,
	getGame = () => globalThis.game
}) {
	let generation = 0;
	let pendingCinematic = null;

	function setPendingCinematic(pending) {
		pendingCinematic = pending;
	}

	async function onCanvasReady() {
		const gen = ++generation;
		const runLogger = logger.withOperation(`canvas-ready-${gen}`);
		runLogger.event("canvas-ready", { generation: gen, gameReady: getGame()?.ready });

		await waitForReady();
		if (gen !== generation) return;
		runLogger.debug("Game is ready.");

		const canvas = getCanvas();
		const scene = canvas?.scene;
		if (!scene) {
			runLogger.debug("No canvas scene; exiting.");
			return;
		}

		if (pendingCinematic && pendingCinematic.sceneId === scene.id) {
			const pending = pendingCinematic;
			pendingCinematic = null;
			runLogger.info("Picking up pending cross-scene transition.", {
				sceneId: scene.id,
				cinematicName: pending.cinematicName,
			});
			try {
				await playCinematic(scene.id, pending.cinematicName, pending.visitedChain);
			} catch (err) {
				runLogger.error("Pending transition playback failed.", err, {
					sceneId: scene.id,
					cinematicName: pending.cinematicName,
				});
			}
			return;
		}
		pendingCinematic = null;

		const wrapper = getCinematicData(scene.id);
		if (!wrapper) {
			runLogger.debug("No cinematic flag on scene; exiting.", { sceneId: scene.id });
			return;
		}
		runLogger.debug("Found cinematic flag data.", {
			sceneId: scene.id,
			count: Object.keys(wrapper.cinematics).length,
		});

		const canvasReadyCinematics = listCanvasReadyCinematics(wrapper);

		if (canvasReadyCinematics.length === 0) {
			runLogger.debug("No canvasReady cinematics; exiting.", { sceneId: scene.id });
			return;
		}

		const progressCandidate = findSavedProgressCandidate(scene.id, canvasReadyCinematics, getSavedProgress);
		if (gen !== generation) return;
		if (progressCandidate) {
			runLogger.info("Resuming saved cinematic progress.", {
				sceneId: scene.id,
				cinematicName: progressCandidate.name,
				segmentName: progressCandidate.savedProgress.currentSegment,
			});
			try {
				await playCinematic(scene.id, progressCandidate.name);
			} catch (err) {
				runLogger.error("Resumed cinematic playback failed.", err, {
					sceneId: scene.id,
					cinematicName: progressCandidate.name,
				});
			}
			return;
		}

		const firstUnseen = findFirstUnseenCinematic(scene.id, canvasReadyCinematics, hasSeenCinematic);

		if (!firstUnseen) {
			runLogger.debug("All canvasReady cinematics already seen.", { sceneId: scene.id });
			clearAllCanvasReadyProgress(scene.id, canvasReadyCinematics, clearProgress);

			playbackSession.cancelActiveHandle("already-seen");

			await waitForTagger();
			if (gen !== generation) return;

			applyLandingStatesForCinematics({
				cinematics: canvasReadyCinematics,
				sceneId: scene.id,
				runLogger,
				resolveAllTargets,
				applyAllSegmentLandingStates
			});
			canvas.perception.update({ refreshLighting: true, refreshVision: true });
			return;
		}

		if (gen !== generation) return;

		runLogger.info("Playing first unseen canvasReady cinematic.", {
			sceneId: scene.id,
			cinematicName: firstUnseen.name,
		});

		await waitForTagger();
		if (gen !== generation) return;

		applyLandingStatesForCinematics({
			cinematics: listSeenCinematics(scene.id, canvasReadyCinematics, hasSeenCinematic, { exceptName: firstUnseen.name }),
			sceneId: scene.id,
			runLogger,
			resolveAllTargets,
			applyAllSegmentLandingStates
		});

		try {
			await playCinematic(scene.id, firstUnseen.name);
		} catch (err) {
			runLogger.error("CanvasReady cinematic playback failed.", err, {
				sceneId: scene.id,
				cinematicName: firstUnseen.name,
			});
		}
	}

	return { onCanvasReady, setPendingCinematic };
}

function clearAllCanvasReadyProgress(sceneId, cinematics, clearProgress) {
	for (const { name } of cinematics) {
		clearProgress(sceneId, name);
	}
}

function applyLandingStatesForCinematics({
	cinematics,
	sceneId,
	runLogger,
	resolveAllTargets,
	applyAllSegmentLandingStates
}) {
	for (const { name, data } of cinematics) {
		try {
			const { targets } = resolveAllTargets(data);
			applyAllSegmentLandingStates(data, targets);
		} catch (err) {
			runLogger.error("Failed to apply landing states for seen cinematic.", err, {
				sceneId,
				cinematicName: name,
			});
		}
	}
}
