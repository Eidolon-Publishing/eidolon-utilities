import { describe, expect, it } from "vitest";
import {
	summarizeClickConfig,
	summarizeEffectConfig
} from "../../scripts/tile-interactions/model/animation-config-view-model.js";

describe("animation config view model", () => {
	it("summarizes effect behavior and tween configs", () => {
		expect(summarizeEffectConfig({ name: "embers" })).toBe("Embers");
		expect(summarizeEffectConfig({ name: "tween-prop", attribute: "alpha", from: 0.5, to: 1, period: 300 }))
			.toBe("Tween alpha 0.5\u21921 (300ms)");
		expect(summarizeEffectConfig({ name: "tween-scale", fromScale: 0.8, toScale: 1.2, period: 500 }))
			.toBe("Tween Scale 80%\u2192120% (500ms)");
	});

	it("summarizes click animation configs", () => {
		expect(summarizeClickConfig({ type: "tile-prop", attribute: "alpha", from: 1, to: 0.5, period: 300 }))
			.toBe("Bounce Alpha (Opacity) 1 \u2192 0.5 (300ms)");
		expect(summarizeClickConfig({ type: "tile-tint", fromColor: "#fff", toColor: "#f80", period: 500, mode: "toggle" }))
			.toBe("Toggle Tint #fff \u2192 #f80 (500ms)");
		expect(summarizeClickConfig({ type: "tile-scale", fromScale: 1, toScale: 1.25, period: 250 }))
			.toBe("Bounce Scale 100% \u2192 125% (250ms)");
	});
});
