import { describe, expect, it, vi } from "vitest";
import {
	adaptResolvedCinematicTarget,
	resolveAllTargets
} from "../../scripts/cinematic/controllers/cinematic-target-resolution-controller.js";

describe("cinematic target resolution controller", () => {
	it("adapts particles, multi-placeable, and single-placeable resolver results", () => {
		const target = {};
		const placeables = [{ placeable: { id: "p1" }, doc: { uuid: "u1" } }];

		expect(adaptResolvedCinematicTarget({ kind: "particles", target })).toEqual({ kind: "particles", target });
		expect(adaptResolvedCinematicTarget({ kind: "multi-placeable", placeables })).toEqual({ kind: "multi-placeable", placeables });
		expect(adaptResolvedCinematicTarget({ kind: "placeable", placeables })).toEqual({
			kind: "placeable",
			placeable: placeables[0].placeable,
			doc: placeables[0].doc
		});
		expect(adaptResolvedCinematicTarget(null)).toBe(null);
		expect(adaptResolvedCinematicTarget({ kind: "placeable", placeables: [] })).toBe(null);
	});

	it("resolves collected selectors and reports unresolved selectors", () => {
		const logger = { warn: vi.fn() };
		const resolve = vi.fn((selector) => {
			if (selector === "tag:known") {
				return { kind: "placeable", placeables: [{ placeable: {}, doc: { uuid: "Scene.a.Tile.b" } }] };
			}
			if (selector === "$particles") return { kind: "particles", target: {} };
			return null;
		});

		const result = resolveAllTargets({}, {
			collectSelectors: () => ["tag:known", "tag:missing", "$particles"],
			resolve,
			logger,
			moduleId: "test-module"
		});

		expect([...result.targets.keys()]).toEqual(["tag:known", "$particles"]);
		expect(result.unresolved).toEqual(["tag:missing"]);
		expect(logger.warn).toHaveBeenCalledWith("[test-module] Cinematic: 1 unresolved target(s): tag:missing");
	});
});
