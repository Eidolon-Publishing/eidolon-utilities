import { describe, expect, it, vi } from "vitest";

import { createDirectionalTeleportRegionBehaviorType } from "../../scripts/directional-teleport/controllers/directional-teleport-behavior-type.js";

class RegionBehaviorType {}

function makeBehaviorClass() {
	globalThis.CONST ??= {
		REGION_EVENTS: {
			TOKEN_MOVE_IN: "tokenMoveIn",
			TOKEN_PRE_MOVE: "tokenPreMove",
			TOKEN_MOVE_OUT: "tokenMoveOut",
		},
	};

	return createDirectionalTeleportRegionBehaviorType({
		RegionBehaviorType,
		BooleanField: class {},
		StringField: class {},
		RegionPickerField: class {},
		DirectionPillField: class {},
		logPrefix: "[test]",
	});
}

describe("directional teleport behavior type", () => {
	it("does not read v13 deprecated forced getter when handling move-in", async () => {
		const Behavior = makeBehaviorClass();
		const handleTeleport = vi.spyOn(Behavior, "_handleTeleport").mockResolvedValue();
		vi.spyOn(Behavior, "_matchesDirection").mockReturnValue(true);

		const event = {
			data: {
				segments: [],
				waypoints: [{ action: "forced" }],
			},
		};
		Object.defineProperty(event.data, "forced", {
			get() {
				throw new Error("deprecated forced getter was read");
			},
		});

		await Behavior._onTokenMoveIn.call({
			event: "enter",
			destination: "Scene.a.Region.b",
			directions: "north",
		}, event);

		expect(handleTeleport).not.toHaveBeenCalled();
	});
});
