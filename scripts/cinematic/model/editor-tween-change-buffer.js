export class EditorTweenChangeBuffer {
	#pending = null;
	#timer = null;
	#debounceMs;
	#setTimeout;
	#clearTimeout;
	#onFlush;

	constructor({
		debounceMs = 120,
		setTimeoutFn = globalThis.setTimeout,
		clearTimeoutFn = globalThis.clearTimeout,
		onFlush = null
	} = {}) {
		this.#debounceMs = debounceMs;
		this.#setTimeout = setTimeoutFn;
		this.#clearTimeout = clearTimeoutFn;
		this.#onFlush = onFlush;
	}

	get hasPending() {
		return this.#pending != null;
	}

	queue({ entryPath, tweenIndex, patch }) {
		if (entryPath == null) return;

		this.#pending = {
			...(this.#pending ?? {}),
			entryPath,
			tweenIndex,
			patch: { ...(this.#pending?.patch ?? {}), ...patch },
		};

		this.cancelTimer();
		this.#timer = this.#setTimeout(() => {
			this.#timer = null;
			this.flush();
		}, this.#debounceMs);
	}

	flush() {
		if (!this.#pending) return null;
		const change = this.#pending;
		this.#pending = null;
		this.#onFlush?.(change);
		return change;
	}

	cancelTimer() {
		if (this.#timer === null) return;
		this.#clearTimeout(this.#timer);
		this.#timer = null;
	}

	dispose() {
		this.cancelTimer();
		this.#pending = null;
	}
}
