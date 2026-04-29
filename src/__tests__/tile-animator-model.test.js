import { describe, expect, it, vi } from "vitest";
import { normalizeConfig } from "../../scripts/cinematic/model/animation-config.js";
import { getAnimationTarget } from "../../scripts/cinematic/model/animation-target.js";
import {
	blendAnimationTargetState,
	captureAnimationTargetState,
	easeOutCubic,
	restoreAnimationTargetState
} from "../../scripts/cinematic/model/animation-target-state.js";
import {
	getBehaviour,
	listBehaviourNames,
	registerBehaviour
} from "../../scripts/cinematic/model/behaviour-registry.js";
import { transitionTileAnimationState } from "../../scripts/cinematic/controllers/tile-animation-transition-controller.js";

function makeTarget() {
	return {
		position: { x: 10, y: 20 },
		scale: { x: 1, y: 2 },
		angle: 15,
		alpha: 0.75,
		tint: 0xff00ff
	};
}

describe("tile animator model", () => {
	it("normalizes shorthand animation config", () => {
		expect(normalizeConfig(null)).toEqual({
			always: [],
			idle: ["float", "glow"],
			hover: ["scale"],
			dim: ["none"]
		});

		const pulse = { name: "pulse", minAlpha: 0.25 };
		expect(normalizeConfig({ idle: "float", hover: pulse, always: ["glow"] })).toEqual({
			always: ["glow"],
			idle: ["float"],
			hover: [pulse],
			dim: ["none"]
		});
	});

	it("resolves animation targets by placeable type", () => {
		const drawingShape = {};
		expect(getAnimationTarget({
			document: { documentName: "Drawing" },
			shape: drawingShape,
			mesh: {}
		})).toBe(drawingShape);

		const tileMesh = {};
		expect(getAnimationTarget({ document: { documentName: "Tile" }, mesh: tileMesh })).toBe(tileMesh);
		expect(getAnimationTarget({ destroyed: true, transform: {} })).toBeNull();

		const fallback = { destroyed: false, transform: {} };
		expect(getAnimationTarget(fallback)).toBe(fallback);
	});

	it("captures, restores, and blends target state", () => {
		const target = makeTarget();
		const captured = captureAnimationTargetState(target);

		target.position.x = 100;
		target.position.y = 200;
		target.scale.x = 3;
		target.scale.y = 4;
		target.angle = 45;
		target.alpha = 0.2;
		target.tint = 0x000000;

		restoreAnimationTargetState(target, captured);
		expect(target).toEqual(makeTarget());

		target.position.x = 20;
		target.position.y = 40;
		target.scale.x = 2;
		target.scale.y = 4;
		target.angle = 25;
		target.alpha = 0.5;

		blendAnimationTargetState(target, captured, 0.5);
		expect(target.position.x).toBeCloseTo(18.75);
		expect(target.position.y).toBeCloseTo(37.5);
		expect(target.scale.x).toBeCloseTo(1.875);
		expect(target.scale.y).toBeCloseTo(3.75);
		expect(target.angle).toBeCloseTo(23.75);
		expect(target.alpha).toBeCloseTo(0.53125);
		expect(target.tint).toBe(0xff00ff);
	});

	it("exposes a small behaviour registry contract", () => {
		const name = `test-behaviour-${Date.now()}`;
		const factory = () => ({ update() {}, detach() {} });

		registerBehaviour(name, factory);

		expect(getBehaviour(name)).toBe(factory);
		expect(listBehaviourNames()).toContain(name);
		expect(easeOutCubic(0.5)).toBe(0.875);
	});

	it("plans state transitions by reusing shared behaviours and detaching stale ones", () => {
		const stale = { update() {}, detach: vi.fn() };
		const shared = { update() {}, detach: vi.fn() };
		const created = { update() {}, detach: vi.fn() };
		const getBehaviourFn = vi.fn((name) => {
			if (name === "created") return () => created;
			return null;
		});

		const next = transitionTileAnimationState({
			placeable: {
				document: { id: "tile-a" },
				destroyed: false,
				transform: {},
				...makeTarget()
			},
			config: {
				idle: ["stale", "shared"],
				hover: ["shared", "created"]
			},
			currentState: "idle",
			nextState: "hover",
			activeBehaviours: [stale, shared],
			canonicalState: captureAnimationTargetState(makeTarget()),
			captureBlendStart: vi.fn(),
			restoreCanonical: vi.fn(),
			getBehaviourFn,
			logger: { log: vi.fn(), warn: vi.fn() }
		});

		expect(stale.detach).toHaveBeenCalledOnce();
		expect(shared.detach).not.toHaveBeenCalled();
		expect(getBehaviourFn).toHaveBeenCalledWith("created");
		expect(next).toEqual({
			currentState: "hover",
			activeBehaviours: [shared, created]
		});
	});
});
