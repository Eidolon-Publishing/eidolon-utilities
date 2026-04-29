import { describe, expect, it } from "vitest";
import {
	addActiveParallelBranchEntry,
	addDelayEntry,
	addParallelEntry,
	addSoundEntry,
	addStepEntry,
	addTweenToActiveEntry,
	moveActiveParallelBranchEntry,
	moveActiveTimelineEntry,
	removeActiveTimelineEntry,
	updateActiveParallelBranchEntry,
	updateActiveStepDuration,
	updateActiveTimelineEntry
} from "../../scripts/cinematic/model/cinematic-state-timeline-actions.js";

const clone = (value) => JSON.parse(JSON.stringify(value));

function makeData(timeline = []) {
	return {
		cinematics: {
			intro: {
				entry: "main",
				segments: {
					main: { timeline }
				}
			}
		}
	};
}

const timelineOf = (result) => result.data.cinematics.intro.segments.main.timeline;

describe("cinematic state timeline actions", () => {
	it("inserts step, delay, sound, and parallel entries without mutating source data", () => {
		const data = makeData();

		const withStep = addStepEntry(data, "intro", "main", -1, { clone });
		const withDelay = addDelayEntry(withStep.data, "intro", "main", 0, 250, { clone });
		const withSound = addSoundEntry(withDelay.data, "intro", "main", -1, null, { clone });
		const withParallel = addParallelEntry(withSound.data, "intro", "main", -1, { clone });

		expect(timelineOf(withParallel)).toEqual([
			{ delay: 250 },
			{ duration: 1000, tweens: [] },
			{ sound: { src: "", volume: 0.8, loop: false, duration: 0, fireAndForget: false } },
			{ parallel: { branches: [[], []], join: "all", overflow: "detach" } }
		]);
		expect(data.cinematics.intro.segments.main.timeline).toEqual([]);
	});

	it("moves, removes, and updates active timeline entries", () => {
		const data = makeData([{ delay: 100 }, { emit: "done" }, { duration: 500, tweens: [] }]);

		const moved = moveActiveTimelineEntry(data, "intro", "main", 2, 0, { clone });
		const removed = removeActiveTimelineEntry(moved.data, "intro", "main", 1, { clone });
		const updated = updateActiveTimelineEntry(removed.data, "intro", "main", 1, { emit: "ready" }, { clone });

		expect(timelineOf(updated)).toEqual([
			{ duration: 500, tweens: [] },
			{ emit: "ready" }
		]);
		expect(moveActiveTimelineEntry(data, "intro", "main", 1, 1, { clone })).toBe(null);
		expect(removeActiveTimelineEntry(data, "intro", "main", 99, { clone })).toBe(null);
	});

	it("mutates active entry tweens and duration", () => {
		const data = makeData([{ duration: 500, tweens: [] }]);

		const withTween = addTweenToActiveEntry(data, "intro", "main", 0, { type: "tile-prop", target: "tag:door" }, { clone });
		const withDuration = updateActiveStepDuration(withTween.data, "intro", "main", 0, 1500, { clone });

		expect(timelineOf(withDuration)[0]).toEqual({
			duration: 1500,
			tweens: [{ type: "tile-prop", target: "tag:door" }]
		});
		expect(data.cinematics.intro.segments.main.timeline[0].tweens).toEqual([]);
	});

	it("mutates active parallel branch entries", () => {
		const data = makeData([{ parallel: { branches: [[{ delay: 100 }]], join: "all" } }]);

		const added = addActiveParallelBranchEntry(data, "intro", "main", 0, 0, { duration: 250, tweens: [] }, { clone });
		const updated = updateActiveParallelBranchEntry(added.data, "intro", "main", 0, 0, 1, { duration: 500 }, { clone });
		const moved = moveActiveParallelBranchEntry(updated.data, "intro", "main", 0, 0, 1, 0, { clone });

		expect(timelineOf(moved)[0].parallel.branches[0]).toEqual([
			{ duration: 500, tweens: [] },
			{ delay: 100 }
		]);
	});

	it("returns null for missing active segments", () => {
		const data = makeData();

		expect(addStepEntry(data, "intro", "missing", -1, { clone })).toBe(null);
		expect(addTweenToActiveEntry(data, "intro", "missing", 0, null, { clone })).toBe(null);
	});
});
