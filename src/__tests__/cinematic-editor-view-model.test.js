import { describe, expect, it } from "vitest";
import { buildCinematicEditorContext } from "../../scripts/cinematic/ui/cinematic-editor-view-model.js";

function makeState() {
	const activeSegment = {
		setup: { "tag:door": { alpha: 0 } },
		landing: { "tag:door": { alpha: 1 } },
		gate: { event: "tile-click", target: "tag:door" },
		next: { scene: "next-scene", segment: "outro" },
		timeline: [
			{
				duration: 750,
				tweens: [
					{ target: "tag:door", attribute: "alpha", value: 1 }
				]
			}
		]
	};

	return {
		data: {
			cinematics: {
				intro: {
					segments: {
						main: activeSegment,
						outro: { timeline: [] }
					}
				},
				credits: {
					segments: {
						main: { timeline: [] }
					}
				}
			}
		},
		activeCinematicName: "intro",
		activeSegmentName: "main",
		entry: "main",
		segments: {
			main: activeSegment,
			outro: { timeline: [] }
		},
		activeSegment,
		timeline: activeSegment.timeline,
		setup: activeSegment.setup,
		landing: activeSegment.landing,
		trigger: "manual",
		tracking: true,
		synchronized: false,
		listCinematicNames: () => ["intro", "credits"],
		listSegmentNames: () => ["main", "outro"]
	};
}

describe("cinematic editor view model", () => {
	it("shapes cinematic state into a render context without mutating application state", () => {
		const context = buildCinematicEditorContext({
			scene: { name: "Scene A" },
			state: makeState(),
			selectedPath: "timeline.0",
			expandedTweens: new Set(["timeline.0.tweens.0"]),
			dirty: true,
			canUndo: true,
			canRedo: false,
			windowWidth: 1200
		});

		expect(context).toMatchObject({
			sceneName: "Scene A",
			dirty: true,
			canUndo: true,
			canRedo: false,
			activeCinematicName: "intro",
			hasMultipleCinematics: true,
			activeSegmentName: "main",
			hasMultipleSegments: true,
			activeSegmentGate: { event: "tile-click", target: "tag:door" },
			activeSegmentNext: "outro",
			activeSegmentSetupCount: 1,
			activeSegmentLandingCount: 1,
			trigger: "manual",
			tracking: true,
			synchronized: false,
			entryCount: 1,
			totalDuration: 750,
			targetCount: 1,
			setupCount: 1,
			landingCount: 1
		});
		expect(context.cinematicOptions).toEqual([
			{ value: "intro", label: "intro", selected: true },
			{ value: "credits", label: "credits", selected: false }
		]);
		expect(context.triggerOptions.find((opt) => opt.value === "manual")?.selected).toBe(true);
		expect(context.mainBlocks.map((block) => block.type)).toEqual(["setup", "step", "landing"]);
		expect(context.detail?.tweens?.[0]?.isExpanded).toBe(true);
		expect(context.segmentGraph.nodes.map((node) => node.name)).toEqual(["main", "outro"]);
	});
});
