import { LANE_HEIGHT, RULER_HEIGHT, SETUP_WIDTH } from "./editor-layout-constants.js";

export function computeSignalArcs(signals) {
	const arcs = [];

	for (const emit of signals.emits) {
		for (const await_ of signals.awaits) {
			if (emit.signal !== await_.signal) continue;

			const x1 = emit.centerPx;
			const y1 = laneIndexToY(emit.laneIndex) + LANE_HEIGHT / 2;
			const x2 = await_.centerPx;
			const y2 = laneIndexToY(await_.laneIndex) + LANE_HEIGHT / 2;

			const dy = y2 - y1;
			const cx = (x1 + x2) / 2;
			const cy1 = y1 + Math.sign(dy || 1) * Math.min(40, Math.abs(dy) * 0.5 + 20);
			const cy2 = y2 - Math.sign(dy || 1) * Math.min(40, Math.abs(dy) * 0.5 + 20);

			arcs.push({
				pathD: `M ${x1} ${y1} C ${cx} ${cy1}, ${cx} ${cy2}, ${x2} ${y2}`,
				signal: emit.signal,
			});
		}
	}
	return arcs;
}

export function computeTimeMarkers(totalDurationMs, scale) {
	const markers = [];
	if (totalDurationMs <= 0) return markers;

	const pxPerSec = scale * 1000;
	let intervalMs;
	if (pxPerSec >= 200) intervalMs = 500;
	else if (pxPerSec >= 80) intervalMs = 1000;
	else if (pxPerSec >= 40) intervalMs = 2000;
	else intervalMs = 5000;

	for (let t = 0; t <= totalDurationMs + intervalMs; t += intervalMs) {
		const label = t >= 1000 ? `${(t / 1000).toFixed(t % 1000 === 0 ? 0 : 1)}s` : `${t}ms`;
		markers.push({ px: SETUP_WIDTH + t * scale, label });
	}
	return markers;
}

export function computeInsertionPoints(mainBlocks) {
	const points = [];

	for (let i = 0; i < mainBlocks.length - 1; i++) {
		const block = mainBlocks[i];
		const nextBlock = mainBlocks[i + 1];
		const leftPx = block.leftPx + block.widthPx + (nextBlock.leftPx - (block.leftPx + block.widthPx)) / 2;
		const topPx = RULER_HEIGHT + LANE_HEIGHT / 2;

		let insertIndex;
		if (block.entryPath === "setup") {
			insertIndex = 0;
		} else if (block.entryPath === "landing") {
			continue;
		} else if (block.entryPath.startsWith("timeline.")) {
			const parts = block.entryPath.split(".");
			insertIndex = Number(parts[1]) + 1;
		} else {
			continue;
		}

		const isEnd = nextBlock.entryPath === "landing";
		points.push({ leftPx, topPx, insertIndex, lane: "main", isEnd });
	}
	return points;
}

export function computeFireAndForgetConnectors({ fafLanes, fafLaneStartIndex }) {
	const connectors = [];
	for (let fi = 0; fi < fafLanes.length; fi++) {
		const laneIdx = fafLaneStartIndex + fi;
		for (const block of fafLanes[fi].blocks) {
			const x = block.leftPx;
			const y1 = RULER_HEIGHT + LANE_HEIGHT;
			const y2 = RULER_HEIGHT + (1 + laneIdx) * LANE_HEIGHT + LANE_HEIGHT / 2;
			connectors.push({ x, y1, y2 });
		}
	}
	return connectors;
}

function laneIndexToY(laneIndex) {
	return RULER_HEIGHT + laneIndex * LANE_HEIGHT;
}
