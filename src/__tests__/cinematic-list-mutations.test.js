import { describe, expect, it } from "vitest";
import {
	addCinematicToList,
	removeCinematicFromList,
	renameCinematicInList,
	switchActiveCinematic
} from "../../scripts/cinematic/model/cinematic-list-mutations.js";

const clone = (value) => JSON.parse(JSON.stringify(value));

function makeData() {
	return {
		cinematics: {
			intro: {
				entry: "opening",
				segments: { opening: { timeline: [] } }
			},
			outro: {
				entry: "main",
				segments: { main: { timeline: [] } }
			}
		}
	};
}

describe("cinematic list mutations", () => {
	it("switches active cinematic and selects its entry segment", () => {
		const data = makeData();

		expect(switchActiveCinematic(data, "intro", { clone })).toEqual({
			data,
			activeCinematicName: "intro",
			activeSegmentName: "opening"
		});
		expect(switchActiveCinematic(data, "missing", { clone })).toBe(null);
	});

	it("adds a new cinematic and makes it active", () => {
		const data = makeData();
		const result = addCinematicToList(data, "credits", { clone });

		expect(Object.keys(result.data.cinematics)).toEqual(["intro", "outro", "credits"]);
		expect(result.data.cinematics.credits).toMatchObject({
			trigger: "canvasReady",
			tracking: true,
			entry: "main",
			segments: { main: { timeline: [] } }
		});
		expect(result.activeCinematicName).toBe("credits");
		expect(result.activeSegmentName).toBe("main");
		expect(data.cinematics.credits).toBeUndefined();
	});

	it("removes an inactive cinematic without changing active selection", () => {
		const data = makeData();
		const result = removeCinematicFromList(data, "intro", "outro", { clone });

		expect(Object.keys(result.data.cinematics)).toEqual(["intro"]);
		expect(result.activeCinematicName).toBe("intro");
		expect(result.activeSegmentName).toBe("opening");
	});

	it("removes the active cinematic and selects the first remaining cinematic", () => {
		const data = makeData();
		const result = removeCinematicFromList(data, "intro", "intro", { clone });

		expect(Object.keys(result.data.cinematics)).toEqual(["outro"]);
		expect(result.activeCinematicName).toBe("outro");
		expect(result.activeSegmentName).toBe("main");
	});

	it("renames a cinematic while preserving key order and active segment", () => {
		const data = makeData();
		const result = renameCinematicInList(data, "intro", "opening", "intro", "prologue", { clone });

		expect(Object.keys(result.data.cinematics)).toEqual(["prologue", "outro"]);
		expect(result.activeCinematicName).toBe("prologue");
		expect(result.activeSegmentName).toBe("opening");
	});

	it("returns null for invalid no-op mutations", () => {
		const data = makeData();

		expect(addCinematicToList(data, "intro", { clone })).toBe(null);
		expect(addCinematicToList(data, "", { clone })).toBe(null);
		expect(removeCinematicFromList({ cinematics: { only: {} } }, "only", "only", { clone })).toBe(null);
		expect(renameCinematicInList(data, "intro", "opening", "missing", "next", { clone })).toBe(null);
		expect(renameCinematicInList(data, "intro", "opening", "intro", "outro", { clone })).toBe(null);
	});
});
