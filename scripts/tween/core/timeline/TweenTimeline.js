import { emitSocket } from "../../../common/socket.js";
import {
	ErrorPolicy,
	SOCKET_TYPE_SEQUENCE,
} from "./constants.js";
import { TimelineHandle } from "./TimelineHandle.js";
import { EventBus } from "./EventBus.js";
import { StepBuilder } from "./StepBuilder.js";
import { TimelineExecutionController } from "./timeline-execution-controller.js";
import { registerTimeline } from "./timeline-registry.js";
import { serializeTimelineSegments } from "./timeline-serializer.js";
import { buildParallelSegment } from "./timeline-parallel-builder.js";
import { createTimelineAbortController } from "./timeline-abort-controller.js";
import { notifyTimelineRunOutcome } from "./timeline-run-outcome.js";

export { cancelTimeline, getTimeline, registerTimeline } from "./timeline-registry.js";

export class TweenTimeline {
	#name = null;
	#errorPolicy = ErrorPolicy.ABORT;
	#segments = [];
	#currentStep = null;
	#beforeAll = null;
	#onComplete = null;
	#onCancel = null;
	#onError = null;

	/**
	 * Register this timeline in the named registry. Starting a new timeline with
	 * the same name cancels the previous one.
	 * @param {string} name
	 * @returns {TweenTimeline}
	 */
	name(name) {
		this.#name = name;
		return this;
	}

	/**
	 * Set the error policy for step execution.
	 * @param {"abort"|"continue"} policy
	 * @returns {TweenTimeline}
	 */
	errorPolicy(policy) {
		if (policy !== ErrorPolicy.ABORT && policy !== ErrorPolicy.CONTINUE) {
			throw new Error(`Invalid error policy: "${policy}". Use "abort" or "continue".`);
		}
		this.#errorPolicy = policy;
		return this;
	}

	/**
	 * Start a new step. Finalizes the previous step if one is open.
	 * @returns {StepBuilder}
	 */
	step() {
		this.#finalizeCurrentStep();
		this.#currentStep = new StepBuilder(this);
		return this.#currentStep;
	}

	/**
	 * Insert a delay in milliseconds between the previous step and the next.
	 * @param {number} ms
	 * @returns {TweenTimeline}
	 */
	delay(ms) {
		this.#finalizeCurrentStep();
		this.#segments.push({ kind: "delay", ms });
		return this;
	}

	/**
	 * Pause execution until an event occurs.
	 * @param {object} config
	 * @returns {TweenTimeline}
	 */
	await(config) {
		this.#finalizeCurrentStep();
		this.#segments.push({ kind: "await", config });
		return this;
	}

	/**
	 * Fire a named signal.
	 * @param {string} signal
	 * @returns {TweenTimeline}
	 */
	emit(signal) {
		this.#finalizeCurrentStep();
		this.#segments.push({ kind: "emit", signal });
		return this;
	}

	/**
	 * Fork branches with a join strategy.
	 * @param {Array<(tl: TweenTimeline) => void>} branchFns
	 * @param {object} [opts]
	 * @param {"all"|"any"|number} [opts.join="all"]
	 * @param {"detach"|"cancel"} [opts.overflow="detach"]
	 * @returns {TweenTimeline}
	 */
	parallel(branchFns, opts = {}) {
		this.#finalizeCurrentStep();
		this.#segments.push(buildParallelSegment(branchFns, opts, {
			createTimeline: () => new TweenTimeline()
		}));
		return this;
	}

	/**
	 * Callback invoked before the first step runs.
	 * @param {Function} fn
	 * @returns {TweenTimeline}
	 */
	beforeAll(fn) {
		this.#beforeAll = fn;
		return this;
	}

	/**
	 * Callback invoked on successful completion.
	 * @param {Function} fn
	 * @returns {TweenTimeline}
	 */
	onComplete(fn) {
		this.#onComplete = fn;
		return this;
	}

	/**
	 * Callback invoked on cancellation.
	 * @param {Function} fn
	 * @returns {TweenTimeline}
	 */
	onCancel(fn) {
		this.#onCancel = fn;
		return this;
	}

	/**
	 * Callback invoked on runtime failure.
	 * @param {(outcome: object) => void} fn
	 * @returns {TweenTimeline}
	 */
	onError(fn) {
		this.#onError = fn;
		return this;
	}

	/**
	 * Execute the timeline.
	 * @param {object} [opts]
	 * @param {boolean} [opts.commit]
	 * @param {number} [opts.startEpochMS]
	 * @param {boolean} [opts.broadcast]
	 * @param {AbortSignal} [opts.signal]
	 * @returns {TimelineHandle}
	 */
	run(opts = {}) {
		this.#finalizeCurrentStep();

		const controller = createTimelineAbortController(opts.signal);
		const handle = new TimelineHandle(controller);

		if (this.#name) {
			registerTimeline(this.#name, handle);
		}

		const broadcast = opts.broadcast ?? game.user.isGM;
		const commit = opts.commit ?? game.user.isGM;
		const startEpochMS = opts.startEpochMS ?? Date.now();

		if (broadcast && this.#name) {
			emitSocket(SOCKET_TYPE_SEQUENCE, {
				name: this.#name,
				data: this.toJSON(),
				startEpochMS,
			});
		}

		const eventBus = new EventBus();
		const ctx = {
			signal: handle.signal,
			commit,
			startEpochMS,
			eventBus,
			errors: [],
			detachedPromises: [],
		};
		const executor = new TimelineExecutionController({
			segments: this.#segments,
			errorPolicy: this.#errorPolicy,
			beforeAll: this.#beforeAll,
		});

		executor.execute(handle, ctx).then((outcome) => {
			eventBus.destroy();
			handle._resolve(outcome);
			notifyTimelineRunOutcome(outcome, {
				broadcast,
				name: this.#name,
				onComplete: this.#onComplete,
				onCancel: this.#onCancel,
				onError: this.#onError,
				emitSocket
			});
		});

		return handle;
	}

	/**
	 * Serialize the timeline to a JSON-safe object.
	 * @returns {object}
	 */
	toJSON() {
		this.#finalizeCurrentStep();

		const result = { timeline: serializeTimelineSegments(this.#segments) };
		if (this.#name) result.name = this.#name;
		if (this.#errorPolicy !== ErrorPolicy.ABORT) result.errorPolicy = this.#errorPolicy;
		return result;
	}

	#finalizeCurrentStep() {
		if (!this.#currentStep) return;
		this.#segments.push({ kind: "step", data: this.#currentStep.finalize() });
		this.#currentStep = null;
	}

	get _segmentsForBranch() {
		return this.#segments;
	}

	_finalizeCurrentStepForBranch() {
		this.#finalizeCurrentStep();
	}

}
