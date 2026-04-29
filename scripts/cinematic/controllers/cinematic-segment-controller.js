import { applyState } from "./cinematic-state-controller.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("cinematic.segments");

/**
 * Walk the segment graph in order from the entry, following string next edges.
 */
export function getSegmentOrder(data) {
	if (!data.segments) return [];
	const order = [];
	const visited = new Set();
	let current = data.entry;
	while (current && typeof current === "string" && data.segments[current]) {
		if (visited.has(current)) break;
		visited.add(current);
		order.push(current);
		current = data.segments[current].next;
	}
	return order;
}

export function resolveSavedSegmentProgress(segmentOrder, savedProgress) {
	let startIdx = 0;
	const completedSegments = new Set();
	if (!savedProgress) return { startIdx, completedSegments };

	const savedCompleted = savedProgress.completedSegments ?? [];
	for (const segmentName of savedCompleted) completedSegments.add(segmentName);
	const savedCurrentIdx = segmentOrder.indexOf(savedProgress.currentSegment);
	if (savedCurrentIdx >= 0) {
		startIdx = savedCurrentIdx;
	}
	return { startIdx, completedSegments };
}

export function applyCinematicSetup(data, targets, { cinematicName = "unknown" } = {}) {
	if (!data.setup) return;
	try {
		applyState(data.setup, targets);
		canvas.perception.update({ refreshLighting: true, refreshVision: true });
	} catch (err) {
		logger.error("Error applying cinematic-level setup.", err, { cinematicName });
	}
}

export function applyCompletedSegmentStates(data, targets, segmentOrder, startIdx) {
	for (let i = 0; i < startIdx; i++) {
		const segmentName = segmentOrder[i];
		const segment = data.segments[segmentName];
		if (segment.setup) {
			try { applyState(segment.setup, targets); } catch (err) {
				logger.warn("Error applying setup for completed segment.", { segmentName, error: err });
			}
		}
		if (segment.landing) {
			try { applyState(segment.landing, targets); } catch (err) {
				logger.warn("Error applying landing for completed segment.", { segmentName, error: err });
			}
		}
	}
}

export function applySegmentSetup(segment, targets, { cinematicName = "unknown", segmentName = "unknown" } = {}) {
	if (!segment.setup) return;
	try {
		applyState(segment.setup, targets);
		canvas.perception.update({ refreshLighting: true, refreshVision: true });
	} catch (err) {
		logger.error("Error applying setup for segment.", err, { cinematicName, segmentName });
	}
}

export function applySegmentLanding(segment, targets, { cinematicName = "unknown", segmentName = "unknown" } = {}) {
	if (!segment.landing) return;
	try {
		applyState(segment.landing, targets);
		canvas.perception.update({ refreshLighting: true, refreshVision: true });
	} catch (err) {
		logger.error("Error applying landing for segment.", err, { cinematicName, segmentName });
	}
}

/**
 * Apply landing states for all segments in order.
 */
export function applyAllSegmentLandingStates(data, targets) {
	if (data.setup) {
		try { applyState(data.setup, targets); } catch (err) {
			logger.warn("Error applying cinematic-level setup.", { error: err });
		}
	}
	const order = getSegmentOrder(data);
	for (const name of order) {
		const segment = data.segments[name];
		if (segment.setup) {
			try { applyState(segment.setup, targets); } catch (err) {
				logger.warn("Error applying setup for segment.", { segmentName: name, error: err });
			}
		}
		if (segment.landing) {
			try { applyState(segment.landing, targets); } catch (err) {
				logger.warn("Error applying landing for segment.", { segmentName: name, error: err });
			}
		}
	}
	if (data.landing) {
		try { applyState(data.landing, targets); } catch (err) {
			logger.warn("Error applying cinematic-level landing.", { error: err });
		}
	}
	canvas.perception.update({ refreshLighting: true, refreshVision: true });
}
