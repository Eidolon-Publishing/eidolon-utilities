import { emptyCinematicSegment } from "./cinematic-state-structure.js";

export function switchActiveSegment(data, cinematicName, segmentName, { clone }) {
	if (!data?.cinematics?.[cinematicName]?.segments?.[segmentName]) return null;
	return {
		data: clone(data),
		activeSegmentName: segmentName,
	};
}

export function addSegmentToCinematic(data, cinematicName, segmentName, afterSegmentName = null, { clone }) {
	const cinematic = data?.cinematics?.[cinematicName];
	if (!segmentName || cinematic?.segments?.[segmentName]) return null;

	const nextData = clone(data);
	const nextCinematic = nextData.cinematics[cinematicName];
	nextCinematic.segments[segmentName] = emptyCinematicSegment();

	if (afterSegmentName && nextCinematic.segments[afterSegmentName]) {
		const oldNext = nextCinematic.segments[afterSegmentName].next;
		nextCinematic.segments[afterSegmentName].next = segmentName;
		if (oldNext) nextCinematic.segments[segmentName].next = oldNext;
	}

	return {
		data: nextData,
		activeSegmentName: segmentName,
	};
}

export function removeSegmentFromCinematic(data, cinematicName, activeSegmentName, segmentName, { clone }) {
	const cinematic = data?.cinematics?.[cinematicName];
	const segmentNames = Object.keys(cinematic?.segments ?? {});
	if (segmentNames.length <= 1) return null;
	if (!cinematic?.segments?.[segmentName]) return null;

	const nextData = clone(data);
	const nextCinematic = nextData.cinematics[cinematicName];
	const removedNext = nextCinematic.segments[segmentName].next;

	for (const segment of Object.values(nextCinematic.segments)) {
		if (segment.next === segmentName) {
			segment.next = removedNext ?? undefined;
			if (!segment.next) delete segment.next;
		} else if (typeof segment.next === "object" && segment.next?.segment === segmentName) {
			segment.next = removedNext ?? undefined;
			if (!segment.next) delete segment.next;
		}
	}

	delete nextCinematic.segments[segmentName];

	if (nextCinematic.entry === segmentName) {
		nextCinematic.entry = Object.keys(nextCinematic.segments)[0];
	}

	return {
		data: nextData,
		activeSegmentName: activeSegmentName === segmentName ? nextCinematic.entry : activeSegmentName,
	};
}

export function renameSegmentInCinematic(data, cinematicName, activeSegmentName, oldName, newName, { clone }) {
	const cinematic = data?.cinematics?.[cinematicName];
	if (!oldName || !newName || oldName === newName) return null;
	if (!cinematic?.segments?.[oldName]) return null;
	if (cinematic?.segments?.[newName]) return null;

	const nextData = clone(data);
	const nextCinematic = nextData.cinematics[cinematicName];
	const rebuilt = {};
	for (const [key, value] of Object.entries(nextCinematic.segments)) {
		rebuilt[key === oldName ? newName : key] = value;
	}
	nextCinematic.segments = rebuilt;

	for (const segment of Object.values(nextCinematic.segments)) {
		if (segment.next === oldName) segment.next = newName;
		else if (typeof segment.next === "object" && segment.next?.segment === oldName) segment.next.segment = newName;
	}

	if (nextCinematic.entry === oldName) nextCinematic.entry = newName;

	return {
		data: nextData,
		activeSegmentName: activeSegmentName === oldName ? newName : activeSegmentName,
	};
}
