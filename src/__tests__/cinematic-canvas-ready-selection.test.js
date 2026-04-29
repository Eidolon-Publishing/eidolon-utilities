import { describe, expect, it, vi } from "vitest";
import {
	findFirstUnseenCinematic,
	findSavedProgressCandidate,
	isCinematicSeen,
	listCanvasReadyCinematics,
	listSeenCinematics
} from "../../scripts/cinematic/model/cinematic-canvas-ready-selection.js";

describe("cinematic canvas-ready selection", () => {
	it("lists cinematics with missing or canvasReady triggers only", () => {
		const wrapper = {
			cinematics: {
				intro: { trigger: "canvasReady" },
				legacy: {},
				manual: { trigger: "manual" }
			}
		};

		expect(listCanvasReadyCinematics(wrapper)).toEqual([
			{ name: "intro", data: { trigger: "canvasReady" } },
			{ name: "legacy", data: {} }
		]);
		expect(listCanvasReadyCinematics(null)).toEqual([]);
	});

	it("finds the first cinematic with saved progress", () => {
		const getProgress = vi.fn((sceneId, name) => {
			if (name === "outro") return { currentSegment: "main" };
			return null;
		});
		const cinematics = [
			{ name: "intro", data: {} },
			{ name: "outro", data: {} }
		];

		expect(findSavedProgressCandidate("scene-a", cinematics, getProgress)).toEqual({
			name: "outro",
			savedProgress: { currentSegment: "main" }
		});
		expect(getProgress).toHaveBeenCalledWith("scene-a", "intro");
		expect(getProgress).toHaveBeenCalledWith("scene-a", "outro");
	});

	it("treats untracked cinematics as unseen", () => {
		const hasSeen = vi.fn(() => true);

		expect(isCinematicSeen("scene-a", {
			name: "intro",
			data: { tracking: false }
		}, hasSeen)).toBe(false);
		expect(hasSeen).not.toHaveBeenCalled();
	});

	it("finds the first unseen cinematic and lists seen entries", () => {
		const cinematics = [
			{ name: "intro", data: {} },
			{ name: "middle", data: {} },
			{ name: "outro", data: {} }
		];
		const hasSeen = vi.fn((sceneId, name) => name !== "middle");

		expect(findFirstUnseenCinematic("scene-a", cinematics, hasSeen)).toEqual({ name: "middle", data: {} });
		expect(listSeenCinematics("scene-a", cinematics, hasSeen, { exceptName: "outro" })).toEqual([
			{ name: "intro", data: {} }
		]);
	});
});
