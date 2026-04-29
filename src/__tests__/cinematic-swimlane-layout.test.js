import { describe, expect, it } from "vitest";
import { computeLanes } from "../../scripts/cinematic/model/cinematic-swimlane-layout.js";

describe("cinematic swimlane layout model", () => {
	it("builds main lane blocks, time markers, and insertion points", () => {
		const lanes = computeLanes([
			{ delay: 1000 },
			{ duration: 500, tweens: [{ type: "tile-prop", target: "tag:door", attribute: "alpha", value: 0 }] },
			{ emit: "ready" },
		], { selectedPath: "timeline.1", windowWidth: 1200 });

		expect(lanes.mainBlocks.map((block) => block.type)).toEqual(["setup", "delay", "step", "emit", "landing"]);
		expect(lanes.mainBlocks[2]).toMatchObject({
			label: "Fade #door",
			entryPath: "timeline.1",
			selected: true
		});
		expect(lanes.totalDurationMs).toBe(1500);
		expect(lanes.timeMarkers.length).toBeGreaterThan(0);
		expect(lanes.insertionPoints.map((point) => point.insertIndex)).toEqual([0, 1, 2, 3]);
	});

	it("builds parallel sublanes and signal arcs", () => {
		const lanes = computeLanes([
			{
				parallel: {
					branches: [
						[{ emit: "done" }],
						[{ await: { event: "signal", signal: "done" } }]
					]
				}
			}
		], { selectedPath: null, windowWidth: 1000 });

		expect(lanes.mainBlocks.map((block) => block.type)).toEqual(["setup", "parallel", "landing"]);
		expect(lanes.subLanes.map((lane) => lane.label)).toEqual(["Br 1", "Br 2"]);
		expect(lanes.signalArcs).toHaveLength(1);
		expect(lanes.signalArcs[0].signal).toBe("done");
	});

	it("packs fire-and-forget sounds into shared sublanes with connectors", () => {
		const lanes = computeLanes([
			{ sound: { src: "music/one.ogg", duration: 1000, fireAndForget: true } },
			{ delay: 1200 },
			{ sound: { src: "music/two.ogg", duration: 500, fireAndForget: true } },
		], { selectedPath: null, windowWidth: 1000 });

		expect(lanes.mainBlocks.map((block) => block.type)).toEqual(["setup", "delay", "landing"]);
		expect(lanes.subLanes).toHaveLength(1);
		expect(lanes.subLanes[0].blocks.map((block) => block.label)).toEqual(["one.ogg", "two.ogg"]);
		expect(lanes.fafConnectors).toHaveLength(2);
	});
});
