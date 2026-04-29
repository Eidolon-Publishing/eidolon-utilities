import { describe, expect, it } from "vitest";
import {
	readClickSlot,
	readEffectSlot
} from "../../scripts/tile-interactions/controllers/tile-animation-form-reader.js";
import { hasTileAnimationFormData } from "../../scripts/tile-interactions/controllers/tile-animation-section-actions.js";
import { EFFECT_PARAM_DEFS } from "../../scripts/tile-interactions/model/animation-config-schema.js";

function fakeSlot(values) {
	return {
		querySelector: (selector) => values[selector] ?? null
	};
}

describe("tile animation form reader", () => {
	it("reads effect slot values from configured parameter definitions", () => {
		const slot = fakeSlot({
			".ti-effect__type": { value: "glow" },
			".ti-effect__color": { value: "#abcdef" },
			".ti-effect__alpha": { value: "0.45" },
			".ti-effect__blur": { value: "12" },
			".ti-effect__pulseSpeed": { value: "0.08" }
		});

		expect(readEffectSlot(slot, EFFECT_PARAM_DEFS)).toEqual({
			name: "glow",
			color: "#abcdef",
			alpha: 0.45,
			blur: 12,
			pulseSpeed: 0.08
		});
	});

	it("reads click tween values and rejects invalid scale values", () => {
		expect(readClickSlot(fakeSlot({
			".ti-click__type": { value: "tile-prop" },
			".ti-click__mode": { value: "bounce" },
			".ti-click__period": { value: "300" },
			".ti-click__easing": { value: "easeOutCubic" },
			".ti-click__attribute": { value: "alpha" },
			".ti-click__from": { value: "1" },
			".ti-click__to": { value: "0.5" }
		}))).toEqual({
			type: "tile-prop",
			mode: "bounce",
			period: 300,
			easing: "easeOutCubic",
			attribute: "alpha",
			from: 1,
			to: 0.5
		});

		expect(readClickSlot(fakeSlot({
			".ti-click__type": { value: "tile-scale" },
			".ti-click__period": { value: "300" },
			".ti-click__from-scale": { value: "0" },
			".ti-click__to-scale": { value: "1.2" }
		}))).toBeNull();
	});

	it("detects whether a form config has persisted data", () => {
		expect(hasTileAnimationFormData({
			always: [],
			idle: [],
			hover: [],
			click: []
		})).toBe(false);

		expect(hasTileAnimationFormData({
			always: [],
			idle: [],
			hover: [],
			click: [],
			cursor: true
		})).toBe(true);

		expect(hasTileAnimationFormData({
			always: [{ name: "float" }],
			idle: [],
			hover: [],
			click: []
		})).toBe(true);
	});
});
