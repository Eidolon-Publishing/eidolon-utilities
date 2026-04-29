import { beforeEach, describe, expect, it, vi } from "vitest";

globalThis.foundry = {
	utils: {
		deepClone: (value) => JSON.parse(JSON.stringify(value)),
		objectsEqual: (a, b) => JSON.stringify(a) === JSON.stringify(b),
	},
};

const {
	CINEMATIC_FLAG,
	CURRENT_CINEMATIC_VERSION,
	getCinematicData,
	getNamedCinematic,
	listCinematicNames,
	validateSingleCinematic
} = await import("../../scripts/cinematic/model/cinematic-data-store.js");

function makeScene(id, flag) {
	return {
		id,
		getFlag: (_moduleId, key) => key === CINEMATIC_FLAG ? flag : null
	};
}

describe("cinematic data store", () => {
	beforeEach(() => {
		globalThis.canvas = { scene: null };
		globalThis.game = {
			scenes: new Map()
		};
		vi.spyOn(console, "warn").mockImplementation(() => {});
	});

	it("validates segment cinematics and removes malformed segment entries", () => {
		const data = {
			trigger: "canvasReady",
			tracking: true,
			segments: {
				main: {
					timeline: [{ delay: 100 }, null, { duration: 500, tweens: [] }]
				},
				bad: { timeline: "not-array" }
			}
		};

		expect(validateSingleCinematic(data, "test")).toBe(data);
		expect(data.segments.main.timeline).toEqual([{ delay: 100 }, { duration: 500, tweens: [] }]);
		expect(data.segments.bad).toBeUndefined();
	});

	it("rejects invalid cinematic wrappers", () => {
		globalThis.canvas.scene = makeScene("scene-a", { version: 99, cinematics: {} });

		expect(getCinematicData()).toBeNull();
	});

	it("reads named v5 cinematics from the current scene", () => {
		const intro = {
			trigger: "canvasReady",
			entry: "main",
			segments: { main: { timeline: [] } }
		};
		const outro = {
			trigger: "manual",
			entry: "main",
			segments: { main: { timeline: [{ delay: 100 }] } }
		};
		globalThis.canvas.scene = makeScene("scene-a", {
			version: CURRENT_CINEMATIC_VERSION,
			cinematics: { intro, outro }
		});

		expect(getNamedCinematic(null, "intro")).toBe(intro);
		expect(listCinematicNames()).toEqual(["intro", "outro"]);
	});

	it("migrates legacy v2 data into a v5 default cinematic wrapper", () => {
		const scene = makeScene("scene-a", {
			trigger: "canvasReady",
			tracking: true,
			setup: { "tag:door": { alpha: 0 } },
			landing: { "tag:door": { alpha: 1 } },
			timeline: [
				{ duration: 250, tweens: [{ type: "tile-prop", target: "tag:door", attribute: "alpha", to: 1 }] }
			]
		});
		globalThis.game.scenes.set("scene-a", scene);

		const wrapper = getCinematicData("scene-a");

		expect(wrapper.version).toBe(CURRENT_CINEMATIC_VERSION);
		expect(Object.keys(wrapper.cinematics)).toEqual(["default"]);
		expect(wrapper.cinematics.default.entry).toBe("main");
		expect(wrapper.cinematics.default.segments.main.timeline[0]).toMatchObject({
			duration: 500,
			tweens: [{ type: "tile-prop", target: "tag:door", attribute: "alpha", to: 1 }]
		});
	});
});
