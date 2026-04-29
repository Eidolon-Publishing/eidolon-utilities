import { TimelineStatus } from "./constants.js";

/** @param {unknown} reason */
export function cancelledTimelineOutcome(reason) {
	let normalized;
	if (typeof reason === "string") normalized = reason;
	else if (reason instanceof Error) normalized = reason.message;
	return {
		status: TimelineStatus.CANCELLED,
		...(normalized ? { reason: normalized } : {}),
	};
}

/**
 * @param {unknown} err
 * @param {string} phase
 * @param {number} [stepIndex]
 * @param {string} [entryType]
 */
export function failedTimelineOutcome(err, phase, stepIndex, entryType) {
	const error = err instanceof Error ? err : new Error(String(err));
	return {
		status: TimelineStatus.FAILED,
		error,
		phase,
		...(typeof stepIndex === "number" ? { stepIndex } : {}),
		...(entryType ? { entryType } : {}),
	};
}

/**
 * Drain detached promises fire-and-forget so early exits do not create
 * unhandled rejections.
 * @param {Promise[]} promises
 */
export function drainDetachedTimelinePromises(promises) {
	if (promises.length === 0) return;
	Promise.allSettled(promises).catch(() => {});
}
