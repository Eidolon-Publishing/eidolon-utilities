export class EditorHistoryStack {
	#entries = [];
	#index = -1;
	#maxEntries;

	constructor(maxEntries = 50) {
		this.#maxEntries = maxEntries;
	}

	get canUndo() {
		return this.#index >= 0;
	}

	get canRedo() {
		return this.#index < this.#entries.length - 2;
	}

	reset() {
		this.#entries = [];
		this.#index = -1;
	}

	record(currentState) {
		this.#entries = this.#entries.slice(0, this.#index + 1);
		this.#entries.push(currentState);
		if (this.#entries.length > this.#maxEntries) this.#entries.shift();
		this.#index = this.#entries.length - 1;
	}

	undo(currentState) {
		if (!this.canUndo) return null;
		if (this.#index === this.#entries.length - 1) {
			this.#entries.push(currentState);
		}
		const previousState = this.#entries[this.#index];
		this.#index--;
		return previousState;
	}

	redo() {
		if (!this.canRedo) return null;
		this.#index++;
		return this.#entries[this.#index + 1];
	}
}
