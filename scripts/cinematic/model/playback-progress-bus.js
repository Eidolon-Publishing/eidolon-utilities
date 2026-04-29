import { createLogger } from "../../common/observability/logger.js";

const playbackListeners = new Set();
const logger = createLogger("cinematic.playback-progress");

export function emitPlaybackEvent(event) {
	for (const listener of playbackListeners) {
		try {
			listener(event);
		} catch (err) {
			logger.error("Playback progress listener failed.", err, {
				eventType: event?.type ?? null
			});
		}
	}
}

/**
 * Subscribe to playback progress events emitted during cinematic playback.
 * @param {(event: object) => void} listener
 * @returns {() => void}
 */
export function onPlaybackProgress(listener) {
	playbackListeners.add(listener);
	return () => playbackListeners.delete(listener);
}

export function clearPlaybackProgressListeners() {
	playbackListeners.clear();
}
