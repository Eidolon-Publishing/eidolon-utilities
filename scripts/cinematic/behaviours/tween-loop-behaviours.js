import { resolveEasing } from "../../tween/core/easing.js";
import { getInterpolator } from "../../tween/core/color-interpolation.js";
import { getAnimationTarget } from "../model/animation-target.js";
import { registerBehaviour } from "../model/behaviour-registry.js";

/**
 * tween-prop — ping-pong a mesh property between `from` and `to`.
 * Params: attribute ("alpha"|"rotation"), from, to, period (ms), easing
 */
registerBehaviour("tween-prop", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const attribute = opts.attribute ?? "alpha";
	const from = opts.from ?? 0.85;
	const to = opts.to ?? 1.0;
	const period = opts.period ?? 1500;
	const easingFn = resolveEasing(opts.easing ?? "easeInOutCosine");

	// Map attribute name to mesh property
	const propMap = { alpha: "alpha", rotation: "angle" };
	const meshProp = propMap[attribute] ?? attribute;

	const originalValue = mesh[meshProp];
	let elapsed = 0;

	return {
		update(dt) {
			elapsed += dt;
			// Triangle wave 0→1→0 over period (in frame ticks, ~16.67ms per tick)
			const periodTicks = period / 16.667;
			const t = Math.abs(((elapsed / periodTicks) % 2) - 1);
			const eased = easingFn(t);
			mesh[meshProp] = from + (to - from) * eased;
		},
		detach() {
			mesh[meshProp] = originalValue;
		},
	};
});

/**
 * tween-tint — ping-pong mesh.tint between two colors.
 * Params: fromColor, toColor, mode (oklch/hsl/rgb), period (ms), easing
 */
registerBehaviour("tween-tint", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const fromHex = opts.fromColor ?? "#ffffff";
	const toHex = opts.toColor ?? "#ffcc88";
	const mode = opts.mode ?? "oklch";
	const period = opts.period ?? 3000;
	const easingFn = resolveEasing(opts.easing ?? "easeInOutCosine");
	const interpolate = getInterpolator(mode);

	const Color = foundry.utils.Color;
	const fromColor = Color.from(fromHex);
	const toColor = Color.from(toHex);
	const originalTint = mesh.tint;
	let elapsed = 0;

	return {
		update(dt) {
			elapsed += dt;
			const periodTicks = period / 16.667;
			const t = Math.abs(((elapsed / periodTicks) % 2) - 1);
			const eased = easingFn(t);
			const hex = interpolate(fromColor, toColor, eased);
			mesh.tint = Color.from(hex).valueOf();
		},
		detach() {
			mesh.tint = originalTint;
		},
	};
});

/**
 * tween-scale — ping-pong mesh.scale.x/y between two factors.
 * Params: fromScale, toScale, period (ms), easing
 */
registerBehaviour("tween-scale", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const fromScale = opts.fromScale ?? 0.95;
	const toScale = opts.toScale ?? 1.05;
	const period = opts.period ?? 2000;
	const easingFn = resolveEasing(opts.easing ?? "easeInOutCosine");

	const originalScaleX = mesh.scale.x;
	const originalScaleY = mesh.scale.y;
	let elapsed = 0;

	return {
		update(dt) {
			elapsed += dt;
			const periodTicks = period / 16.667;
			const t = Math.abs(((elapsed / periodTicks) % 2) - 1);
			const eased = easingFn(t);
			const s = fromScale + (toScale - fromScale) * eased;
			mesh.scale.set(originalScaleX * s, originalScaleY * s);
		},
		detach() {
			mesh.scale.set(originalScaleX, originalScaleY);
		},
	};
});
