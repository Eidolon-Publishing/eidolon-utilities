import { beforeEach, describe, expect, it, vi } from "vitest";
import {
	applyAllSegmentLandingStates,
	getSegmentOrder,
	resolveSavedSegmentProgress
} from "../../scripts/cinematic/controllers/cinematic-segment-controller.js";

function makeTargets() {
	return new Map([
		["tag:tile", {
			kind: "placeable",
			doc: {
				documentName: "Tile",
				parent: {},
				updateSource: vi.fn(),
				_source: {}
			},
			placeable: { scene: {}, refresh: vi.fn() }
		}]
	]);
}

describe("cinematic segment controller", () => {
	beforeEach(() => {
		globalThis.canvas = {
			perception: {
				update: vi.fn()
			}
		};
		vi.spyOn(console, "warn").mockImplementation(() => {});
	});

	it("walks segment next edges and stops at cycles", () => {
		const data = {
			entry: "a",
			segments: {
				a: { next: "b" },
				b: { next: "c" },
				c: { next: "b" }
			}
		};

		expect(getSegmentOrder(data)).toEqual(["a", "b", "c"]);
	});

	it("resolves saved progress into a start index and completed set", () => {
		const result = resolveSavedSegmentProgress(["intro", "main", "outro"], {
			currentSegment: "main",
			completedSegments: ["intro"]
		});

		expect(result.startIdx).toBe(1);
		expect([...result.completedSegments]).toEqual(["intro"]);
	});

	it("applies cinematic and segment landing states in graph order", () => {
		const targets = makeTargets();
		const doc = targets.get("tag:tile").doc;
		const data = {
			entry: "a",
			setup: { "tag:tile": { alpha: 0 } },
			landing: { "tag:tile": { x: 10 } },
			segments: {
				a: {
					setup: { "tag:tile": { y: 1 } },
					landing: { "tag:tile": { y: 2 } },
					next: "b"
				},
				b: {
					landing: { "tag:tile": { alpha: 1 } }
				}
			}
		};

		applyAllSegmentLandingStates(data, targets);

		expect(doc.updateSource.mock.calls).toEqual([
			[{ alpha: 0 }],
			[{ y: 1 }],
			[{ y: 2 }],
			[{ alpha: 1 }],
			[{ x: 10 }]
		]);
		expect(canvas.perception.update).toHaveBeenCalledWith({
			refreshLighting: true,
			refreshVision: true
		});
	});
});
