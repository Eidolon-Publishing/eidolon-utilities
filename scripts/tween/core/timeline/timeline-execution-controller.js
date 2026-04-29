import { createAwaitPromise } from "./await-providers.js";
import { ErrorPolicy, TimelineErrorPhase, TimelineStatus } from "./constants.js";
import { createTimelineEntryPromise } from "./timeline-entry-controller.js";
import { runTimelineHook } from "./timeline-hook-runner.js";
import { executeParallelTimelineSegment } from "./timeline-parallel-executor.js";
import {
	cancelledTimelineOutcome,
	drainDetachedTimelinePromises,
	failedTimelineOutcome,
} from "./timeline-outcomes.js";
import { cancellableDelay, waitForStepPromises } from "./timeline-waits.js";
import { createLogger } from "../../../common/observability/logger.js";

const logger = createLogger("tween.timeline");

/**
 * Runs compiled timeline segments against a shared execution context.
 */
export class TimelineExecutionController {
	#segments;
	#errorPolicy;
	#beforeAll;

	constructor({ segments, errorPolicy = ErrorPolicy.ABORT, beforeAll = null } = {}) {
		this.#segments = Array.isArray(segments) ? segments : [];
		this.#errorPolicy = errorPolicy;
		this.#beforeAll = beforeAll;
	}

	/**
	 * @param {import("./TimelineHandle.js").TimelineHandle} handle
	 * @param {object} ctx Shared execution context.
	 * @returns {Promise<object>}
	 */
	async execute(handle, ctx) {
		try {
			if (ctx.signal.aborted) return cancelledTimelineOutcome(ctx.signal.reason);

			const beforeAllFailure = await this.#runHook(
				this.#beforeAll,
				TimelineErrorPhase.BEFORE_ALL,
				null
			);
			if (beforeAllFailure) {
				if (this.#errorPolicy === ErrorPolicy.ABORT) return beforeAllFailure;
				ctx.errors.push(beforeAllFailure);
			}

			const result = await this.#executeSegments(this.#segments, ctx);
			if (result) {
				drainDetachedTimelinePromises(ctx.detachedPromises);
				return result;
			}

			if (!ctx.signal.aborted) {
				const detachedResults = await Promise.allSettled(ctx.detachedPromises);
				for (const detachedResult of detachedResults) {
					if (detachedResult.status === "rejected") {
						const failure = failedTimelineOutcome(detachedResult.reason, TimelineErrorPhase.ENTRY);
						if (this.#errorPolicy === ErrorPolicy.ABORT) return failure;
						ctx.errors.push(failure);
					}
				}
			}

			if (ctx.signal.aborted) return cancelledTimelineOutcome(ctx.signal.reason);
			return {
				status: TimelineStatus.COMPLETED,
				...(ctx.errors.length > 0 ? { errors: ctx.errors } : {}),
			};
		} catch (err) {
			drainDetachedTimelinePromises(ctx.detachedPromises);
			if (ctx.signal.aborted) return cancelledTimelineOutcome(ctx.signal.reason);
			logger.error("Timeline execution failed.", err);
			return failedTimelineOutcome(err, TimelineErrorPhase.RUNTIME);
		}
	}

	/**
	 * @param {Array<object>} segments
	 * @param {object} ctx
	 * @returns {Promise<object|null>}
	 */
	async #executeSegments(segments, ctx) {
		let stepIndex = -1;
		let cumulativeOffsetMS = 0;

		for (const segment of segments) {
			if (ctx.signal.aborted) return cancelledTimelineOutcome(ctx.signal.reason);

			if (segment.kind === "delay") {
				const result = await this.#executeDelaySegment(segment, ctx);
				if (result) return result;
				cumulativeOffsetMS += segment.ms;
				continue;
			}

			if (segment.kind === "await") {
				const result = await this.#executeAwaitSegment(segment, ctx);
				if (result) return result;
				continue;
			}

			if (segment.kind === "emit") {
				const result = this.#executeEmitSegment(segment, ctx);
				if (result) return result;
				continue;
			}

			if (segment.kind === "parallel") {
				const result = await this.#executeParallel(segment, ctx, cumulativeOffsetMS);
				if (result) return result;
				continue;
			}

			stepIndex += 1;
			const result = await this.#executeStepSegment(segment, ctx, stepIndex, cumulativeOffsetMS);
			if (result?.status) return result;
			cumulativeOffsetMS += result?.durationMS ?? 0;
		}

		return null;
	}

