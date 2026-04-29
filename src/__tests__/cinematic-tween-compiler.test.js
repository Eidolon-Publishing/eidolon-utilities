import { describe, expect, it, vi } from "vitest";
import { compileTween } from "../../scripts/cinematic/model/cinematic-tween-compiler.js";

function makeTargets(entries = {}) {
	const targets = new Map();
	for (const [selector, resolved] of Object.entries(entries)) {
		targets.set(selector, resolved);
	}
	return targets;
}

describe("cinematic tween compiler model", () => {
	it("routes target UUIDs and field surfaces", () => {
		const targets = makeTargets({
			"tag:door": { kind: "placeable", doc: { uuid: "Scene.a.Tile.b" } }
		});

		expect(compileTween({
			type: "tile-prop",
			target: "tag:door",
			attribute: "alpha",
			value: 0.5,
			easing: "linear",
			duration: 1000
		}, targets)).toEqual({
			type: "tile-prop",
			params: {
				uuid: "Scene.a.Tile.b",
				attribute: "alpha",
				value: 0.5,
				duration: 1000
			},
			opts: { easing: "linear" }
		});
	});

	it("routes multi-placeable targets to UUID arrays", () => {
		const targets = makeTargets({
			"tag:torches": {
				kind: "multi-placeable",
				placeables: [
					{ doc: { uuid: "Scene.a.AmbientLight.1" } },
					{ doc: { uuid: "Scene.a.AmbientLight.2" } }
				]
			}
		});

		expect(compileTween({
			type: "light-state",
			target: "tag:torches",
			enabled: true
		}, targets).params).toEqual({
			uuid: ["Scene.a.AmbientLight.1", "Scene.a.AmbientLight.2"],
			enabled: true
		});
	});

	it("routes particle targets without UUIDs", () => {
		const targets = makeTargets({
			$particles: { kind: "particles", target: {} }
		});

		expect(compileTween({
			type: "particles-prop",
			target: "$particles",
			attribute: "alpha",
			value: 0
		}, targets).params).toEqual({
			target: "$particles",
			attribute: "alpha",
			value: 0
		});
	});

	it("returns null for missing type or unresolved selector", () => {
		vi.spyOn(console, "warn").mockImplementation(() => {});

		expect(compileTween({ target: "tag:door", value: 1 }, new Map())).toBeNull();
		expect(compileTween({ type: "tile-prop", target: "tag:missing" }, new Map())).toBeNull();
	});
});
