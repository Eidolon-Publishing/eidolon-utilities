export class EditorKeyboardShortcutController {
	#target;
	#onUndo;
	#onRedo;
	#handler = null;

	constructor({
		target = globalThis.document,
		onUndo,
		onRedo,
	} = {}) {
		this.#target = target;
		this.#onUndo = onUndo;
		this.#onRedo = onRedo;
	}

	bind() {
		if (this.#handler || !this.#target?.addEventListener) return;
		this.#handler = (event) => this.#handleKeydown(event);
		this.#target.addEventListener("keydown", this.#handler);
	}

	dispose() {
		if (!this.#handler) return;
		this.#target?.removeEventListener?.("keydown", this.#handler);
		this.#handler = null;
	}

	#handleKeydown(event) {
		if (!event.ctrlKey && !event.metaKey) return;
		if (event.key === "z" && !event.shiftKey) {
			event.preventDefault();
			this.#onUndo?.();
		} else if ((event.key === "z" && event.shiftKey) || event.key === "y") {
			event.preventDefault();
			this.#onRedo?.();
		}
	}
}
