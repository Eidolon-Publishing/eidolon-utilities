/** @type {Map<string, import("./TimelineHandle.js").TimelineHandle>} */
const namedTimelines = new Map();

/**
 * Register a named timeline handle. If one already exists with the same name,
 * it is cancelled first to match the CanvasAnimation.terminateAnimation pattern.
 * The registry entry is removed when the registered handle finishes.
 *
 * @param {string} name
 * @param {import("./TimelineHandle.js").TimelineHandle} handle
 */
export function registerTimeline(name, handle) {
	const existing = namedTimelines.get(name);
	if (existing && !existing.cancelled) {
		existing.cancel("replaced-by-name");
	}
	namedTimelines.set(name, handle);
	handle.finished.then(() => {
		if (namedTimelines.get(name) === handle) {
			namedTimelines.delete(name);
		}
	});
}

/**
 * Cancel a named timeline.
 * @param {string} name
 * @returns {boolean} Whether a timeline was found and cancelled.
 */
export function cancelTimeline(name) {
	const handle = namedTimelines.get(name);
	if (handle && !handle.cancelled) {
		handle.cancel("cancelled-by-name");
		return true;
	}
	return false;
}

/**
 * Look up a named timeline handle for status checking.
 * @param {string} name
 * @returns {import("./TimelineHandle.js").TimelineHandle | undefined}
 */
export function getTimeline(name) {
	return namedTimelines.get(name);
}
