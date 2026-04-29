import {
	FIXED_BLOCK_WIDTH,
	GATE_WIDTH,
	MARKER_WIDTH,
	MIN_DELAY_WIDTH,
	MIN_STEP_WIDTH
} from "./editor-layout-constants.js";
import { computeStepDuration } from "./cinematic-duration.js";

export function computeStepDurations(entry) {
	return { stepDuration: computeStepDuration(entry), detachOverflow: 0 };
}

export function computeSwimlaneScale(totalDurationMs, availableWidth) {
	if (totalDurationMs <= 0) return 0.1;
	const scale = availableWidth / totalDurationMs;
	return Math.max(0.03, Math.min(0.5, scale));
}

export function deriveStepLabel(entry) {
	const tweens = entry.tweens ?? [];
	if (tweens.length === 0) return "Empty";
	const first = tweens[0];
	const target = (first.target ?? "").replace(/^tag:/, "#");
	const attr = first.attribute ?? "";
	if (first.type === "camera-pan") return "Pan";
	if (attr === "alpha") return `Fade ${target}`;
	if (attr === "x" || attr === "y") return `Move ${target}`;
	if (first.type === "light-color") return `Light ${target}`;
	if (first.type === "sound-prop") return `Sound ${target}`;
	if (target) return `${target}`;
	return "Step";
}

export function createDelayBlock({ entry, leftPx, scale, entryPath, selected }) {
	const widthPx = Math.max(MIN_DELAY_WIDTH, entry.delay * scale);
	return {
		block: { type: "delay", leftPx, widthPx, label: `${entry.delay}ms`, entryPath, selected },
		widthPx
	};
}

export function createEmitBlock({ entry, leftPx, entryPath, selected }) {
	return {
		block: { type: "emit", leftPx, widthPx: MARKER_WIDTH, label: "Emit", entryPath, selected, isMarker: true },
		signal: { signal: entry.emit, centerPx: leftPx + MARKER_WIDTH / 2 }
	};
}

export function createStopSoundBlock({ leftPx, entryPath, selected }) {
	return { type: "stopSound", leftPx, widthPx: MARKER_WIDTH, label: "Stop", entryPath, selected, isMarker: true };
}

export function createSoundBlock({ entry, leftPx, scale, entryPath, selected, marker = false }) {
	const filename = (entry.sound.src || "").split("/").pop() || "Sound";
	const soundDur = entry.sound.duration ?? 0;
	const widthPx = marker
		? MARKER_WIDTH
		: soundDur > 0 ? Math.max(FIXED_BLOCK_WIDTH, soundDur * scale) : FIXED_BLOCK_WIDTH;
	const hasTrailingArrow = (entry.sound.loop ?? false) && soundDur <= 0 && !marker;
	return {
		type: "sound",
		leftPx,
		widthPx,
		label: filename,
		entryPath,
		selected,
		...(hasTrailingArrow ? { hasTrailingArrow } : {}),
		...(marker ? { isMarker: true } : {})
	};
}

export function createStepBlock({ entry, leftPx, scale, entryPath, selected }) {
	const { stepDuration } = computeStepDurations(entry);
	const widthPx = Math.max(MIN_STEP_WIDTH, stepDuration * scale);
	return {
		block: { type: "step", leftPx, widthPx, label: deriveStepLabel(entry), entryPath, selected },
		widthPx
	};
}

export function createAwaitBlock({ entry, leftPx, entryPath, selected }) {
	const awaitEvent = entry.await?.event ?? "click";
	const gateIcon = awaitEvent === "tile-click" ? "fa-hand-pointer"
		: awaitEvent === "signal" ? "fa-bolt"
		: "fa-pause";
	return {
		block: {
			type: "await",
			leftPx,
			widthPx: GATE_WIDTH,
			label: awaitEvent,
			entryPath,
			selected,
			isGate: true,
			gateIcon
		},
		awaitSignal: entry.await?.event === "signal"
			? { signal: entry.await.signal, centerPx: leftPx + GATE_WIDTH / 2 }
			: null,
		widthPx: GATE_WIDTH
	};
}
