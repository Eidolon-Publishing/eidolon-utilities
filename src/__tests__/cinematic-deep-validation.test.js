import { describe, expect, it, vi } from "vitest";
import { registerTweenType } from "../../scripts/tween/core/registry.js";
import {
	validateCinematicDeep,
	validateCinematicEntries,
	validateCinematicStateMap
} from "../../scripts/cinematic/model/cinematic-deep-validation.js";

registerTweenType({
	type: "validation-test",
	execute: vi.fn(),
	validate: (params) => {
		if (params.required !== true) throw new Error("validation-test requires required=true");
	}
});

describe("cinematic deep validation model", () => {
	it("validates state map shape", () => {
		const diagnostics = [];

		validateCinematicStateMap([], "setup", diagnostics);
		validateCinematicStateMap({ "tag:door": [] }, "landing", diagnostics);

		expect(diagnostics).toEqual([
			{ path: "setup", level: "error", message: "Expected object, got array" },
			{ path: "landing[\"tag:door\"]", level: "error", message: "Expected property overrides object, got array" }
		]);
	});

	it("validates nested entries, tween registration, target resolution, and tween params", () => {
		const targets = new Map([
			["tag:known", { kind: "placeable", doc: { uuid: "Scene.a.Tile.b" }, placeable: {} }]
		]);
		const diagnostics = [];

		validateCinematicEntries([
			{
				parallel: {
					branches: [[
						{ duration: 100, tweens: [{ type: "missing-type" }] },
						{ duration: 100, tweens: [{ type: "validation-test", target: "tag:known", required: false }] },
						{ duration: 100, tweens: [{ type: "validation-test", target: "tag:missing", required: true }] }
					]]
				}
			}
		], "timeline", targets, diagnostics);

		expect(diagnostics).toEqual([
			{ path: "timeline[0].parallel.branches[0][0].tweens[0]", level: "error", message: "Unknown tween type: \"missing-type\"" },
			{ path: "timeline[0].parallel.branches[0][1].tweens[0]", level: "error", message: "validation-test requires required=true" },
			{ path: "timeline[0].parallel.branches[0][2].tweens[0]", level: "warn", message: "Target \"tag:missing\" could not be resolved for compilation" },
			{ path: "timeline[0].parallel.branches[0][2].tweens[0].target", level: "warn", message: "Target \"tag:missing\" is not resolved" }
		]);
	});

	it("validates segment entry, cycles, and missing next edges", () => {
		expect(validateCinematicDeep({
			entry: "main",
			segments: {
				main: { timeline: [], next: "middle" },
				middle: { timeline: [], next: "main" },
				orphan: { timeline: [], next: "missing" }
			}
		})).toEqual([
			{ path: "segments.main.next", level: "error", message: "Cycle detected in segment graph at \"main\"" },
			{ path: "segments.orphan.next", level: "error", message: "Next segment \"missing\" not found" }
		]);
	});

	it("supports legacy flat cinematic validation", () => {
		expect(validateCinematicDeep({
			setup: { "tag:door": null },
			timeline: [{ duration: 100, tweens: [{ target: "tag:door" }] }]
		})).toEqual([
			{ path: "setup[\"tag:door\"]", level: "error", message: "Expected property overrides object, got object" },
			{ path: "timeline[0].tweens[0]", level: "error", message: "Missing 'type' field" }
		]);
	});
});
