import { describe, expect, it, vi } from "vitest";
import {
	buildClickParams,
	captureRefGeometry,
	playClickAnimation
} from "../../scripts/tile-interactions/controllers/click-animation-runner.js";

describe("click animation runner", () => {
	it("builds forward and reverse click params", () => {
		expect(buildClickParams("uuid", {
			type: "tile-tint",
			fromColor: "#fff",
			toColor: "#f80",
			mode: "oklch"
		}, true, null)).toEqual({
			uuid: "uuid",
			toColor: "#f80",
			mode: "oklch"
		});

		expect(buildClickParams("uuid", {
			type: "tile-prop",
			attribute: "alpha",
			from: 1,
			to: 0.5
		}, false, null)).toEqual({
			uuid: "uuid",
			attribute: "alpha",
			value: 1
		});
	});

	it("captures tile scale reference geometry", () => {
		expect(captureRefGeometry({
			_source: { width: 100, height: 50, x: 10, y: 20 }
		})).toEqual({
			baseWidth: 100,
			baseHeight: 50,
			centerX: 60,
			centerY: 45
		});
	});

	it("runs bounce animations forward then reverse without commit", async () => {
		const execute = vi.fn(async () => {});
		await playClickAnimation(
			{ uuid: "uuid", _source: {} },
			{ type: "tile-prop", attribute: "alpha", from: 1, to: 0.5, period: 400, easing: "linear" },
			{ getTweenTypeFn: () => ({ execute }) }
		);

		expect(execute).toHaveBeenCalledTimes(2);
		expect(execute.mock.calls[0]).toEqual([
			{ uuid: "uuid", attribute: "alpha", value: 0.5 },
			{ durationMS: 200, easing: "linear", commit: false }
		]);
		expect(execute.mock.calls[1]).toEqual([
			{ uuid: "uuid", attribute: "alpha", value: 1 },
			{ durationMS: 200, easing: "linear", commit: false }
		]);
	});

	it("runs toggle animations with commit and flips toggle state", async () => {
		const execute = vi.fn(async () => {});
		const doc = { uuid: "uuid", _source: {} };
		const toggleStates = new WeakMap();

		await playClickAnimation(
			doc,
			{ type: "tile-prop", mode: "toggle", attribute: "alpha", from: 1, to: 0.5, period: 300 },
			{ toggleStates, getTweenTypeFn: () => ({ execute }) }
		);

		expect(toggleStates.get(doc)).toBe(true);
		expect(execute).toHaveBeenCalledWith(
			{ uuid: "uuid", attribute: "alpha", value: 0.5 },
			{ durationMS: 300, easing: "easeOutCubic", commit: true }
		);
	});
});
