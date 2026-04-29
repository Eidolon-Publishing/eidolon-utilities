import { describe, expect, it } from "vitest";
import { computeSegmentGraph } from "../../scripts/cinematic/model/cinematic-segment-graph-layout.js";

function makeState() {
	return {
		entry: "intro",
		segments: {
			intro: {
				timeline: [{ delay: 500 }],
				next: "middle"
			},
			middle: {
				gate: { event: "tile-click" },
				timeline: [{ duration: 1250, tweens: [] }],
				next: { scene: "scene-b", segment: "outro" }
			},
			outro: {
				timeline: []
			},
			orphan: {
				timeline: [{ delay: 250 }]
			}
		}
	};
}

describe("cinematic segment graph layout model", () => {
	it("walks entry graph, appends orphans, and labels durations", () => {
		const graph = computeSegmentGraph(makeState(), "middle");

		expect(graph.nodes.map((node) => node.name)).toEqual(["intro", "middle", "outro", "orphan"]);
		expect(graph.nodes[0]).toMatchObject({
			name: "intro",
			durationMs: 500,
			durationLabel: "500ms",
			isEntry: true,
			isActive: false,
			isOrphan: false,
		});
		expect(graph.nodes[1]).toMatchObject({
			name: "middle",
			durationMs: 1250,
			durationLabel: "1.3s",
			isActive: true,
			hasGate: true,
			gateEvent: "tile-click",
		});
		expect(graph.nodes[3]).toMatchObject({ name: "orphan", isOrphan: true });
		expect(graph.totalWidthPx).toBeGreaterThan(0);
	});

	it("builds edges including gate labels and cross-scene markers", () => {
		const graph = computeSegmentGraph(makeState(), "intro");

		expect(graph.edges).toHaveLength(2);
		expect(graph.edges[0]).toMatchObject({
			fromName: "intro",
			toName: "middle",
			gateLabel: "tile-click",
			isCrossScene: false,
		});
		expect(graph.edges[1]).toMatchObject({
			fromName: "middle",
			toName: "outro",
			isCrossScene: "scene-b",
		});
	});

	it("returns empty geometry for an empty segment map", () => {
		expect(computeSegmentGraph({ entry: "main", segments: {} }, "main")).toEqual({
			nodes: [],
			edges: [],
			totalWidthPx: 0,
		});
	});
});
