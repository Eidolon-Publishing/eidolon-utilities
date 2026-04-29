import { describe, expect, it } from "vitest";
import {
	computeParallelDuration,
	computeStepDuration,
	computeTimelineEntryDuration,
	computeTotalDuration
} from "../../scripts/cinematic/model/cinematic-duration.js";

describe("cinematic duration model", () => {
	it("uses a 500ms floor for step entries", () => {
		expect(computeStepDuration({ duration: 250, tweens: [] })).toBe(500);
		expect(computeStepDuration({ duration: 750, tweens: [] })).toBe(750);
		expect(computeStepDuration({ tweens: [] })).toBe(500);
	});

	it("computes entry durations by entry type", () => {
		expect(computeTimelineEntryDuration({ delay: 1200 })).toBe(1200);
		expect(computeTimelineEntryDuration({ await: { event: "signal" } })).toBe(0);
		expect(computeTimelineEntryDuration({ emit: "ready" })).toBe(0);
		expect(computeTimelineEntryDuration({ transitionTo: { scene: "b" } })).toBe(0);
		expect(computeTimelineEntryDuration({ sound: { duration: 900 } })).toBe(900);
		expect(computeTimelineEntryDuration({ sound: { duration: 900, fireAndForget: true } })).toBe(0);
		expect(computeTimelineEntryDuration({ stopSound: "music" })).toBe(0);
	});

	it("uses the longest branch duration for parallel entries", () => {
		const entry = {
			parallel: {
				branches: [
					[{ delay: 250 }, { duration: 250, tweens: [] }],
					[{ delay: 100 }, { duration: 1200, tweens: [] }],
				]
			}
		};

		expect(computeParallelDuration(entry)).toBe(1300);
		expect(computeTimelineEntryDuration(entry)).toBe(1300);
	});

	it("computes total timeline duration", () => {
		expect(computeTotalDuration([
			{ delay: 250 },
			{ duration: 700, tweens: [] },
			{ sound: { duration: 1000, fireAndForget: true } },
			{ sound: { duration: 1000 } },
			{ emit: "done" },
		])).toBe(1950);
	});
});
