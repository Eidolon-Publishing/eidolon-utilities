import { MODULE_ID } from "../../time-triggers/core/constants.js";

export class CinematicPlaybackSubscriptionController {
	#unsubscribe = null;
	#getApi;
	#onEvent;
	#logger;

	constructor({
		getApi = () => globalThis.game?.modules?.get?.(MODULE_ID)?.api?.cinematic,
		onEvent,
		logger = globalThis.console,
	} = {}) {
		this.#getApi = getApi;
		this.#onEvent = onEvent;
		this.#logger = logger;
	}

	bind() {
		if (this.#unsubscribe) return;
		const api = this.#getApi();
		if (api?.onPlaybackProgress) {
			this.#unsubscribe = api.onPlaybackProgress((event) => this.#onEvent?.(event));
			this.#logger?.log?.("[cinematic-editor] Subscribed to playback progress events");
		} else {
			this.#logger?.warn?.("[cinematic-editor] onPlaybackProgress not available on API", api);
		}
	}

	dispose() {
		this.#unsubscribe?.();
		this.#unsubscribe = null;
	}
}
