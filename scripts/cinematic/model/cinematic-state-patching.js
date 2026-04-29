import { mutateTimelineEntry } from "./cinematic-timeline-mutations.js";

function removeUndefinedProperties(target) {
	for (const [key, value] of Object.entries(target)) {
		if (value === undefined) delete target[key];
	}
}

export function patchActiveCinematic(data, cinematicName, patch, { clone }) {
	if (!data?.cinematics?.[cinematicName]) return null;

	const nextData = clone(data);
	Object.assign(nextData.cinematics[cinematicName], patch);
	return { data: nextData };
}

export function patchActiveSegment(data, cinematicName, segmentName, patch, { clone }) {
	const segment = data?.cinematics?.[cinematicName]?.segments?.[segmentName];
	if (!segment) return null;

	const nextData = clone(data);
	const nextSegment = nextData.cinematics[cinematicName].segments[segmentName];
	Object.assign(nextSegment, patch);
	removeUndefinedProperties(nextSegment);
	return { data: nextData };
}

export function mutateActiveSegmentTimelineEntry(data, cinematicName, segmentName, entryIndex, mutate, { clone }) {
	const segment = data?.cinematics?.[cinematicName]?.segments?.[segmentName];
	if (!segment || entryIndex < 0 || entryIndex >= segment.timeline.length) return null;

	const timeline = mutateTimelineEntry(segment.timeline, entryIndex, mutate, clone);
	return patchActiveSegment(data, cinematicName, segmentName, { timeline }, { clone });
}
