import { describe, expect, it } from "vitest";
import {
	addSegmentToCinematic,
	removeSegmentFromCinematic,
	renameSegmentInCinematic,
	switchActiveSegment
} from "../../scripts/cinematic/model/cinematic-segment-mutations.js";

const clone = (value) => JSON.parse(JSON.stringify(value));

function makeData() {
	return {
		cinematics: {
			intro: {
				entry: "main",
				segments: {
					main: { timeline: [], next: "middle" },
					middle: { timeline: [], next: "outro" },
					outro: { timeline: [] }
				}
			}
		}
	};
}

describe("cinematic segment mutations model", () => {
	it("switches to an existing segment only", () => {
		const data = makeData();

		expect(switchActiveSegment(data, "intro", "middle", { clone })).toEqual({
			data,
			activeSegmentName: "middle"
		});
		expect(switchActiveSegment(data, "intro", "missing", { clone })).toBe(null);
	});

	it("adds a segment and rewires the previous segment next edge", () => {
		const data = makeData();
		const result = addSegmentToCinematic(data, "intro", "inserted", "main", { clone });

		expect(result.activeSegmentName).toBe("inserted");
		expect(result.data.cinematics.intro.segments.main.next).toBe("inserted");
		expect(result.data.cinematics.intro.segments.inserted).toEqual({
			timeline: [],
			next: "middle"
		});
		expect(data.cinematics.intro.segments.main.next).toBe("middle");
	});

	it("removes a segment and rewires inbound next edges to the removed next edge", () => {
		const data = makeData();
		const result = removeSegmentFromCinematic(data, "intro", "middle", "middle", { clone });

		expect(result.activeSegmentName).toBe("main");
		expect(Object.keys(result.data.cinematics.intro.segments)).toEqual(["main", "outro"]);
		expect(result.data.cinematics.intro.segments.main.next).toBe("outro");
	});

	it("removes an entry segment and selects the new entry", () => {
		const data = makeData();
		const result = removeSegmentFromCinematic(data, "intro", "main", "main", { clone });

		expect(result.data.cinematics.intro.entry).toBe("middle");
		expect(result.activeSegmentName).toBe("middle");
	});

	it("renames a segment and updates entry plus next references", () => {
		const data = makeData();
		data.cinematics.intro.entry = "middle";
		data.cinematics.intro.segments.main.next = { scene: "scene-b", segment: "middle" };

		const result = renameSegmentInCinematic(data, "intro", "middle", "middle", "renamed", { clone });

		expect(Object.keys(result.data.cinematics.intro.segments)).toEqual(["main", "renamed", "outro"]);
		expect(result.data.cinematics.intro.entry).toBe("renamed");
		expect(result.data.cinematics.intro.segments.main.next).toEqual({ scene: "scene-b", segment: "renamed" });
		expect(result.activeSegmentName).toBe("renamed");
	});

	it("returns null for invalid no-op mutations", () => {
		const data = makeData();

		expect(addSegmentToCinematic(data, "intro", "main", null, { clone })).toBe(null);
		expect(removeSegmentFromCinematic({ cinematics: { intro: { segments: { only: {} } } } }, "intro", "only", "only", { clone })).toBe(null);
		expect(renameSegmentInCinematic(data, "intro", "missing", "missing", "next", { clone })).toBe(null);
		expect(renameSegmentInCinematic(data, "intro", "main", "main", "outro", { clone })).toBe(null);
	});
});
