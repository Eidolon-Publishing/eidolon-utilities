import { describe, expect, it, vi } from "vitest";
import {
	buildTimeline,
	compileCinematicEntries
} from "../../scripts/cinematic/controllers/cinematic-timeline-compiler.js";

class FakeStep {
	constructor(ops) {
		this.ops = ops;
	}

	before(fn) {
		this.ops.push(["before", fn]);
		return this;
	}

	add(type, params, opts) {
		this.ops.push(["add", type, params, opts]);
		return this;
	}

	after(fn) {
		this.ops.push(["after", fn]);
		return this;
	}
}

class FakeTimeline {
	constructor() {
		this.ops = [];
	}

	name(value) {
		this.ops.push(["name", value]);
		return this;
	}

	beforeAll(fn) {
		this.ops.push(["beforeAll", fn]);
		return this;
	}

	step() {
		const step = new FakeStep(this.ops);
		this.ops.push(["step", step]);
		return step;
	}

	delay(ms) {
		this.ops.push(["delay", ms]);
		return this;
	}

	await(config) {
		this.ops.push(["await", config]);
		return this;
	}

	emit(signal) {
		this.ops.push(["emit", signal]);
		return this;
	}

	parallel(branchFns, opts) {
		const branches = branchFns.map((fn) => {
			const timeline = new FakeTimeline();
			fn(timeline);
			return timeline.ops;
		});
		this.ops.push(["parallel", opts, branches]);
		return this;
	}
}

function makeTargets() {
	return new Map([
		["tag:door", { kind: "placeable", doc: { uuid: "Scene.a.Tile.b" }, placeable: {} }]
	]);
}

describe("cinematic timeline compiler", () => {
	it("builds a named timeline and registers setup plus entries", () => {
		const { tl } = buildTimeline({
			setup: {},
			timeline: [{ delay: 250 }]
		}, makeTargets(), FakeTimeline, { timelineName: "custom-cinematic" });

		expect(tl.ops[0]).toEqual(["name", "custom-cinematic"]);
		expect(tl.ops[1][0]).toBe("beforeAll");
		expect(tl.ops[2]).toEqual(["delay", 250]);
	});

	it("compiles delay, await, emit, tween steps, and parallel branches", () => {
		const tl = new FakeTimeline();
		const onStepComplete = vi.fn();

		compileCinematicEntries([
			{ delay: 100 },
			{ await: { event: "signal", name: "ready" } },
			{ emit: "opened" },
			{
				duration: 700,
				tweens: [{ type: "tile-prop", target: "tag:door", attribute: "alpha", value: 0.5 }]
			},
			{
				parallel: {
					join: "race",
					branches: [[{ delay: 50 }], [{ emit: "branch" }]]
				}
			}
		], tl, makeTargets(), { onStepComplete });

		expect(tl.ops[0]).toEqual(["delay", 100]);
		expect(tl.ops[1]).toEqual(["await", { event: "signal", name: "ready" }]);
		expect(tl.ops[2]).toEqual(["emit", "opened"]);
		expect(tl.ops[3][0]).toBe("step");
		expect(tl.ops[4]).toEqual([
			"add",
			"tile-prop",
			{ uuid: "Scene.a.Tile.b", attribute: "alpha", value: 0.5 },
			{ durationMS: 700 }
		]);
		expect(tl.ops[5][0]).toBe("after");
		expect(tl.ops[6]).toEqual([
			"parallel",
			{ join: "race", overflow: "detach" },
			[[["delay", 50]], [["emit", "branch"]]]
		]);

		tl.ops[5][1]();
		expect(onStepComplete).toHaveBeenCalledWith(0);
	});

	it("skips earlier tween steps by applying their states immediately", () => {
		const tl = new FakeTimeline();

		compileCinematicEntries([
			{ duration: 100, after: { "tag:door": { alpha: 0 } }, tweens: [] },
			{ duration: 200, tweens: [{ type: "tile-prop", target: "tag:door", attribute: "alpha", value: 1 }] }
		], tl, makeTargets(), { skipToStep: 1 });

		expect(tl.ops.map((op) => op[0])).toEqual(["step", "add", "after"]);
	});
});
