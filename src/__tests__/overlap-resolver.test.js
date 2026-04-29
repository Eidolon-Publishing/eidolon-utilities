import { beforeEach, describe, expect, it } from "vitest";
import ClipperLib from "clipper-lib";
import { findOverlappingRegions, resolveOverlaps } from "../../scripts/region-shapes/core/overlap-resolver.js";
import { bboxesOverlap, regionShapesBBox } from "../../scripts/region-shapes/core/region-shape-bounds.js";

function rect(x, y, width, height, opts = {}) {
	return { type: "rectangle", x, y, width, height, rotation: opts.rotation ?? 0, hole: opts.hole ?? false };
}

function region(id, shapes) {
	return { id, shapes };
}

beforeEach(() => {
	globalThis.foundry = {
		utils: {
			deepClone: (value) => JSON.parse(JSON.stringify(value)),
		},
	};
});

describe("regionShapesBBox", () => {
	it("builds bounds for non-hole shapes and ignores holes", () => {
		const bbox = regionShapesBBox([rect(10, 20, 30, 40), rect(-100, -100, 20, 20, { hole: true })]);

		expect(bbox).toEqual({ minX: 10, minY: 20, maxX: 40, maxY: 60 });
	});

	it("detects overlapping bounds", () => {
		expect(bboxesOverlap({ minX: 0, minY: 0, maxX: 50, maxY: 50 }, { minX: 25, minY: 25, maxX: 75, maxY: 75 })).toBe(true);
		expect(bboxesOverlap({ minX: 0, minY: 0, maxX: 50, maxY: 50 }, { minX: 50, minY: 0, maxX: 100, maxY: 50 })).toBe(false);
	});
});

describe("findOverlappingRegions", () => {
	it("returns only regions with meaningful shape intersections", () => {
		const first = region("first", [rect(0, 0, 100, 100)]);
		const second = region("second", [rect(75, 0, 100, 100)]);
		const separate = region("separate", [rect(300, 0, 100, 100)]);

		expect(findOverlappingRegions([first, second, separate], ClipperLib)).toEqual([first, second]);
	});

	it("does not count a shared edge as overlap", () => {
		const first = region("first", [rect(0, 0, 100, 100)]);
		const second = region("second", [rect(100, 0, 100, 100)]);

		expect(findOverlappingRegions([first, second], ClipperLib)).toEqual([]);
	});
});

describe("resolveOverlaps", () => {
	it("subtracts higher-priority coverage from lower-priority regions", () => {
		const high = region("high", [rect(0, 0, 100, 100)]);
		const low = region("low", [rect(50, 0, 100, 100)]);

		const changes = resolveOverlaps([high, low], ClipperLib);

		expect(changes).toHaveLength(1);
		expect(changes[0].region).toBe(low);
		expect(changes[0].newShapes).toHaveLength(1);
		expect(changes[0].newShapes[0]).toMatchObject({ type: "polygon", hole: false });
		const xs = changes[0].newShapes[0].points.filter((_, index) => index % 2 === 0);
		expect(Math.min(...xs)).toBe(100);
	});

	it("preserves original hole shapes when resolving a lower-priority region", () => {
		const high = region("high", [rect(0, 0, 100, 100)]);
		const originalHole = rect(120, 20, 10, 10, { hole: true });
		const low = region("low", [rect(50, 0, 100, 100), originalHole]);

		const [change] = resolveOverlaps([high, low], ClipperLib);
		const preservedHole = change.newShapes.find((shape) => shape.hole);

		expect(preservedHole).toEqual(originalHole);
		expect(preservedHole).not.toBe(originalHole);
	});
});
