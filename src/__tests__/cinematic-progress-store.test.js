import { beforeEach, describe, expect, it, vi } from "vitest";
import {
	cleanupStaleProgressFlags,
	getSavedProgress,
	hasSeenCinematic,
	progressFlagKey,
	seenFlagKey
} from "../../scripts/cinematic/model/cinematic-progress-store.js";

describe("cinematic progress store", () => {
	let flags;
	let unsetFlag;

	beforeEach(() => {
		flags = {};
		unsetFlag = vi.fn(() => Promise.resolve());
		globalThis.game = {
			user: {
				flags: { "eidolon-utilities": flags },
				getFlag: (_moduleId, key) => flags[key],
				unsetFlag
			}
		};
		vi.spyOn(Date, "now").mockReturnValue(1_000_000);
	});

	it("builds stable progress and seen flag keys", () => {
		expect(progressFlagKey("scene-a")).toBe("cinematic-progress-scene-a-default");
		expect(progressFlagKey("scene-a", "intro")).toBe("cinematic-progress-scene-a-intro");
		expect(seenFlagKey("scene-a")).toBe("cinematic-seen-scene-a-default");
		expect(seenFlagKey("scene-a", "intro")).toBe("cinematic-seen-scene-a-intro");
	});

	it("returns recent segment progress and rejects stale or legacy progress", () => {
		flags["cinematic-progress-scene-a-intro"] = {
			currentSegment: "main",
			completedSegments: ["setup"],
			timestamp: 950_000
		};
		flags["cinematic-progress-scene-a-old"] = {
			currentSegment: "main",
			completedSegments: [],
			timestamp: 100_000
		};
		flags["cinematic-progress-scene-a-legacy"] = {
			currentStep: 2,
			timestamp: 950_000
		};

		expect(getSavedProgress("scene-a", "intro")).toEqual(flags["cinematic-progress-scene-a-intro"]);
		expect(getSavedProgress("scene-a", "old")).toBeNull();
		expect(getSavedProgress("scene-a", "legacy")).toBeNull();
	});

	it("checks seen status for the current user", () => {
		flags["cinematic-seen-scene-a-intro"] = true;

		expect(hasSeenCinematic("scene-a", "intro")).toBe(true);
		expect(hasSeenCinematic("scene-a", "outro")).toBe(false);
	});

	it("cleans malformed and stale progress flags only", () => {
		flags["cinematic-progress-scene-a-stale"] = { currentSegment: "main", timestamp: 100_000 };
		flags["cinematic-progress-scene-a-malformed"] = { currentSegment: "main" };
		flags["cinematic-progress-scene-a-fresh"] = { currentSegment: "main", timestamp: 990_000 };
		flags["cinematic-seen-scene-a-intro"] = true;

		cleanupStaleProgressFlags();

		expect(unsetFlag).toHaveBeenCalledWith("eidolon-utilities", "cinematic-progress-scene-a-stale");
		expect(unsetFlag).toHaveBeenCalledWith("eidolon-utilities", "cinematic-progress-scene-a-malformed");
		expect(unsetFlag).not.toHaveBeenCalledWith("eidolon-utilities", "cinematic-progress-scene-a-fresh");
		expect(unsetFlag).not.toHaveBeenCalledWith("eidolon-utilities", "cinematic-seen-scene-a-intro");
	});
});