	async #executeDelaySegment(segment, ctx) {
		try {
			await cancellableDelay(segment.ms, ctx.signal);
			return null;
		} catch {
			return cancelledTimelineOutcome(ctx.signal.reason);
		}
	}

	async #executeAwaitSegment(segment, ctx) {
		try {
			let awaitPromise = createAwaitPromise(segment.config, {
				signal: ctx.signal,
				eventBus: ctx.eventBus,
			});
			const timeout = segment.config.timeout;
			if (typeof timeout === "number" && timeout > 0) {
				awaitPromise = Promise.race([
					awaitPromise,
					cancellableDelay(timeout, ctx.signal),
				]);
			}
			await awaitPromise;
		} catch (err) {
			if (ctx.signal.aborted) return cancelledTimelineOutcome(ctx.signal.reason);
			const failure = failedTimelineOutcome(err, TimelineErrorPhase.AWAIT);
			if (this.#errorPolicy === ErrorPolicy.ABORT) return failure;
			ctx.errors.push(failure);
		}
		return null;
	}

	#executeEmitSegment(segment, ctx) {
		try {
			ctx.eventBus.emit(segment.signal);
		} catch (err) {
			const failure = failedTimelineOutcome(err, TimelineErrorPhase.EMIT);
			if (this.#errorPolicy === ErrorPolicy.ABORT) return failure;
			ctx.errors.push(failure);
		}
		return null;
	}

	async #executeStepSegment(segment, ctx, stepIndex, cumulativeOffsetMS) {
		const { entries, before, after } = segment.data;

		const beforeFailure = await this.#runHook(before, TimelineErrorPhase.BEFORE_STEP, stepIndex);
		if (beforeFailure) {
			if (this.#errorPolicy === ErrorPolicy.ABORT) return beforeFailure;
			ctx.errors.push(beforeFailure);
			return { durationMS: 0 };
		}

		if (ctx.signal.aborted) return cancelledTimelineOutcome(ctx.signal.reason);

		const stepPromises = [];
		let maxAwaitedDurationMS = 0;

		for (const entry of entries) {
			const result = createTimelineEntryPromise({
				entry,
				ctx,
				stepIndex,
				cumulativeOffsetMS,
				failedOutcome: failedTimelineOutcome,
			});
			if (!result.promise) {
				if (this.#errorPolicy === ErrorPolicy.ABORT) return result.failure;
				ctx.errors.push(result.failure);
				logger.warn("Timeline entry could not be scheduled.", {
					stepIndex,
					error: result.failure.error
				});
				continue;
			}

			if (entry.detach) {
				ctx.detachedPromises.push(result.promise);
			} else {
				stepPromises.push(result.promise);
				maxAwaitedDurationMS = Math.max(maxAwaitedDurationMS, result.durationMS);
			}
		}

		const results = await waitForStepPromises(stepPromises, ctx.signal);
		if (results === null) return cancelledTimelineOutcome(ctx.signal.reason);

		for (const result of results) {
			if (result.ok) continue;
			if (this.#errorPolicy === ErrorPolicy.ABORT) return result.failure;
			ctx.errors.push(result.failure);
			logger.warn("Timeline entry failed.", { stepIndex, error: result.failure.error });
		}

		const afterFailure = await this.#runHook(after, TimelineErrorPhase.AFTER_STEP, stepIndex);
		if (afterFailure) {
			if (this.#errorPolicy === ErrorPolicy.ABORT) return afterFailure;
			ctx.errors.push(afterFailure);
		}

		if (ctx.signal.aborted) return cancelledTimelineOutcome(ctx.signal.reason);
		return { durationMS: maxAwaitedDurationMS };
	}

	/**
	 * Execute a parallel segment: spawn branches, join per strategy, and handle overflow.
	 *
	 * @param {object} segment
	 * @param {object} ctx
	 * @param {number} parentOffsetMS
	 * @returns {Promise<object|null>}
	 */
	async #executeParallel(segment, ctx, parentOffsetMS = 0) {
		return executeParallelTimelineSegment({
			segment,
			ctx,
			parentOffsetMS,
			errorPolicy: this.#errorPolicy,
			executeSegments: (segments, branchCtx) => this.#executeSegments(segments, branchCtx),
		});
	}

	/**
	 * @param {Function|null} hook
	 * @param {string} phase
	 * @param {number|null} stepIndex
	 * @returns {Promise<object|null>}
	 */
	#runHook(hook, phase, stepIndex) {
		return runTimelineHook(hook, phase, stepIndex, { errorPolicy: this.#errorPolicy });
	}
}
