import { describe, expect, it } from "vitest";
import {
	emptyCinematic,
	emptyCinematicSegment,
	emptyCinematicState,
	getInitialSegmentName,
	isCinematicFlagStale,
	migrateCinematicFlagData
} from "../../scripts/cinematic/model/cinematic-state-structure.js";

const clone = (value) => JSON.parse(JSON.stringify(value));

globalThis.foundry = {
	utils: {
		deepClone: clone
	}
};

describe("cinematic state structure", () => {
	it("builds the empty cinematic flag shape", () => {
		expect(emptyCinematicSegment()).toEqual({ timeline: [] });
		expect(emptyCinematic()).toEqual({
			trigger: "canvasReady",
			tracking: true,
			entry: "main",
			segments: {
				main: { timeline: [] }
			}
		});
		expect(emptyCinematicState()).toEqual({
			version: 5,
			cinematics: {
				default: {
					trigger: "canvasReady",
					tracking: true,
					entry: "main",
					segments: {
						main: { timeline: [] }
					}
				}
			}
		});
	});

	it("selects the requested segment, cinematic entry, or main as the active segment", () => {
		const data = {
			cinematics: {
				intro: { entry: "opening" }
			}
		};

		expect(getInitialSegmentName(data, "intro", "manual")).toBe("manual");
		expect(getInitialSegmentName(data, "intro")).toBe("opening");
		expect(getInitialSegmentName(data, "missing")).toBe("main");
	});

	it("migrates legacy flat flag data to current wrapper shape without mutating the source", () => {
		const legacy = {
			version: 2,
			trigger: "manual",
			tracking: false,
			setup: { "tag:door": { alpha: 0 } },
			timeline: [{ duration: 500, tweens: [] }],
			landing: { "tag:door": { alpha: 1 } }
		};

		const result = migrateCinematicFlagData(legacy, { clone });

		expect(result.loadedHash).toEqual(legacy);
		expect(result.data.version).toBe(5);
		expect(result.data.cinematics.default.entry).toBe("main");
		expect(result.data.cinematics.default.segments.main).toMatchObject({
			setup: { "tag:door": { alpha: 0 } },
			landing: { "tag:door": { alpha: 1 } },
			timeline: [{ duration: 500, tweens: [] }]
		});
		expect(legacy.version).toBe(2);
	});

	it("checks whether the loaded flag has become stale", () => {
		const objectsEqual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

		expect(isCinematicFlagStale({
			loadedHash: null,
			currentFlag: { version: 5 },
			objectsEqual
		})).toBe(false);
		expect(isCinematicFlagStale({
			loadedHash: { version: 5 },
			currentFlag: null,
			objectsEqual
		})).toBe(false);
		expect(isCinematicFlagStale({
			loadedHash: { version: 5 },
			currentFlag: { version: 5 },
			objectsEqual
		})).toBe(false);
		expect(isCinematicFlagStale({
			loadedHash: { version: 5 },
			currentFlag: { version: 6 },
			objectsEqual
		})).toBe(true);
	});
});
