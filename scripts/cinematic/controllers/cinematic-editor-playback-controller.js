import { SETUP_WIDTH } from "../ui/editor-constants.js";

const PLAYING_CLASS = "cinematic-editor__segment-node--playing";
const GATE_WAITING_CLASS = "cinematic-editor__segment-node--gate-waiting";

function listSegmentNodes(root) {
	return Array.from(root?.querySelectorAll?.(".cinematic-editor__segment-node") ?? []);
}

function findSegmentNode(root, segmentName) {
	return listSegmentNodes(root).find((node) => node.dataset?.segmentName === segmentName) ?? null;
}

export function markPlayingSegment(root, segmentName) {
	for (const node of listSegmentNodes(root)) {
		node.classList.toggle(PLAYING_CLASS, node.dataset?.segmentName === segmentName);
	}
}

export function setSegmentGateWaiting(root, segmentName, waiting) {
	findSegmentNode(root, segmentName)?.classList.toggle(GATE_WAITING_CLASS, waiting);
}

export function clearPlaybackSegmentClasses(root) {
	for (const node of listSegmentNodes(root)) {
		node.classList.remove(PLAYING_CLASS, GATE_WAITING_CLASS);
	}
}

export class CinematicEditorPlaybackController {
	#playbackState = null;
	#playingSegmentName = null;
	#rafId = null;
	#getRoot;
	#getActiveSegmentName;
	#switchSegment;
	#now;
	#requestAnimationFrame;
	#cancelAnimationFrame;

	constructor({
		getRoot,
		getActiveSegmentName,
		switchSegment,
		now = () => globalThis.performance?.now?.() ?? Date.now(),
		requestAnimationFrameFn = (fn) => globalThis.requestAnimationFrame?.(fn),
		cancelAnimationFrameFn = (id) => globalThis.cancelAnimationFrame?.(id),
	} = {}) {
		this.#getRoot = getRoot;
		this.#getActiveSegmentName = getActiveSegmentName;
		this.#switchSegment = switchSegment;
		this.#now = now;
		this.#requestAnimationFrame = requestAnimationFrameFn;
		this.#cancelAnimationFrame = cancelAnimationFrameFn;
	}

	restoreAfterRender() {
		if (!this.#playingSegmentName) return;

		markPlayingSegment(this.#getRoot(), this.#playingSegmentName);
		if (this.#playbackState?.segmentName !== this.#getActiveSegmentName()) return;

		const elapsed = this.#now() - this.#playbackState.startTime;
		const remaining = this.#playbackState.durationMs - elapsed;
		if (remaining > 0) this.#startCursorAnimation(this.#playbackState.durationMs, this.#playbackState.startTime);
	}

	handleEvent(ev) {
		switch (ev.type) {
			case "segment-start":
				this.#playingSegmentName = ev.segmentName;
				if (ev.segmentName !== this.#getActiveSegmentName()) {
					this.#switchSegment?.(ev.segmentName);
				} else {
					markPlayingSegment(this.#getRoot(), ev.segmentName);
				}
				break;

			case "gate-wait":
				setSegmentGateWaiting(this.#getRoot(), ev.segmentName, true);
				break;

			case "gate-resolved":
				setSegmentGateWaiting(this.#getRoot(), ev.segmentName, false);
				break;

			case "timeline-start":
				this.#playbackState = { segmentName: ev.segmentName, startTime: this.#now(), durationMs: ev.durationMs };
				if (ev.segmentName === this.#getActiveSegmentName()) this.#startCursorAnimation(ev.durationMs);
				break;

			case "timeline-end":
				this.#stopCursorAnimation();
				this.#playbackState = null;
				break;

			case "playback-end":
				this.#stopCursorAnimation();
				this.#playbackState = null;
				this.#playingSegmentName = null;
				clearPlaybackSegmentClasses(this.#getRoot());
				break;
		}
	}

	dispose() {
		this.#stopCursorAnimation();
	}

	#startCursorAnimation(durationMs, resumeStartTime = null) {
		this.#stopCursorAnimation();
		const root = this.#getRoot();
		const cursor = root?.querySelector?.(".cinematic-editor__playback-cursor");
		const swimlane = root?.querySelector?.(".cinematic-editor__swimlane");
		if (!cursor || !swimlane || durationMs <= 0) return;

		cursor.style.display = "block";
		const startTime = resumeStartTime ?? this.#now();
		const swimlaneWidth = swimlane.scrollWidth;

		const tick = () => {
			const elapsed = this.#now() - startTime;
			const progress = Math.min(elapsed / durationMs, 1);
			const leftPx = SETUP_WIDTH + progress * (swimlaneWidth - SETUP_WIDTH);
			cursor.style.left = `${leftPx}px`;

			if (progress < 1) this.#rafId = this.#requestAnimationFrame(tick);
		};
		this.#rafId = this.#requestAnimationFrame(tick);
	}

	#stopCursorAnimation() {
		if (this.#rafId) {
			this.#cancelAnimationFrame(this.#rafId);
			this.#rafId = null;
		}
		const cursor = this.#getRoot()?.querySelector?.(".cinematic-editor__playback-cursor");
		if (cursor) cursor.style.display = "none";
	}
}
