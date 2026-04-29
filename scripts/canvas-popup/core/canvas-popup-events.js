export function createCanvasPopupEventBus({ logger }) {
	const listeners = new Map();

	return {
		on(event, fn) {
			if (!listeners.has(event)) listeners.set(event, new Set());
			listeners.get(event).add(fn);
		},

		off(event, fn) {
			listeners.get(event)?.delete(fn);
		},

		emit(popup, event, ...args) {
			const fns = listeners.get(event);
			if (!fns) return;
			for (const fn of fns) {
				try {
					fn(popup, ...args);
				} catch (err) {
					logger.error("Canvas popup listener failed.", err, { event });
				}
			}
		}
	};
}
