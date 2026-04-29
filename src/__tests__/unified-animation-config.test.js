import { describe, expect, it } from "vitest";
import {
	migrateIdleTweenToAlways,
	readUnifiedConfig
} from "../../scripts/tile-interactions/model/unified-animation-config.js";

function fakeDoc(flags) {
	return {
		getFlag: (_moduleId, key) => flags[key]
	};
}

describe("unified animation config migration", () => {
	it("prefers the unified tile animation flag", () => {
		const unified = { always: [{ name: "embers" }], idle: [], hover: [], click: [] };
		expect(readUnifiedConfig(fakeDoc({ "tile-animations": unified }))).toBe(unified);
	});

	it("migrates legacy idle tween entries to always effects", () => {
		expect(migrateIdleTweenToAlways({
			type: "tile-tint",
			fromColor: "#fff",
			toColor: "#f80",
			mode: "oklch",
			period: 500,
			easing: "linear"
		})).toEqual({
			name: "tween-tint",
			fromColor: "#fff",
			toColor: "#f80",
			mode: "oklch",
			period: 500,
			easing: "linear"
		});

		expect(readUnifiedConfig(fakeDoc({
			"idle-animation": {
				type: "tile-prop",
				attribute: "alpha",
				from: 0.5,
				to: 1,
				period: 300,
				easing: "easeOut"
			}
		}))).toMatchObject({
			always: [{ name: "tween-prop", attribute: "alpha", from: 0.5, to: 1 }]
		});
	});

	it("migrates legacy interaction hover and click config", () => {
		expect(readUnifiedConfig(fakeDoc({
			"tile-interactions": {
				hover: {
					idle: [{ name: "float" }],
					enter: [{ name: "scale" }]
				},
				click: [{ type: "tile-scale" }]
			}
		}))).toEqual({
			always: [],
			idle: [{ name: "float" }],
			hover: [{ name: "scale" }],
			click: [{ type: "tile-scale" }]
		});
	});

	it("returns null for documents without usable animation data", () => {
		expect(readUnifiedConfig(fakeDoc({}))).toBeNull();
	});
});
