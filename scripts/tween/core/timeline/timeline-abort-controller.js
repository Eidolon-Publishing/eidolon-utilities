export function createTimelineAbortController(parentSignal) {
	const controller = new AbortController();
	if (!parentSignal) return controller;

	if (parentSignal.aborted) {
		controller.abort(parentSignal.reason ?? "parent-aborted");
	} else {
		parentSignal.addEventListener("abort", () => {
			if (!controller.signal.aborted) {
				controller.abort(parentSignal.reason ?? "parent-aborted");
			}
		}, { once: true });
	}
	return controller;
}
