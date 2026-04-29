export class CanvasPopupTrackingController {
	#hookId = null;
	#tickerFn = null;
	#onReposition = null;

	bind(anchor, onReposition) {
		this.#onReposition = onReposition;
		if (this.#hookId == null) {
			this.#hookId = Hooks.on("canvasPan", () => this.#onReposition?.());
		}
		this.syncAnchor(anchor);
	}

	syncAnchor(anchor) {
		const wantsTicker = !!anchor?.placeable && !!canvas.app?.ticker;
		if (wantsTicker && !this.#tickerFn) {
			this.#tickerFn = () => this.#onReposition?.();
			canvas.app.ticker.add(this.#tickerFn);
			return;
		}
		if (!wantsTicker && this.#tickerFn && canvas.app?.ticker) {
			canvas.app.ticker.remove(this.#tickerFn);
			this.#tickerFn = null;
		}
	}

	dispose() {
		if (this.#hookId != null) {
			Hooks.off("canvasPan", this.#hookId);
			this.#hookId = null;
		}
		if (this.#tickerFn && canvas.app?.ticker) {
			canvas.app.ticker.remove(this.#tickerFn);
			this.#tickerFn = null;
		}
		this.#onReposition = null;
	}
}
