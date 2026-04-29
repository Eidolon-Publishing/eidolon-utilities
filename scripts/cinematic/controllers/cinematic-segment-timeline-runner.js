import { buildTimeline } from "../runtime.js";
import { computeTotalDuration } from "../model/cinematic-duration.js";

export async function runSegmentTimeline({
	id,
	cinematicName,
	segmentName,
	segment,
	targets,
	Timeline,
	isSynchronized,
	abortController,
	playbackSession,
	emitEvent,
	buildSegmentTimeline = buildTimeline,
	computeDuration = computeTotalDuration,
}) {
	const durationMs = computeDuration(segment.timeline);
	emitEvent({ type: "timeline-start", segmentName, durationMs });

	const { tl } = buildSegmentTimeline(
		{ setup: {}, timeline: segment.timeline },
		targets,
		Timeline,
		{
			timelineName: `cinematic-${id}-${cinematicName}-${segmentName}`,
			onStepComplete: (stepIndex) => {
				emitEvent({ type: "step-complete", segmentName, stepIndex });
			},
		},
	);

	const handle = tl.run({
		broadcast: isSynchronized,
		commit: isSynchronized,
	});
	playbackSession.setActiveHandle(handle);

	try {
		await waitForTimelineOutcome({ tl, abortController });
	} catch (err) {
		if (err.message === "cancelled" || abortController.signal.aborted) {
			return { cancelled: true };
		}
		throw err;
	}
	emitEvent({ type: "timeline-end", segmentName });
	return { cancelled: false };
}

function waitForTimelineOutcome({ tl, abortController }) {
	return new Promise((resolve, reject) => {
		tl.onComplete(() => resolve());
		tl.onCancel(() => reject(new Error("cancelled")));
		tl.onError((outcome) => reject(new Error(`timeline error: ${outcome}`)));
		abortController.signal.addEventListener("abort", () => reject(new Error("cancelled")), { once: true });
	});
}
