import { describe, expect, it } from "vitest";

import {
	createShapeDropPlan,
	parseShapeDragPayload,
	serializeShapeDragPayload,
	SHAPE_DRAG_MIME_TYPE
} from "../../scripts/region-shapes/core/shape-drag-drop-plan.js";

const clone = (value) => JSON.parse(JSON.stringify(value));

describe("shape drag drop plan", () => {
	it("serializes and parses the Foundry region shape drag payload", () => {
		const raw = serializeShapeDragPayload({
			shape: { type: "polygon", points: [0, 0] },
			sourceRegionUuid: "Scene.a.Region.source",
			sourceIndex: 2
		});

		expect(SHAPE_DRAG_MIME_TYPE).toBe("application/x-foundry-region-shape");
		expect(parseShapeDragPayload(raw)).toEqual({
			shape: { type: "polygon", points: [0, 0] },
			sourceRegionUuid: "Scene.a.Region.source",
			sourceIndex: 2
		});
	});

	it("rejects malformed drag payloads", () => {
		expect(parseShapeDragPayload("")).toBeNull();
		expect(parseShapeDragPayload("{not json")).toBeNull();
		expect(parseShapeDragPayload(JSON.stringify({ shape: null }))).toBeNull();
	});

	it("returns no plan for same-region no-op drops", () => {
		const payload = { shape: { id: "a" }, sourceRegionUuid: "region", sourceIndex: 1 };
		const targetShapes = [{ id: "a" }, { id: "b" }, { id: "c" }];

		expect(createShapeDropPlan({
			payload,
			targetRegionUuid: "region",
			targetShapes,
			insertIndex: 1,
			isMove: false,
			clone
		})).toBeNull();
		expect(createShapeDropPlan({
			payload,
			targetRegionUuid: "region",
			targetShapes,
			insertIndex: 2,
			isMove: false,
			clone
		})).toBeNull();
	});

	it("reorders same-region shapes with source-index adjustment", () => {
		const payload = { shape: { id: "a" }, sourceRegionUuid: "region", sourceIndex: 0 };
		const plan = createShapeDropPlan({
			payload,
			targetRegionUuid: "region",
			targetShapes: [{ id: "a" }, { id: "b" }, { id: "c" }],
			insertIndex: 3,
			isMove: false,
			clone
		});

		expect(plan).toEqual({
			targetShapes: [{ id: "b" }, { id: "c" }, { id: "a" }],
			sourceRemoval: null
		});
	});

	it("copies cross-region shapes without source removal", () => {
		const plan = createShapeDropPlan({
			payload: { shape: { id: "x" }, sourceRegionUuid: "source", sourceIndex: 0 },
			targetRegionUuid: "target",
			targetShapes: [{ id: "a" }, { id: "b" }],
			insertIndex: 1,
			isMove: false,
			clone
		});

		expect(plan).toEqual({
			targetShapes: [{ id: "a" }, { id: "x" }, { id: "b" }],
			sourceRemoval: null
		});
	});

	it("moves cross-region shapes with explicit source removal metadata", () => {
		const plan = createShapeDropPlan({
			payload: { shape: { id: "x" }, sourceRegionUuid: "source", sourceIndex: 2 },
			targetRegionUuid: "target",
			targetShapes: [{ id: "a" }],
			insertIndex: -1,
			isMove: true,
			clone
		});

		expect(plan).toEqual({
			targetShapes: [{ id: "a" }, { id: "x" }],
			sourceRemoval: { sourceRegionUuid: "source", sourceIndex: 2 }
		});
	});
});
