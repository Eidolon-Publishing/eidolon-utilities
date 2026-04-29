/**
 * Builder for a single step within a TweenTimeline.
 */
export class StepBuilder {
	#timeline;
	#entries = [];
	#before = null;
	#after = null;

	constructor(timeline) {
		this.#timeline = timeline;
	}

	/**
	 * Add a tween entry to this step.
	 * @param {string} type Registered tween type name.
	 * @param {object} params Type-specific parameters.
	 * @param {object} [opts] Options such as durationMS and easing.
	 * @returns {StepBuilder}
	 */
	add(type, params, opts) {
		this.#entries.push({ type, params, opts: opts ?? {}, detach: false });
		return this;
	}

	/**
	 * Mark the last entry as fire-and-forget.
	 * @returns {StepBuilder}
	 */
	detach() {
		if (this.#entries.length === 0) {
			throw new Error("StepBuilder.detach(): no entry to detach.");
		}
		this.#entries[this.#entries.length - 1].detach = true;
		return this;
	}

	/**
	 * Callback invoked before this step's tweens start.
	 * @param {Function} fn
	 * @returns {StepBuilder}
	 */
	before(fn) {
		this.#before = fn;
		return this;
	}

	/**
	 * Callback invoked after this step's awaited tweens complete.
	 * @param {Function} fn
	 * @returns {StepBuilder}
	 */
	after(fn) {
		this.#after = fn;
		return this;
	}

	step() { return this.#timeline.step(); }
	delay(ms) { return this.#timeline.delay(ms); }
	await(config) { return this.#timeline.await(config); }
	emit(signal) { return this.#timeline.emit(signal); }
	parallel(branchFns, opts) { return this.#timeline.parallel(branchFns, opts); }
	onComplete(fn) { return this.#timeline.onComplete(fn); }
	onCancel(fn) { return this.#timeline.onCancel(fn); }
	onError(fn) { return this.#timeline.onError(fn); }
	run(opts) { return this.#timeline.run(opts); }
	toJSON() { return this.#timeline.toJSON(); }

	/** @returns {{ entries: Array, before: Function|null, after: Function|null }} */
	finalize() {
		return {
			entries: this.#entries,
			before: this.#before,
			after: this.#after,
		};
	}
}
