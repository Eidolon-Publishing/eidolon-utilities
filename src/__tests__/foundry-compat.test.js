import { afterEach, describe, expect, it } from "vitest";

import { getCanvasAnimationClass } from "../../scripts/common/foundry-compat.js";

afterEach(() => {
	delete globalThis.game;
	delete globalThis.foundry;
	delete globalThis.CanvasAnimation;
});

describe("foundry compatibility helpers", () => {
	it("uses the v13 namespaced CanvasAnimation class", () => {
		const CanvasAnimation = {};
		globalThis.game = { version: "13.345" };
		globalThis.foundry = { canvas: { animation: { CanvasAnimation } } };
		Object.defineProperty(globalThis, "CanvasAnimation", {
			configurable: true,
			get() {
				throw new Error("deprecated CanvasAnimation global was read");
			},
		});

		expect(getCanvasAnimationClass()).toBe(CanvasAnimation);
	});

	it("does not read the deprecated CanvasAnimation global on v13 when the namespace is missing", () => {
		globalThis.game = { version: "13.345" };
		Object.defineProperty(globalThis, "CanvasAnimation", {
			configurable: true,
			get() {
				throw new Error("deprecated CanvasAnimation global was read");
			},
		});

		expect(getCanvasAnimationClass()).toBeUndefined();
	});
});
