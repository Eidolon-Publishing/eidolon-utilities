import { MARKER_WIDTH } from "./editor-layout-constants.js";
import {
	createAwaitBlock,
	createDelayBlock,
	createEmitBlock,
	createSoundBlock,
	createStepBlock,
	createStopSoundBlock
} from "./swimlane-block-model.js";

export function computeBranchLane(branch, startPx, scale, pathPrefix, selectedPath) {
	const blocks = [];
	const emits = [];
	const awaits = [];
	let cursorPx = startPx;

	for (let k = 0; k < branch.length; k++) {
		const entry = branch[k];
		const entryPath = `${pathPrefix}.${k}`;
		const selected = selectedPath === entryPath;

		if (entry.delay != null) {
			const { block, widthPx } = createDelayBlock({ entry, leftPx: cursorPx, scale, entryPath, selected });
			blocks.push(block);
			cursorPx += widthPx;
		} else if (entry.await != null) {
			const { block, awaitSignal, widthPx } = createAwaitBlock({ entry, leftPx: cursorPx, entryPath, selected });
			blocks.push(block);
			if (awaitSignal) awaits.push(awaitSignal);
			cursorPx += widthPx;
		} else if (entry.emit != null) {
			const { block, signal } = createEmitBlock({ entry, leftPx: cursorPx, entryPath, selected });
			block.label = "emit";
			blocks.push(block);
			emits.push(signal);
		} else if (entry.sound != null) {
			const fireAndForget = entry.sound.fireAndForget ?? false;
			if (fireAndForget) {
				blocks.push(createSoundBlock({ entry, leftPx: cursorPx, scale, entryPath, selected, marker: true }));
			} else {
				const block = createSoundBlock({ entry, leftPx: cursorPx, scale, entryPath, selected });
				blocks.push(block);
				cursorPx += block.widthPx;
			}
		} else if (entry.stopSound != null) {
			blocks.push(createStopSoundBlock({ leftPx: cursorPx, entryPath, selected }));
		} else {
			const { block, widthPx } = createStepBlock({ entry, leftPx: cursorPx, scale, entryPath, selected });
			blocks.push(block);
			cursorPx += widthPx;
		}
	}

	return { blocks, width: cursorPx - startPx, emits, awaits };
}

export function packFireAndForgetSound({ fafLanes, entry, leftPx, scale, entryPath, selected }) {
	const block = createSoundBlock({ entry, leftPx, scale, entryPath, selected });
	let packed = false;
	for (const lane of fafLanes) {
		if (lane.rightEdgePx <= leftPx) {
			lane.blocks.push(block);
			lane.rightEdgePx = leftPx + block.widthPx;
			packed = true;
			break;
		}
	}
	if (!packed) {
		fafLanes.push({
			label: "\u266b F&F",
			blocks: [block],
			rightEdgePx: leftPx + block.widthPx,
		});
	}
}

export function createMarkerWidth() {
	return MARKER_WIDTH;
}
