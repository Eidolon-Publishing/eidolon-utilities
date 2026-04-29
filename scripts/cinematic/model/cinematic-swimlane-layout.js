// ── Swimlane layout: pure functions for timeline geometry computation ─────────

import {
	FIXED_BLOCK_WIDTH,
	LANDING_WIDTH,
	LANE_HEIGHT,
	RULER_HEIGHT,
	SETUP_WIDTH,
} from "./editor-layout-constants.js";
import { computeTotalDuration } from "./cinematic-duration.js";
import {
	computeSwimlaneScale,
	createDelayBlock,
	createEmitBlock,
	createSoundBlock,
	createStepBlock,
	createStopSoundBlock
} from "./swimlane-block-model.js";
import {
	computeBranchLane,
	packFireAndForgetSound
} from "./swimlane-branch-layout.js";
import {
	computeFireAndForgetConnectors,
	computeInsertionPoints,
	computeSignalArcs,
	computeTimeMarkers
} from "./swimlane-overlays.js";

export { computeTotalDuration } from "./cinematic-duration.js";

/**
 * Compute complete swimlane geometry from timeline data.
 * @param {Array} timeline - The timeline entries array
 * @param {object} opts
 * @param {string|null} opts.selectedPath - Currently selected entry path
 * @param {number} opts.windowWidth - Available width for scaling
 * @returns {object} { mainBlocks, subLanes, signalArcs, fafConnectors, timeMarkers, insertionPoints, totalWidthPx, swimlaneHeightPx, totalDurationMs }
 */
export function computeLanes(timeline, { selectedPath, windowWidth }) {
	const totalDurationMs = computeTotalDuration(timeline);
	const availableWidth = windowWidth - 70 - 100;
	const scale = computeSwimlaneScale(totalDurationMs, availableWidth);

	const mainBlocks = [];
	const subLaneGroups = [];
	const signals = { emits: [], awaits: [] };
	const fafLanes = [];

	mainBlocks.push({
		type: "setup",
		leftPx: 0,
		widthPx: SETUP_WIDTH,
		label: "Setup",
		entryPath: "setup",
		selected: selectedPath === "setup",
	});
	let cursorPx = SETUP_WIDTH;

	for (let i = 0; i < timeline.length; i++) {
		const result = layoutTimelineEntry({
			entry: timeline[i],
			index: i,
			cursorPx,
			scale,
			selectedPath,
			subLaneGroups,
			signals,
			fafLanes
		});
		if (result.block) mainBlocks.push(result.block);
		cursorPx += result.advancePx;
	}

	mainBlocks.push({
		type: "landing",
		leftPx: cursorPx,
		widthPx: LANDING_WIDTH,
		label: "Landing",
		entryPath: "landing",
		selected: selectedPath === "landing",
	});
	cursorPx += LANDING_WIDTH;

	const subLanes = subLaneGroups.flatMap((group) => group.lanes);
	const fafLaneStartIndex = subLanes.length;
	for (const lane of fafLanes) {
		subLanes.push({ label: lane.label, blocks: lane.blocks });
	}

	return {
		mainBlocks,
		subLanes,
		signalArcs: computeSignalArcs(signals),
		fafConnectors: computeFireAndForgetConnectors({ fafLanes, fafLaneStartIndex }),
		timeMarkers: computeTimeMarkers(totalDurationMs, scale),
		insertionPoints: computeInsertionPoints(mainBlocks),
		totalWidthPx: Math.max(cursorPx, 200),
		swimlaneHeightPx: RULER_HEIGHT + (1 + subLanes.length) * LANE_HEIGHT,
		totalDurationMs,
	};
}

function layoutTimelineEntry({
	entry,
	index,
	cursorPx,
	scale,
	selectedPath,
	subLaneGroups,
	signals,
	fafLanes
}) {
	const entryPath = `timeline.${index}`;
	const selected = selectedPath === entryPath;

	if (entry.delay != null) {
		const { block, widthPx } = createDelayBlock({ entry, leftPx: cursorPx, scale, entryPath, selected });
		return { block, advancePx: widthPx };
	}

	if (entry.emit != null) {
		const { block, signal } = createEmitBlock({ entry, leftPx: cursorPx, entryPath, selected });
		signals.emits.push({ ...signal, laneIndex: 0 });
		return { block, advancePx: 0 };
	}

	if (entry.sound != null) {
		return layoutSoundEntry({ entry, cursorPx, scale, entryPath, selected, fafLanes });
	}

	if (entry.stopSound != null) {
		return { block: createStopSoundBlock({ leftPx: cursorPx, entryPath, selected }), advancePx: 0 };
	}

	if (entry.parallel != null) {
		return layoutParallelEntry({
			entry,
			index,
			cursorPx,
			scale,
			selectedPath,
			selected,
			subLaneGroups,
			signals
		});
	}

	const { block, widthPx } = createStepBlock({ entry, leftPx: cursorPx, scale, entryPath, selected });
	return { block, advancePx: widthPx };
}

function layoutSoundEntry({ entry, cursorPx, scale, entryPath, selected, fafLanes }) {
	const fireAndForget = entry.sound.fireAndForget ?? false;
	if (fireAndForget) {
		packFireAndForgetSound({ fafLanes, entry, leftPx: cursorPx, scale, entryPath, selected });
		return { block: null, advancePx: 0 };
	}

	const block = createSoundBlock({ entry, leftPx: cursorPx, scale, entryPath, selected });
	return { block, advancePx: block.widthPx };
}

function layoutParallelEntry({
	entry,
	index,
	cursorPx,
	scale,
	selectedPath,
	selected,
	subLaneGroups,
	signals
}) {
	const branches = entry.parallel.branches ?? [];
	const branchLanes = [];
	let maxBranchWidth = 0;

	for (let bi = 0; bi < branches.length; bi++) {
		const pathPrefix = `timeline.${index}.parallel.branches.${bi}`;
		const { blocks, width, emits, awaits } = computeBranchLane(
			branches[bi],
			cursorPx,
			scale,
			pathPrefix,
			selectedPath
		);
		branchLanes.push({ label: `Br ${bi + 1}`, blocks });
		maxBranchWidth = Math.max(maxBranchWidth, width);
		const laneOffset = subLaneGroups.length * 10 + bi + 1;
		for (const emit of emits) signals.emits.push({ ...emit, laneIndex: laneOffset });
		for (const await_ of awaits) signals.awaits.push({ ...await_, laneIndex: laneOffset });
	}

	const widthPx = Math.max(FIXED_BLOCK_WIDTH, maxBranchWidth);
	subLaneGroups.push({ parallelEntryIndex: index, startPx: cursorPx, lanes: branchLanes });
	return {
		block: {
			type: "parallel",
			leftPx: cursorPx,
			widthPx,
			label: `${branches.length} br`,
			entryPath: `timeline.${index}`,
			selected,
		},
		advancePx: widthPx
	};
}
