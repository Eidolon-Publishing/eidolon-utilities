import { describe, expect, it, vi } from "vitest";

import {
	getRegionalSightWallConfig,
	isRegionalSightWallConfigured,
	normalizeRegionUuids,
	touchesRegionalSightWallState
} from "../../scripts/regional-sight-walls/core/flag-utils.js";
import { isTokenInsideAnyRegion, isTokenInsideRegion } from "../../scripts/regional-sight-walls/core/region-membership.js";
import {
	isSightPolygon,
	patchRegionalSightWalls,
	resolveViewerTokenFromPolygon,
	resolveWallDocumentFromEdge,
	shouldIncludeRegionalSightWallEdge
} from "../../scripts/regional-sight-walls/core/runtime.js";

describe("regional sight wall flag utilities", () => {
	it("normalizes region UUID lists from arrays and comma-separated strings", () => {
		expect(normalizeRegionUuids([" a ", "", "b", "a"])).toEqual(["a", "b"]);
		expect(normalizeRegionUuids("a, b,,a")).toEqual(["a", "b"]);
	});

	it("reads normalized wall config", () => {
		const wallDoc = {
			getFlag: () => ({ enabled: true, regionUuids: "Scene.a.Region.r1, Scene.a.Region.r2" })
		};

		expect(getRegionalSightWallConfig(wallDoc)).toEqual({
			enabled: true,
			regionUuids: ["Scene.a.Region.r1", "Scene.a.Region.r2"],
		});
		expect(isRegionalSightWallConfigured(wallDoc)).toBe(true);
	});

	it("treats enabled walls with empty region lists as unconfigured", () => {
		expect(isRegionalSightWallConfigured({ getFlag: () => ({ enabled: true, regionUuids: [] }) })).toBe(false);
	});

	it("detects wall changes that affect regional sight", () => {
		globalThis.foundry = { utils: { hasProperty: vi.fn((obj, path) => path in obj) } };

		expect(touchesRegionalSightWallState({ sight: 20 })).toBe(true);
		expect(touchesRegionalSightWallState({ "flags.eidolon-utilities.regionalSightWall": { enabled: true } })).toBe(true);
		expect(touchesRegionalSightWallState({ light: 20 })).toBe(false);

		delete globalThis.foundry;
	});
});

describe("regional sight wall region membership", () => {
	it("uses token.testInsideRegion when available", () => {
		const scene = {};
		const region = { parent: scene, object: { id: "region-object" } };
		const token = {
			x: 10,
			y: 20,
			document: { parent: scene, elevation: 0 },
			testInsideRegion: vi.fn(() => true),
		};

		expect(isTokenInsideRegion(token, region)).toBe(true);
		expect(token.testInsideRegion).toHaveBeenCalledWith(region.object, { x: 10, y: 20, elevation: 0 });
	});

	it("falls back to region polygonTree center checks", () => {
		const scene = {};
		const token = {
			x: 10,
			y: 20,
			w: 50,
			h: 30,
			document: { parent: scene, elevation: 5 },
		};
		const region = {
			parent: scene,
			object: {
				bottom: 0,
				top: 10,
				polygonTree: { testPoint: vi.fn((point) => point.x === 35 && point.y === 35) },
			}
		};

		expect(isTokenInsideRegion(token, region)).toBe(true);
	});

	it("checks a UUID list with position-aware cache support", () => {
		const token = { x: 0, y: 0 };
		const region = {
			object: {
				polygonTree: { testPoint: () => true },
			}
		};
		const fromUuidSyncFn = vi.fn(() => region);
		const cache = new WeakMap();

		expect(isTokenInsideAnyRegion(token, ["Scene.a.Region.r1"], { fromUuidSyncFn, cache })).toBe(true);
		expect(isTokenInsideAnyRegion(token, ["Scene.a.Region.r1"], { fromUuidSyncFn, cache })).toBe(true);
		expect(fromUuidSyncFn).toHaveBeenCalledTimes(1);

		token.x = 100;
		expect(isTokenInsideAnyRegion(token, ["Scene.a.Region.r1"], { fromUuidSyncFn, cache })).toBe(true);
		expect(fromUuidSyncFn).toHaveBeenCalledTimes(2);
	});
});

