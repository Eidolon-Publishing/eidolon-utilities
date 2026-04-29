import { describe, expect, it, vi } from "vitest";
import {
	buildAnimatorConfig,
	startHoverAnimator,
	stopHoverAnimator
} from "../../scripts/tile-interactions/controllers/hover-animation-controller.js";

describe("hover animation controller", () => {
	it("builds animator config with idle/hover fallbacks", () => {
		expect(buildAnimatorConfig({
			always: [{ name: "embers" }],
			idle: [],
			hover: null
		})).toEqual({
			always: [{ name: "embers" }],
			idle: ["none"],
			hover: ["none"]
		});
	});

	it("starts and stops hover animators in the active map", () => {
		const detach = vi.fn();
		const start = vi.fn();
		class FakeAnimator {
			constructor(placeable, config) {
				this.placeable = placeable;
				this.config = config;
				this.detach = detach;
				this.start = start;
			}
		}
		const animators = new Map();

		const animator = startHoverAnimator(
			"placeable-a",
			{ id: "object" },
			{ idle: [{ name: "float" }], hover: [{ name: "scale" }] },
			animators,
			{ AnimatorClass: FakeAnimator }
		);

		expect(animators.get("placeable-a")).toBe(animator);
		expect(start).toHaveBeenCalledWith("idle");
		expect(stopHoverAnimator("placeable-a", animators)).toBe(true);
		expect(detach).toHaveBeenCalledOnce();
		expect(animators.has("placeable-a")).toBe(false);
	});
});
