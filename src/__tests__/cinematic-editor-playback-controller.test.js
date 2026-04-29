import { describe, expect, it, vi } from "vitest";
import {
	CinematicEditorPlaybackController,
	clearPlaybackSegmentClasses,
	markPlayingSegment,
	setSegmentGateWaiting
} from "../../scripts/cinematic/controllers/cinematic-editor-playback-controller.js";

class FakeClassList {
	#classes = new Set();

	contains(name) {
		return this.#classes.has(name);
	}

	add(...names) {
		for (const name of names) this.#classes.add(name);
	}

	remove(...names) {
		for (const name of names) this.#classes.delete(name);
	}

	toggle(name, force) {
		const shouldAdd = force ?? !this.#classes.has(name);
		if (shouldAdd) this.#classes.add(name);
		else this.#classes.delete(name);
		return shouldAdd;
	}
}

function makeRoot() {
	const nodeA = { dataset: { segmentName: "a" }, classList: new FakeClassList() };
	const nodeB = { dataset: { segmentName: "b" }, classList: new FakeClassList() };
	const cursor = { style: {} };
	const swimlane = { scrollWidth: 450 };
	const nodes = [nodeA, nodeB];

	return {
		nodeA,
		nodeB,
		cursor,
		swimlane,
		querySelectorAll: vi.fn((selector) => selector === ".cinematic-editor__segment-node" ? nodes : []),
		querySelector: vi.fn((selector) => {
			if (selector === ".cinematic-editor__playback-cursor") return cursor;
			if (selector === ".cinematic-editor__swimlane") return swimlane;
			return null;
		})
	};
}

describe("cinematic editor playback dom helpers", () => {
	it("marks the active playing segment and clears playback classes", () => {
		const root = makeRoot();

		markPlayingSegment(root, "b");
		setSegmentGateWaiting(root, "a", true);

		expect(root.nodeA.classList.contains("cinematic-editor__segment-node--playing")).toBe(false);
		expect(root.nodeA.classList.contains("cinematic-editor__segment-node--gate-waiting")).toBe(true);
		expect(root.nodeB.classList.contains("cinematic-editor__segment-node--playing")).toBe(true);

		clearPlaybackSegmentClasses(root);

		expect(root.nodeA.classList.contains("cinematic-editor__segment-node--gate-waiting")).toBe(false);
		expect(root.nodeB.classList.contains("cinematic-editor__segment-node--playing")).toBe(false);
	});
});

describe("cinematic editor playback controller", () => {
	it("switches the displayed segment when playback starts on a different segment", () => {
		const root = makeRoot();
		let activeSegmentName = "a";
		const switchSegment = vi.fn((segmentName) => {
			activeSegmentName = segmentName;
		});
		const controller = new CinematicEditorPlaybackController({
			getRoot: () => root,
			getActiveSegmentName: () => activeSegmentName,
			switchSegment
		});

		controller.handleEvent({ type: "segment-start", segmentName: "b" });

		expect(switchSegment).toHaveBeenCalledWith("b");

		controller.restoreAfterRender();

		expect(root.nodeB.classList.contains("cinematic-editor__segment-node--playing")).toBe(true);
	});

	it("shows and hides the playback cursor for active timeline playback", () => {
		const root = makeRoot();
		let now = 1000;
		let tick = null;
		const requestAnimationFrameFn = vi.fn((fn) => {
			tick = fn;
			return "raf-1";
		});
		const cancelAnimationFrameFn = vi.fn();
		const controller = new CinematicEditorPlaybackController({
			getRoot: () => root,
			getActiveSegmentName: () => "a",
			switchSegment: vi.fn(),
			now: () => now,
			requestAnimationFrameFn,
			cancelAnimationFrameFn
		});

		controller.handleEvent({ type: "timeline-start", segmentName: "a", durationMs: 1000 });

		expect(root.cursor.style.display).toBe("block");
		expect(requestAnimationFrameFn).toHaveBeenCalledTimes(1);

		now = 1500;
		tick();

		expect(root.cursor.style.left).toBe("250px");

		controller.handleEvent({ type: "timeline-end" });

		expect(cancelAnimationFrameFn).toHaveBeenCalledWith("raf-1");
		expect(root.cursor.style.display).toBe("none");
	});

	it("clears playback classes and cursor state when playback ends", () => {
		const root = makeRoot();
		const controller = new CinematicEditorPlaybackController({
			getRoot: () => root,
			getActiveSegmentName: () => "a",
			switchSegment: vi.fn(),
			requestAnimationFrameFn: () => "raf-1",
			cancelAnimationFrameFn: vi.fn()
		});

		controller.handleEvent({ type: "segment-start", segmentName: "a" });
		controller.handleEvent({ type: "gate-wait", segmentName: "a" });
		controller.handleEvent({ type: "timeline-start", segmentName: "a", durationMs: 1000 });
		controller.handleEvent({ type: "playback-end" });

		expect(root.nodeA.classList.contains("cinematic-editor__segment-node--playing")).toBe(false);
		expect(root.nodeA.classList.contains("cinematic-editor__segment-node--gate-waiting")).toBe(false);
		expect(root.cursor.style.display).toBe("none");
	});
});
