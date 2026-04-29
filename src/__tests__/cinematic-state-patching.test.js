import { describe, expect, it } from "vitest";
import {
	mutateActiveSegmentTimelineEntry,
	patchActiveCinematic,
	patchActiveSegment
} from "../../scripts/cinematic/model/cinematic-state-patching.js";

const clone = (value) => JSON.parse(JSON.stringify(value));

function makeData() {
	return {
		cinematics: {
			intro: {
				trigger: "manual",
				tracking: true,
				entry: "main",
				segments: {
					main: {
						gate: { event: "signal", name: "ready" },
						timeline: [
							{ duration: 1000, tweens: [] },
							{ delay: 500 }
						]
					}
				}
			}
		}
	};
}

describe("cinematic state patching model", () => {
	it("patches the active cinematic without mutating source data", () => {
		const data = makeData();
		const result = patchActiveCinematic(data, "intro", { trigger: "canvasReady" }, { clone });

		expect(result.data.cinematics.intro.trigger).toBe("canvasReady");
		expect(data.cinematics.intro.trigger).toBe("manual");
	});

	it("returns null when patching a missing cinematic", () => {
		expect(patchActiveCinematic(makeData(), "missing", { tracking: false }, { clone })).toBe(null);
	});

	it("patches the active segment and removes undefined patch values", () => {
		const data = makeData();
		const result = patchActiveSegment(data, "intro", "main", {
			gate: undefined,
			landing: { alpha: 1 }
		}, { clone });

		expect(result.data.cinematics.intro.segments.main.gate).toBeUndefined();
		expect(result.data.cinematics.intro.segments.main.landing).toEqual({ alpha: 1 });
		expect(data.cinematics.intro.segments.main.gate).toEqual({ event: "signal", name: "ready" });
	});

	it("returns null when patching a missing segment", () => {
		expect(patchActiveSegment(makeData(), "intro", "missing", { setup: {} }, { clone })).toBe(null);
	});

	it("mutates one active timeline entry without mutating source data", () => {
		const data = makeData();
		const result = mutateActiveSegmentTimelineEntry(
			data,
			"intro",
			"main",
			0,
			(entry) => ({ ...entry, duration: 2500 }),
			{ clone },
		);

		expect(result.data.cinematics.intro.segments.main.timeline[0].duration).toBe(2500);
		expect(result.data.cinematics.intro.segments.main.timeline[1]).toEqual({ delay: 500 });
		expect(data.cinematics.intro.segments.main.timeline[0].duration).toBe(1000);
	});

	it("returns null for out-of-range timeline entry mutations", () => {
		expect(mutateActiveSegmentTimelineEntry(makeData(), "intro", "main", 9, (entry) => entry, { clone })).toBe(null);
		expect(mutateActiveSegmentTimelineEntry(makeData(), "intro", "missing", 0, (entry) => entry, { clone })).toBe(null);
	});
});
