import { describe, expect, it, vi } from "vitest";

import { evaluateTokenOcclusionState } from "../../scripts/token-occluders/model/token-occlusion-evaluator.js";

const token = { id: "target", name: "Target" };
const targetPoints = [{ x: 10, y: 10 }, { x: 12, y: 12 }];
const getCenter = vi.fn(() => ({ x: 10, y: 10 }));
const getTestPoints = vi.fn(() => targetPoints);

function makeOptions(overrides = {}) {
	return {
		token,
		canvasReady: true,
		visionSources: [{ x: 0, y: 0, object: { id: "viewer", name: "Viewer" }, active: true }],
		occluderWalls: [{ document: { id: "wall-a" } }],
		getCenter,
		getTestPoints,
		inspectIntersection: vi.fn(() => ({ wallId: "wall-a", blocks: true })),
		...overrides
	};
}

describe("token occlusion evaluator", () => {
	it("short-circuits when canvas is not ready", () => {
		expect(evaluateTokenOcclusionState(makeOptions({ canvasReady: false }))).toEqual({
			occluded: false,
			reason: "canvas-not-ready",
			visionSourceCount: 0,
			wallCount: 0,
			viewers: []
		});
	});

	it("short-circuits when the target token is a vision source", () => {
		const result = evaluateTokenOcclusionState(makeOptions({
			visionSources: [{ x: 0, y: 0, object: { id: "target", name: "Target" }, active: true }]
		}));

		expect(result).toMatchObject({
			occluded: false,
			reason: "token-is-vision-source",
			visionSourceCount: 1,
			wallCount: 0
		});
	});

	it("reports visible when any sample is not blocked for a viewer", () => {
		const inspectIntersection = vi.fn()
			.mockReturnValueOnce({ wallId: "wall-a", blocks: true })
			.mockReturnValueOnce({ wallId: "wall-a", blocks: false });

		const result = evaluateTokenOcclusionState(makeOptions({ inspectIntersection }));

		expect(result).toMatchObject({
			occluded: false,
			reason: "visible-to-at-least-one-viewer",
			visionSourceCount: 1,
			wallCount: 1
		});
		expect(result.viewers[0]).toMatchObject({
			blocked: false,
			visibleSampleIndex: 1,
			visibleSamplePoint: targetPoints[1]
		});
	});

	it("reports occluded when every viewer sample is blocked", () => {
		const inspectIntersection = vi.fn(() => ({ wallId: "wall-a", blocks: true }));

		const result = evaluateTokenOcclusionState(makeOptions({ inspectIntersection }));

		expect(result).toMatchObject({
			occluded: true,
			reason: "blocked-for-all-viewers",
			visionSourceCount: 1,
			wallCount: 1,
			target: { x: 10, y: 10 },
			targetPoints
		});
		expect(result.viewers[0].sampleChecks[0]).toMatchObject({
			sampleIndex: 0,
			blocked: true,
			blockingWallId: "wall-a"
		});
	});
});
