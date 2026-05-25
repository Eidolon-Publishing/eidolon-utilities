import { describe, expect, it, vi } from "vitest";

import {
	getRegionalSightWallConfig,
	isRegionalSightWallConfigured,
	normalizeRegionUuids,
	touchesRegionalSightWallState
} from "../../scripts/regional-sight-walls/core/flag-utils.js";
import { isTokenInsideAnyRegion, isTokenInsideRegion } from "../../scripts/regional-sight-walls/core/region-membership.js";
import {
	getRegionalSightWallRuntimeConfig,
	isSightPolygon,
	patchRegionalSightWalls,
	patchLevelsRegionalSightWalls,
	resolveViewerTokenFromLevelsOptions,
	resolveViewerTokenFromPolygon,
	resolveWallDocumentFromEdge,
	shouldIgnoreRegionalSightWallForLevels,
	shouldIncludeRegionalSightWallEdge
} from "../../scripts/regional-sight-walls/core/runtime.js";

describe("regional sight wall flag utilities", () => {
	it("normalizes region UUID lists from arrays and comma-separated strings", () => {
		expect(normalizeRegionUuids([" a ", "", "b", "a"])).toEqual(["a", "b"]);
		expect(normalizeRegionUuids("a, b,,a")).toEqual(["a", "b"]);
	});

	it("throws on nested form values instead of silently repairing them", () => {
		expect(() => normalizeRegionUuids(["", ["Scene.a.Region.r1", "Scene.a.Region.r2"]])).toThrow(
			"Regional sight wall regionUuids must be a flat string array."
		);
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

	it("resolves viewer tokens from Levels sight collision options", () => {
		const token = { document: { id: "token-a" } };

		expect(resolveViewerTokenFromLevelsOptions({ source: token })).toBe(token);
		expect(resolveViewerTokenFromLevelsOptions({ source: { object: token } })).toBe(token);
		expect(resolveViewerTokenFromLevelsOptions({ sourcePolygon: { config: { source: { object: token } } } })).toBe(token);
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

	it("fails closed without throwing when runtime sees malformed regional sight wall data", () => {
		const wallDoc = {
			id: "wall-a",
			getFlag: () => ({ enabled: true, regionUuids: ["", ["Scene.a.Region.r1"]] }),
		};
		const edge = { object: { document: wallDoc } };
		globalThis.ui = { notifications: { error: vi.fn() } };

		expect(getRegionalSightWallRuntimeConfig(wallDoc)).toBe(null);
		expect(shouldIncludeRegionalSightWallEdge({
			polygon: { config: { type: "sight", source: { object: { document: { id: "token-a" } } } } },
			edge,
		})).toBe(true);
		expect(shouldIgnoreRegionalSightWallForLevels({
			wall: { document: wallDoc },
			collisionType: 0,
			options: { source: { document: { id: "token-a" } } },
		})).toBe(false);

		delete globalThis.ui;
	});

	it("makes Levels ignore configured regional sight walls when the viewer is outside configured regions", () => {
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

		const result = shouldIgnoreRegionalSightWallForLevels({
			wall: { document: wallDoc },
			collisionType: 0,
			options: { source: token },
			fromUuidSyncFn: () => region,
			cache: new WeakMap(),
		});

		expect(result).toBe(true);
	});

	it("keeps Levels configured regional sight walls when the viewer is inside configured regions", () => {
		const scene = {};
		const token = { x: 0, y: 0, w: 10, h: 10, document: { id: "token-a", parent: scene, elevation: 0 } };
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

		const result = shouldIgnoreRegionalSightWallForLevels({
			wall: { document: wallDoc },
			collisionType: 0,
			options: { source: { object: token } },
			fromUuidSyncFn: () => region,
			cache: new WeakMap(),
		});

		expect(result).toBe(false);
	});

	it("does not apply Levels regional sight logic to non-sight collisions", () => {
		const wallDoc = {
			id: "wall-a",
			getFlag: () => ({ enabled: true, regionUuids: ["Scene.a.Region.r1"] }),
		};

		expect(shouldIgnoreRegionalSightWallForLevels({
			wall: { document: wallDoc },
			collisionType: 1,
		})).toBe(false);
	});

	it("patches Levels sight collision wall ignore checks", () => {
		const originalShouldIgnoreWall = vi.fn(() => false);
		const handler = { shouldIgnoreWall: originalShouldIgnoreWall };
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
		globalThis.CONFIG = {
			Levels: {
				handlers: {
					SightHandler: handler,
				},
			},
		};
		globalThis.fromUuidSync = vi.fn(() => region);

		expect(patchLevelsRegionalSightWalls()).toBe(true);
		expect(handler.shouldIgnoreWall({ document: wallDoc }, 0, { source: token }, { object: { document: wallDoc } })).toBe(true);
		expect(originalShouldIgnoreWall).toHaveBeenCalled();

		delete globalThis.CONFIG;
		delete globalThis.fromUuidSync;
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
