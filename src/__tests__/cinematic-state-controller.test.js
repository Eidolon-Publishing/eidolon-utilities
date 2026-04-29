import { beforeEach, describe, expect, it, vi } from "vitest";
import {
	applyState,
	captureSnapshot,
	refreshPerceptionIfNeeded
} from "../../scripts/cinematic/controllers/cinematic-state-controller.js";

function getProperty(source, path) {
	return path.split(".").reduce((value, key) => value?.[key], source);
}

function makeDoc(documentName, source = {}) {
	return {
		documentName,
		parent: {},
		_source: source,
		updateSource: vi.fn()
	};
}

describe("cinematic state controller", () => {
	beforeEach(() => {
		globalThis.foundry = {
			utils: { getProperty }
		};
		globalThis.canvas = {
			perception: {
				update: vi.fn()
			}
		};
		vi.spyOn(console, "warn").mockImplementation(() => {});
	});

	it("captures snapshots for particles and document-backed targets", () => {
		const tileDoc = makeDoc("Tile", { alpha: 0.5, texture: { src: "old.webp" } });
		const lightA = makeDoc("AmbientLight", { config: { alpha: 0.2 } });
		const lightB = makeDoc("AmbientLight", { config: { alpha: 0.7 } });
		const particles = { alpha: 0.4, destroyed: false };
		const targets = new Map([
			["tag:tile", { kind: "placeable", doc: tileDoc, placeable: { scene: {} } }],
			["tag:lights", { kind: "multi-placeable", placeables: [{ doc: lightA }, { doc: lightB }] }],
			["$particles", { kind: "particles", target: particles }]
		]);

		expect(captureSnapshot({
			"tag:tile": { alpha: 1, "texture.src": "new.webp" },
			"tag:lights": { "config.alpha": 1 },
			"$particles": { alpha: 1 }
		}, targets)).toEqual({
			"tag:tile": { alpha: 0.5, "texture.src": "old.webp" },
			"tag:lights": { "config.alpha": 0.2 },
			"$particles": { alpha: 0.4 }
		});
	});

	it("applies filtered state to particles, single placeables, and multi-placeables", () => {
		const tileDoc = makeDoc("Tile");
		const tilePlaceable = { scene: {}, refresh: vi.fn() };
		const lightA = makeDoc("AmbientLight");
		const lightB = makeDoc("AmbientLight");
		const lightPlaceableA = { scene: {}, refresh: vi.fn() };
		const lightPlaceableB = { scene: {}, refresh: vi.fn() };
		const particles = { alpha: 0, visible: false, destroyed: false };
		const targets = new Map([
			["tag:tile", { kind: "placeable", doc: tileDoc, placeable: tilePlaceable }],
			["tag:lights", {
				kind: "multi-placeable",
				placeables: [
					{ doc: lightA, placeable: lightPlaceableA },
					{ doc: lightB, placeable: lightPlaceableB }
				]
			}],
			["$particles", { kind: "particles", target: particles }]
		]);

		applyState({
			"tag:tile": { alpha: 0.25, flags: { blocked: true } },
			"tag:lights": { "config.alpha": 0.6 },
			"$particles": { alpha: 1, visible: true, unsafe: true }
		}, targets);

		expect(tileDoc.updateSource).toHaveBeenCalledWith({ alpha: 0.25 });
		expect(lightA.updateSource).toHaveBeenCalledWith({ "config.alpha": 0.6 });
		expect(lightB.updateSource).toHaveBeenCalledWith({ "config.alpha": 0.6 });
		expect(tilePlaceable.refresh).toHaveBeenCalledOnce();
		expect(lightPlaceableA.refresh).toHaveBeenCalledOnce();
		expect(lightPlaceableB.refresh).toHaveBeenCalledOnce();
		expect(particles).toMatchObject({ alpha: 1, visible: true });
		expect(particles.unsafe).toBeUndefined();
	});

	it("refreshes perception when state touches ambient lights", () => {
		const lightDoc = makeDoc("AmbientLight");
		const targets = new Map([
			["tag:light", { kind: "placeable", doc: lightDoc, placeable: { scene: {} } }]
		]);

		refreshPerceptionIfNeeded({ "tag:light": { "config.alpha": 0.5 } }, targets);

		expect(canvas.perception.update).toHaveBeenCalledWith({
			refreshLighting: true,
			refreshVision: true
		});
	});
});