describe("regional sight wall runtime", () => {
	it("resolves viewer tokens from polygon source config", () => {
		const token = { document: { id: "token-a" } };

		expect(resolveViewerTokenFromPolygon({ config: { source: { object: token } } })).toBe(token);
		expect(resolveViewerTokenFromPolygon({ source: { object: token } })).toBe(token);
	});

	it("resolves wall documents from edge objects", () => {
		const document = { id: "wall-a" };

		expect(resolveWallDocumentFromEdge({ object: { document } })).toBe(document);
		expect(resolveWallDocumentFromEdge({ document })).toBe(document);
	});

	it("identifies sight polygon tests conservatively", () => {
		expect(isSightPolygon({ config: { type: "sight" } })).toBe(true);
		expect(isSightPolygon({ config: { type: "light" } }, { sight: {} })).toBe(false);
		expect(isSightPolygon({ config: {} }, { sight: {} })).toBe(true);
		expect(isSightPolygon({ config: {} }, { light: {}, sight: {} })).toBe(false);
		expect(isSightPolygon({ config: {} }, {
			light: { mode: 0, priority: 0 },
			sight: { mode: 2, priority: 20 }
		})).toBe(true);
		expect(isSightPolygon({ config: {} }, {
			light: { mode: 1, priority: 20 },
			sight: { mode: 2, priority: 20 }
		})).toBe(false);
	});

	it("keeps unconfigured walls in Foundry's original inclusion result", () => {
		const result = shouldIncludeRegionalSightWallEdge({
			polygon: { config: { type: "sight" } },
			edge: { object: { document: { flags: {} } } },
			coreIncluded: true,
		});

		expect(result).toBe(true);
	});

	it("includes configured sight walls only when the viewer is in a configured region", () => {
		const scene = {};
		const token = {
			x: 0,
			y: 0,
			w: 10,
			h: 10,
			document: { id: "token-a", parent: scene, elevation: 0 },
		};
		const wallDoc = {
			id: "wall-a",
			getFlag: () => ({ enabled: true, regionUuids: ["Scene.a.Region.r1"] }),
		};
		const region = {
			parent: scene,
			object: {
				polygonTree: { testPoint: () => true },
			}
		};

		const result = shouldIncludeRegionalSightWallEdge({
			polygon: { config: { type: "sight", source: { object: token } } },
			edge: { object: { document: wallDoc } },
			fromUuidSyncFn: () => region,
			cache: new WeakMap(),
		});

		expect(result).toBe(true);
	});

	it("excludes configured sight walls when the viewer is outside configured regions", () => {
		const token = { x: 0, y: 0, w: 10, h: 10, document: { id: "token-a", elevation: 0 } };
		const wallDoc = {
			id: "wall-a",
			getFlag: () => ({ enabled: true, regionUuids: ["Scene.a.Region.r1"] }),
		};
		const region = {
			object: {
				polygonTree: { testPoint: () => false },
			}
		};

		const result = shouldIncludeRegionalSightWallEdge({
			polygon: { config: { type: "sight", source: { object: token } } },
			edge: { object: { document: wallDoc } },
			fromUuidSyncFn: () => region,
			cache: new WeakMap(),
		});

		expect(result).toBe(false);
	});

	it("patches ClockwiseSweepPolygon edge inclusion", () => {
		class ClockwiseSweepPolygon {
			_testEdgeInclusion() {
				return true;
			}
		}
		globalThis.foundry = { canvas: { geometry: { ClockwiseSweepPolygon } } };

		expect(patchRegionalSightWalls()).toBe(true);
		const polygon = new ClockwiseSweepPolygon();
		polygon.config = { type: "sight" };
		const result = polygon._testEdgeInclusion({ object: { document: { flags: {} } } }, { sight: {} });

		expect(result).toBe(true);

		delete globalThis.foundry;
	});

	it("patches the v12 sight polygon backend", () => {
		class ClockwiseSweepPolygon {
			_testEdgeInclusion() {
				return true;
			}
		}
		globalThis.CONFIG = {
			Canvas: {
				polygonBackends: {
					sight: ClockwiseSweepPolygon,
				},
			},
		};

		expect(patchRegionalSightWalls()).toBe(true);
		const polygon = new ClockwiseSweepPolygon();
		polygon.config = { type: "sight" };
		const result = polygon._testEdgeInclusion({ object: { document: { flags: {} } } }, { sight: {} });

		expect(result).toBe(true);

		delete globalThis.CONFIG;
	});
});
