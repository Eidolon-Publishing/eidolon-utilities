import { describe, expect, it, vi } from "vitest";

import { applyOccludedTokenVisibility } from "../../scripts/token-occluders/core/visibility-application.js";

describe("token visibility application", () => {
	it("does nothing when the token is not occluded", () => {
		const token = { visible: true, mesh: { visible: true } };
		const result = applyOccludedTokenVisibility({
			token,
			occlusion: { occluded: false },
			mouse: { emulateMoveEvent: vi.fn() },
			canvas: { perception: { update: vi.fn() } },
			constants: { TOKEN_OCCLUSION_MODES: { VISIBLE: 1 } }
		});

		expect(result).toEqual({ changed: false, refreshedOcclusion: false });
		expect(token.visible).toBe(true);
		expect(token.mesh.visible).toBe(true);
	});

	it("does nothing when no occlusion state is provided", () => {
		const token = { visible: true, mesh: { visible: true } };
		const result = applyOccludedTokenVisibility({
			token,
			mouse: { emulateMoveEvent: vi.fn() },
			canvas: { perception: { update: vi.fn() } },
			constants: { TOKEN_OCCLUSION_MODES: { VISIBLE: 1 } }
		});

		expect(result).toEqual({ changed: false, refreshedOcclusion: false });
		expect(token.visible).toBe(true);
		expect(token.mesh.visible).toBe(true);
	});

	it("hides visible tokens and emulates pointer movement", () => {
		const mouse = { emulateMoveEvent: vi.fn() };
		const token = { visible: true, mesh: { visible: true }, layer: { occlusionMode: 0 } };

		const result = applyOccludedTokenVisibility({
			token,
			occlusion: { occluded: true },
			mouse,
			canvas: { perception: { update: vi.fn() } },
			constants: { TOKEN_OCCLUSION_MODES: { VISIBLE: 1 } }
		});

		expect(result).toEqual({ changed: true, refreshedOcclusion: false });
		expect(token.visible).toBe(false);
		expect(token.mesh.visible).toBe(false);
		expect(mouse.emulateMoveEvent).toHaveBeenCalledOnce();
	});

	it("refreshes occlusion when the token layer is in visible occlusion mode", () => {
		const canvas = { perception: { update: vi.fn() } };
		const token = { visible: true, layer: { occlusionMode: 1 } };

		const result = applyOccludedTokenVisibility({
			token,
			occlusion: { occluded: true },
			mouse: { emulateMoveEvent: vi.fn() },
			canvas,
			constants: { TOKEN_OCCLUSION_MODES: { VISIBLE: 1 } }
		});

		expect(result).toEqual({ changed: true, refreshedOcclusion: true });
		expect(canvas.perception.update).toHaveBeenCalledWith({ refreshOcclusion: true });
	});
});
