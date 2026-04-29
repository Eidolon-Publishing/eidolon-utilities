import {
	addParallelBranch,
	addParallelBranchEntry,
	addTweenToEntry,
	DEFAULT_SOUND_ENTRY,
	DEFAULT_STEP_ENTRY,
	insertTimelineEntry,
	moveParallelBranchEntry,
	moveTimelineEntry,
	removeEntryTween,
	removeParallelBranch,
	removeParallelBranchEntry,
	removeTimelineEntry,
	setEntryDuration,
	updateEntryTween,
	updateParallelBranchEntry,
	updateTimelineEntry
} from "./cinematic-timeline-mutations.js";
import {
	mutateActiveSegmentTimelineEntry,
	patchActiveSegment
} from "./cinematic-state-patching.js";

function getActiveTimeline(data, cinematicName, segmentName) {
	return data?.cinematics?.[cinematicName]?.segments?.[segmentName]?.timeline ?? null;
}

export function insertActiveTimelineEntry(data, cinematicName, segmentName, entry, index, { clone }) {
	const timeline = getActiveTimeline(data, cinematicName, segmentName);
	if (!timeline) return null;
	return patchActiveSegment(
		data,
		cinematicName,
		segmentName,
		{ timeline: insertTimelineEntry(timeline, entry, index) },
		{ clone },
	);
}

export function addStepEntry(data, cinematicName, segmentName, index = -1, { clone }) {
	return insertActiveTimelineEntry(data, cinematicName, segmentName, { ...DEFAULT_STEP_ENTRY, tweens: [] }, index, { clone });
}

export function addDelayEntry(data, cinematicName, segmentName, index = -1, ms = 1000, { clone }) {
	return insertActiveTimelineEntry(data, cinematicName, segmentName, { delay: ms }, index, { clone });
}

export function addEmitEntry(data, cinematicName, segmentName, index = -1, signal = "", { clone }) {
	return insertActiveTimelineEntry(data, cinematicName, segmentName, { emit: signal }, index, { clone });
}

export function addParallelEntry(data, cinematicName, segmentName, index = -1, { clone }) {
	return insertActiveTimelineEntry(
		data,
		cinematicName,
		segmentName,
		{ parallel: { branches: [[], []], join: "all", overflow: "detach" } },
		index,
		{ clone },
	);
}

export function addSoundEntry(data, cinematicName, segmentName, index = -1, config = null, { clone }) {
	return insertActiveTimelineEntry(data, cinematicName, segmentName, { sound: config ?? { ...DEFAULT_SOUND_ENTRY } }, index, { clone });
}

export function addStopSoundEntry(data, cinematicName, segmentName, index = -1, id = "", { clone }) {
	return insertActiveTimelineEntry(data, cinematicName, segmentName, { stopSound: id }, index, { clone });
}

export function moveActiveTimelineEntry(data, cinematicName, segmentName, fromIndex, toIndex, { clone }) {
	if (fromIndex === toIndex) return null;
	const timeline = getActiveTimeline(data, cinematicName, segmentName);
	if (!timeline) return null;
	const nextTimeline = moveTimelineEntry(timeline, fromIndex, toIndex);
	if (nextTimeline === timeline) return null;
	return patchActiveSegment(data, cinematicName, segmentName, { timeline: nextTimeline }, { clone });
}

export function removeActiveTimelineEntry(data, cinematicName, segmentName, index, { clone }) {
	const timeline = getActiveTimeline(data, cinematicName, segmentName);
	if (!timeline) return null;
	const nextTimeline = removeTimelineEntry(timeline, index);
	if (nextTimeline === timeline) return null;
	return patchActiveSegment(data, cinematicName, segmentName, { timeline: nextTimeline }, { clone });
}

export function updateActiveTimelineEntry(data, cinematicName, segmentName, index, patch, { clone }) {
	const timeline = getActiveTimeline(data, cinematicName, segmentName);
	if (!timeline) return null;
	return patchActiveSegment(
		data,
		cinematicName,
		segmentName,
		{ timeline: updateTimelineEntry(timeline, index, patch, clone) },
		{ clone },
	);
}

export function addTweenToActiveEntry(data, cinematicName, segmentName, entryIndex, tween = null, { clone }) {
	return mutateActiveSegmentTimelineEntry(data, cinematicName, segmentName, entryIndex, (entry) => addTweenToEntry(entry, tween), { clone });
}

export function updateActiveEntryTween(data, cinematicName, segmentName, entryIndex, tweenIndex, patch, { clone }) {
	return mutateActiveSegmentTimelineEntry(data, cinematicName, segmentName, entryIndex, (entry) => updateEntryTween(entry, tweenIndex, patch), { clone });
}

export function removeActiveEntryTween(data, cinematicName, segmentName, entryIndex, tweenIndex, { clone }) {
	return mutateActiveSegmentTimelineEntry(data, cinematicName, segmentName, entryIndex, (entry) => removeEntryTween(entry, tweenIndex), { clone });
}

export function updateActiveStepDuration(data, cinematicName, segmentName, entryIndex, duration, { clone }) {
	return mutateActiveSegmentTimelineEntry(data, cinematicName, segmentName, entryIndex, (entry) => setEntryDuration(entry, duration), { clone });
}

export function addActiveParallelBranch(data, cinematicName, segmentName, entryIndex, { clone }) {
	return mutateActiveSegmentTimelineEntry(data, cinematicName, segmentName, entryIndex, addParallelBranch, { clone });
}

export function removeActiveParallelBranch(data, cinematicName, segmentName, entryIndex, branchIndex, { clone }) {
	return mutateActiveSegmentTimelineEntry(data, cinematicName, segmentName, entryIndex, (entry) => removeParallelBranch(entry, branchIndex), { clone });
}

export function addActiveParallelBranchEntry(data, cinematicName, segmentName, entryIndex, branchIndex, branchEntry = null, { clone }) {
	return mutateActiveSegmentTimelineEntry(data, cinematicName, segmentName, entryIndex, (entry) => addParallelBranchEntry(entry, branchIndex, branchEntry), { clone });
}

export function removeActiveParallelBranchEntry(data, cinematicName, segmentName, entryIndex, branchIndex, branchEntryIndex, { clone }) {
	return mutateActiveSegmentTimelineEntry(data, cinematicName, segmentName, entryIndex, (entry) => removeParallelBranchEntry(entry, branchIndex, branchEntryIndex), { clone });
}

export function updateActiveParallelBranchEntry(data, cinematicName, segmentName, entryIndex, branchIndex, branchEntryIndex, patch, { clone }) {
	return mutateActiveSegmentTimelineEntry(
		data,
		cinematicName,
		segmentName,
		entryIndex,
		(entry) => updateParallelBranchEntry(entry, branchIndex, branchEntryIndex, patch, clone),
		{ clone },
	);
}

export function moveActiveParallelBranchEntry(data, cinematicName, segmentName, entryIndex, branchIndex, fromIndex, toIndex, { clone }) {
	if (fromIndex === toIndex) return null;
	return mutateActiveSegmentTimelineEntry(
		data,
		cinematicName,
		segmentName,
		entryIndex,
		(entry) => moveParallelBranchEntry(entry, branchIndex, fromIndex, toIndex),
		{ clone },
	);
}
