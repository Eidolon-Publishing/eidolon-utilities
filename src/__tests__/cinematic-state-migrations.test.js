import { beforeEach, describe, expect, it } from "vitest";
import {
	migrateCinematicV3ToV4,
	migrateCinematicV4ToV5,
	migrateTimelineEntriesV5
} from "../../scripts/cinematic/model/cinematic-state-migrations.js";

describe("cinematic state migrations", () => {
	beforeEach(() => {
		globalThis.foundry = {
			utils: {
				deepClone: (value) => JSON.parse(JSON.stringify(value))
			}
		};
	});

	it("migrates v3 flat timelines with interaction gates into segment chains", () => {
		const migrated = migrateCinematicV3ToV4({
			trigger: "canvasReady",
			tracking: true,
			setup: { "tag:door": { alpha: 0 } },
			landing: { "tag:door": { alpha: 1 } },
			timeline: [
				{ duration: 500, tweens: [] },
				{ await: { event: "tile-click", target: "tag:door" } },
				{ duration: 750, tweens: [] },
				{ transitionTo: { scene: "scene-b", cinematic: "intro" } }
			]
		});

		expect(migrated.entry).toBe("segment-1");
		expect(migrated.segments["segment-1"]).toMatchObject({
			setup: { "tag:door": { alpha: 0 } },
			next: "segment-2",
			timeline: [{ duration: 500, tweens: [] }]
		});
		expect(migrated.segments["segment-2"]).toMatchObject({
			gate: { event: "tile-click", target: "tag:door" },
			landing: { "tag:door": { alpha: 1 } },
			next: { scene: "scene-b", segment: "intro" },
			timeline: [{ duration: 750, tweens: [] }]
		});
	});

	it("migrates v4 tween durations to v5 step durations", () => {
		const migrated = migrateCinematicV4ToV5({
			entry: "main",
			segments: {
				main: {
					timeline: [
						{
							tweens: [
								{ type: "tile-prop", target: "tag:door", attribute: "alpha", value: 1, duration: 1200 }
							]
						}
					]
				}
			}
		});

		expect(migrated.segments.main.timeline).toEqual([
			{
				duration: 1200,
				tweens: [{ type: "tile-prop", target: "tag:door", attribute: "alpha", value: 1 }]
			}
		]);
	});

	it("converts mixed detached v4 tweens into parallel branches", () => {
		expect(migrateTimelineEntriesV5([
			{
				before: { "tag:door": { alpha: 0 } },
				tweens: [
					{ type: "tile-prop", target: "tag:door", attribute: "alpha", value: 1, duration: 800 },
					{ type: "tile-prop", target: "tag:door", attribute: "x", value: 10, duration: 2000, detach: true }
				]
			}
		])).toEqual([
			{
				parallel: {
					branches: [
						[{
							before: { "tag:door": { alpha: 0 } },
							duration: 800,
							tweens: [{ type: "tile-prop", target: "tag:door", attribute: "alpha", value: 1 }]
						}],
						[{
							duration: 2000,
							tweens: [{ type: "tile-prop", target: "tag:door", attribute: "x", value: 10 }]
						}]
					],
					join: "all",
					overflow: "detach"
				}
			}
		]);
	});
});
