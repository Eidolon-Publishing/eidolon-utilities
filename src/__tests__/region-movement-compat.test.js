import { describe, expect, it, vi } from "vitest";
import { installRegionMovementGeometryCompatibility } from "../../scripts/common/foundry/region-movement-compat.js";

function fixture(version = "14.367") {
	class Region {
		cache;
		builds = 0;
		get polygonTree() { return this.cache ??= (++this.builds, { testPoint: () => true }); }
		segmentizeMovementPath(waypoints, samples, ...args) {
			if (waypoints.length < 2 || !samples.length) return [];
			return { inside: this.cache.testPoint(), waypoints, samples, args, region: this };
		}
	}
	const logger = { warn: vi.fn(), info: vi.fn() };
	const install = () => installRegionMovementGeometryCompatibility({ version, regionClass: Region, logger });
	return { Region, logger, install };
}
const path = [{ x: 0, y: 0, elevation: 0 }, { x: 10, y: 10, elevation: 0, teleport: true }];
const samples = [{ x: 0, y: 0 }];

describe("14.367 Region movement geometry compatibility", () => {
	it("initializes cold geometry before a single segmentation with unchanged receiver and arguments", () => {
		const { Region, install } = fixture();
		expect(() => new Region().segmentizeMovementPath(path, samples)).toThrow(TypeError);
		install();
		const region = new Region(), extra = {};
		const result = region.segmentizeMovementPath(path, samples, 0.75, extra);
		expect(result).toEqual({ inside: true, waypoints: path, samples, args: [0.75, extra], region });
		expect(result.waypoints).toBe(path);
		expect(result.samples).toBe(samples);
		expect(region.builds).toBe(1);
	});
	it("respects core cache reuse and invalidation after Region edits", () => {
		const { Region, install } = fixture(); install(); const region = new Region();
		region.segmentizeMovementPath(path, samples); region.segmentizeMovementPath(path, samples);
		expect(region.builds).toBe(1);
		region.cache = undefined;
		region.segmentizeMovementPath(path, samples);
		expect(region.builds).toBe(2);
	});
	it.each(["12.331", "13.351", "14.366", "14.368", "15.400", undefined])("leaves unqualified runtime %s untouched", version => {
		const { Region, logger } = fixture(), original = Region.prototype.segmentizeMovementPath;
		expect(installRegionMovementGeometryCompatibility({ version, regionClass: Region, logger })).toBe(false);
		expect(Region.prototype.segmentizeMovementPath).toBe(original);
	});
	it("installs only once", () => {
		const { Region, logger, install } = fixture(); install();
		const wrapper = Region.prototype.segmentizeMovementPath; install();
		expect(Region.prototype.segmentizeMovementPath).toBe(wrapper);
		expect(logger.info).toHaveBeenCalledTimes(1);
	});
	it("preserves no-op paths without building geometry", () => {
		const { Region, install } = fixture(); install(); const region = new Region();
		expect(region.segmentizeMovementPath([], samples)).toEqual([]);
		expect(region.segmentizeMovementPath(path, [])).toEqual([]);
		expect(region.builds).toBe(0);
	});
	it("reports a missing core contract without changing it", () => {
		class Region { segmentizeMovementPath() {} }
		const original = Region.prototype.segmentizeMovementPath, logger = { warn: vi.fn() };
		expect(installRegionMovementGeometryCompatibility({ version: "14.367", regionClass: Region, logger })).toBe(false);
		expect(Region.prototype.segmentizeMovementPath).toBe(original);
		expect(logger.warn).toHaveBeenCalledOnce();
	});
	it("does not catch or retry core failures", () => {
		const { Region, install } = fixture(), error = new Error("invalid movement");
		const original = vi.fn(() => { throw error; }); Region.prototype.segmentizeMovementPath = original;
		install(); const region = new Region();
		expect(() => region.segmentizeMovementPath(path, samples)).toThrow(error);
		expect(original).toHaveBeenCalledTimes(1);
	});
});
