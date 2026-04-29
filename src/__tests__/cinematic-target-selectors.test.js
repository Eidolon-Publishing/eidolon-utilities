import { describe, expect, it } from "vitest";
import {
	collectTargetSelectors,
	gatherAllStateMaps
} from "../../scripts/cinematic/model/cinematic-target-selectors.js";

describe("cinematic target selector model", () => {
	it("collects selectors from v5 segment cinematics", () => {
		const data = {
			setup: { "tag:intro": { alpha: 0 } },
			landing: { "tag:outro": { alpha: 1 } },
			segments: {
				main: {
					setup: { "tag:segment-setup": { hidden: false } },
					landing: { "tag:segment-landing": { hidden: true } },
					gate: { event: "tile-click", target: "tag:gate" },
					timeline: [
						{ delay: 100 },
						{
							before: { "tag:before": { alpha: 0.5 } },
							after: { "tag:after": { alpha: 1 } },
							tweens: [{ target: "tag:tween", attribute: "alpha", value: 1 }]
						},
						{
							parallel: {
								branches: [
									[{ before: { "tag:branch-a": { x: 1 } } }],
									[{ tweens: [{ target: "tag:branch-tween", attribute: "y", value: 2 }] }]
								]
							}
						}
					]
				}
			}
		};

		expect([...collectTargetSelectors(data)]).toEqual([
			"tag:intro",
			"tag:outro",
			"tag:segment-setup",
			"tag:segment-landing",
			"tag:before",
			"tag:after",
			"tag:tween",
			"tag:branch-a",
			"tag:branch-tween",
			"tag:gate"
		]);
	});

	it("gathers state maps and tween snapshot scope from nested entries", () => {
		const data = {
			setup: { "tag:door": { alpha: 0, hidden: true } },
			landing: { "tag:door": { alpha: 1 } },
			segments: {
				main: {
					setup: { "tag:light": { "config.alpha": 0.2 } },
					timeline: [
						{
							before: { "tag:door": { x: 10 } },
							after: { "tag:door": { hidden: false } },
							tweens: [
								{ target: "tag:door", attribute: "y", value: 20 },
								{ target: "tag:tile", attribute: "texture.src", value: "maps/night.webp" }
							]
						},
						{
							parallel: {
								branches: [
									[{ after: { "tag:light": { hidden: true } } }],
									[{ tweens: [{ target: "tag:token", attribute: "alpha", value: 0.5 }] }]
								]
							}
						}
					]
				}
			}
		};

		expect(gatherAllStateMaps(data)).toEqual({
			"tag:door": {
				alpha: 1,
				hidden: false,
				x: 10,
				y: "__snapshot__"
			},
			"tag:light": {
				"config.alpha": 0.2,
				hidden: true
			},
			"tag:tile": {
				"texture.src": "__snapshot__"
			},
			"tag:token": {
				alpha: "__snapshot__"
			}
		});
	});

	it("supports legacy flat cinematic timelines", () => {
		const data = {
			setup: { "tag:start": { alpha: 0 } },
			timeline: [
				{ before: { "tag:before": { alpha: 0.5 } } },
				{ emit: "done" },
				{ tweens: [{ target: "tag:tween", attribute: "alpha", value: 1 }] }
			]
		};

		expect([...collectTargetSelectors(data)]).toEqual(["tag:start", "tag:before", "tag:tween"]);
		expect(gatherAllStateMaps(data)).toEqual({
			"tag:start": { alpha: 0 },
			"tag:before": { alpha: 0.5 },
			"tag:tween": { alpha: "__snapshot__" }
		});
	});
});
