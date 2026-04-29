import { describe, expect, it } from "vitest";
import { listBehaviourNames } from "../../scripts/cinematic/tile-animator.js";

describe("built-in cinematic behaviours", () => {
	it("registers the default behaviour catalogue through tile-animator side effects", () => {
		expect(listBehaviourNames()).toEqual(expect.arrayContaining([
			"float",
			"pulse",
			"scale",
			"glow",
			"wobble",
			"colorCycle",
			"spin",
			"bounce",
			"borderTrace",
			"shimmer",
			"breathe",
			"tiltFollow",
			"slideReveal",
			"embers",
			"runeGlow",
			"ripple",
			"frostEdge",
			"shadowLift",
			"none",
			"tween-prop",
			"tween-tint",
			"tween-scale"
		]));
	});
});
