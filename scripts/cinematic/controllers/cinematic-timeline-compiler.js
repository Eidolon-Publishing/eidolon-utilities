import {
	applyState,
	refreshPerceptionIfNeeded
} from "./cinematic-state-controller.js";
import {
	playLocalSound,
	stopCinematicSound
} from "./cinematic-sound-controller.js";
import { compileTween } from "../model/cinematic-tween-compiler.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("cinematic.timeline-compiler");

/**
 * Build a TweenTimeline from cinematic flag data.
 *
 * @param {object} cinematicData  The cinematic flag data (setup, landing, timeline)
 * @param {Map<string, object>} targets  Resolved target map
 * @param {typeof import("../../tween/core/timeline/TweenTimeline.js").TweenTimeline} Timeline  The Timeline class
 * @param {object} [opts]
 * @param {number} [opts.skipToStep]  Resume from this step index (apply prior states instantly)
 * @param {(stepIndex: number) => void} [opts.onStepComplete]  Callback after each step completes
 * @param {string} [opts.timelineName]  Custom timeline name (default: cinematic-{sceneId})
 * @returns {{ tl: import("../../tween/core/timeline/TweenTimeline.js").TweenTimeline }}
 */
export function buildTimeline(cinematicData, targets, Timeline, opts = {}) {
	const { skipToStep, onStepComplete, timelineName } = opts;
	const tl = new Timeline().name(timelineName ?? `cinematic-${canvas.scene.id}`);

	tl.beforeAll(() => {
		try {
			applyState(cinematicData.setup, targets);
			canvas.perception.update({ refreshLighting: true, refreshVision: true });
		} catch (err) {
			logger.error("Error in beforeAll setup state.", err, { sceneId: canvas.scene?.id ?? null });
			throw err;
		}
	});

	compileCinematicEntries(cinematicData.timeline, tl, targets, { skipToStep, onStepComplete });

	return { tl };
}

/**
 * Apply all nested before/after states from parallel branches during fast-forward.
 * Recurses into nested parallels.
 */
export function applyParallelStatesForSkip(branches, targets) {
	if (!branches) return;
	for (const branch of branches) {
		for (const entry of branch) {
			if (entry.before) {
				try { applyState(entry.before, targets); refreshPerceptionIfNeeded(entry.before, targets); }
				catch (err) { logger.warn("Error in skipped parallel before state.", { error: err }); }
			}
			if (entry.after) {
				try { applyState(entry.after, targets); refreshPerceptionIfNeeded(entry.after, targets); }
				catch (err) { logger.warn("Error in skipped parallel after state.", { error: err }); }
			}
			if (entry.parallel?.branches) {
				applyParallelStatesForSkip(entry.parallel.branches, targets);
			}
		}
	}
}

/**
 * Compile cinematic timeline entries into a TweenTimeline.
 * Handles steps, delays, awaits, emits, sound, stopSound, and parallel branches recursively.
 */
export function compileCinematicEntries(entries, tl, targets, opts = {}) {
	const { skipToStep, onStepComplete } = opts;
	let stepIndex = -1;

	for (const entry of entries) {
		if (entry.sound != null) {
			if (skipToStep != null && stepIndex < skipToStep) continue;
			compileSoundEntry(entry.sound, tl);
			continue;
		}

		if (entry.stopSound != null) {
			if (skipToStep != null && stepIndex < skipToStep) continue;
			const soundId = entry.stopSound;
			const step = tl.step();
			step.before(() => {
				stopCinematicSound(soundId);
			});
			continue;
		}

		if (entry.delay != null) {
			if (skipToStep != null && stepIndex < skipToStep) continue;
			tl.delay(entry.delay);
			continue;
		}

		if (entry.await != null) {
			if (skipToStep != null && stepIndex < skipToStep) continue;
			tl.await(entry.await);
			continue;
		}

		if (entry.emit != null) {
			if (skipToStep != null && stepIndex < skipToStep) continue;
			tl.emit(entry.emit);
			continue;
		}

		if (entry.parallel) {
			if (skipToStep != null && stepIndex < skipToStep) {
				applyParallelStatesForSkip(entry.parallel.branches, targets);
				continue;
			}
			const parallel = entry.parallel;
			const branchFns = parallel.branches.map((branchEntries) => {
				return (sub) => compileCinematicEntries(branchEntries, sub, targets);
			});
			tl.parallel(branchFns, {
				join: parallel.join ?? "all",
				overflow: parallel.overflow ?? "detach",
			});
			continue;
		}

		if (!entry.tweens || !Array.isArray(entry.tweens)) {
			logger.warn("Timeline entry has no tweens array; skipping.");
			continue;
		}

		stepIndex++;
		if (skipToStep != null && stepIndex < skipToStep) {
			applySkippedStepState(entry, targets);
			continue;
		}

		compileTweenStep(entry, tl, targets, stepIndex, onStepComplete);
	}
}

function compileSoundEntry(soundConfig, tl) {
	const { duration, loop, fireAndForget } = soundConfig;
	const step = tl.step();
	step.before(() => {
		playLocalSound(soundConfig);
	});

	if (!duration || duration <= 0) return;
	if (fireAndForget) {
		if (loop && soundConfig.id) {
			const id = soundConfig.id;
			const dur = duration;
			step.before(() => { setTimeout(() => stopCinematicSound(id), dur); });
		}
		return;
	}

	tl.delay(duration);
	if (loop) {
		const stopStep = tl.step();
		stopStep.before(() => {
			stopCinematicSound(soundConfig.id);
		});
	}
}

function applySkippedStepState(entry, targets) {
	if (entry.before) {
		try {
			applyState(entry.before, targets);
			refreshPerceptionIfNeeded(entry.before, targets);
		} catch (err) {
			logger.warn("Error applying skipped step.before.", { error: err });
		}
	}
	if (entry.after) {
		try {
			applyState(entry.after, targets);
			refreshPerceptionIfNeeded(entry.after, targets);
		} catch (err) {
			logger.warn("Error applying skipped step.after.", { error: err });
		}
	}
}

function compileTweenStep(entry, tl, targets, stepIndex, onStepComplete) {
	const step = tl.step();

	if (entry.before) {
		step.before(() => {
			try {
				applyState(entry.before, targets);
				refreshPerceptionIfNeeded(entry.before, targets);
			} catch (err) {
				logger.error("Error in step.before callback.", err, { sceneId: canvas.scene?.id ?? null, stepIndex });
				throw err;
			}
		});
	}

	const stepDurationMS = entry.duration ?? 500;
	for (const tweenEntry of entry.tweens) {
		const compiled = compileTween(tweenEntry, targets);
		if (!compiled) continue;

		step.add(compiled.type, compiled.params, { ...compiled.opts, durationMS: stepDurationMS });
	}

	step.after(() => {
		try {
			if (entry.after) {
				applyState(entry.after, targets);
				refreshPerceptionIfNeeded(entry.after, targets);
			}
			onStepComplete?.(stepIndex);
		} catch (err) {
			logger.error("Error in step.after callback.", err, { sceneId: canvas.scene?.id ?? null, stepIndex });
			throw err;
		}
	});
}
