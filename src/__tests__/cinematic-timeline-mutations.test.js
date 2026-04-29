import { describe, expect, it } from "vitest";
import {
	addParallelBranch,
	addParallelBranchEntry,
	addTweenToEntry,
	insertTimelineEntry,
	moveParallelBranchEntry,
	moveTimelineEntry,
	removeParallelBranch,
	removeTimelineEntry,
	setEntryDuration,
	updateParallelBranchEntry,
	updateTimelineEntry
} from "../../scripts/cinematic/model/cinematic-timeline-mutations.js";

describe("cinematic timeline mutations", () => {
	it("inserts, moves, removes, and updates timeline entries immutably", () => {
		const initial = [{ delay: 100 }, { emit: "done" }];
		const inserted = insertTimelineEntry(initial, { duration: 500, tweens: [] }, 1);
		const moved = moveTimelineEntry(inserted, 2, 0);
		const removed = removeTimelineEntry(moved, 1);
		const updated = updateTimelineEntry(removed, 0, { emit: "start" }, (value) => ({ ...value }));

		expect(inserted).toEqual([{ delay: 100 }, { duration: 500, tweens: [] }, { emit: "done" }]);
		expect(moved).toEqual([{ emit: "done" }, { delay: 100 }, { duration: 500, tweens: [] }]);
		expect(removed).toEqual([{ emit: "done" }, { duration: 500, tweens: [] }]);
		expect(updated).toEqual([{ emit: "start" }, { duration: 500, tweens: [] }]);
		expect(initial).toEqual([{ delay: 100 }, { emit: "done" }]);
	});

	it("mutates tweens and step duration", () => {
		const entry = addTweenToEntry({ duration: 1000, tweens: [] });

		expect(entry.tweens).toEqual([
			{ type: "tile-prop", target: "", attribute: "alpha", value: 1 }
		]);
		expect(setEntryDuration(entry, -50).duration).toBe(0);
	});

	it("mutates parallel branches immutably", () => {
		const entry = {
			parallel: {
				branches: [
					[{ delay: 100 }],
					[{ emit: "done" }]
				],
				join: "all"
			}
		};

		const addedBranch = addParallelBranch(entry);
		const addedEntry = addParallelBranchEntry(addedBranch, 0, { duration: 500, tweens: [] });
		const updatedEntry = updateParallelBranchEntry(addedEntry, 0, 1, { duration: 750 }, (value) => ({ ...value }));
		const movedEntry = moveParallelBranchEntry(updatedEntry, 0, 1, 0);
		const removedBranch = removeParallelBranch(movedEntry, 2);

		expect(addedBranch.parallel.branches).toHaveLength(3);
		expect(updatedEntry.parallel.branches[0][1]).toEqual({ duration: 750, tweens: [] });
		expect(movedEntry.parallel.branches[0]).toEqual([{ duration: 750, tweens: [] }, { delay: 100 }]);
		expect(removedBranch.parallel.branches).toHaveLength(2);
		expect(entry.parallel.branches).toHaveLength(2);
	});
});
