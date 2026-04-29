import { resolveEasing } from "../../tween/core/easing.js";
import { getAnimationTarget } from "../model/animation-target.js";
import { registerBehaviour } from "../model/behaviour-registry.js";

/**
 * float — sinusoidal Y bobble on the tile's mesh.
 * Params: speed (default 0.04), amplitude (default 3px)
 */
registerBehaviour("float", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const speed = opts.speed ?? 0.04;
	const amplitude = opts.amplitude ?? 3;
	const originalY = mesh.position.y;
	let elapsed = 0;

	return {
		update(dt) {
			elapsed += dt;
			mesh.position.y = originalY + Math.sin(elapsed * speed) * amplitude;
		},
		detach() {
			mesh.position.y = originalY;
		},
	};
});

/**
 * bounce — float with easeOutBounce easing.
 * Params: speed (0.02), amplitude (6px)
 */
registerBehaviour("bounce", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const speed = opts.speed ?? 0.02;
	const amplitude = opts.amplitude ?? 6;
	const easingFn = resolveEasing("easeOutBounce");
	const originalY = mesh.position.y;
	let elapsed = 0;

	return {
		update(dt) {
			elapsed += dt;
			const t = Math.abs(((elapsed * speed) % 2) - 1);
			mesh.position.y = originalY + easingFn(t) * amplitude;
		},
		detach() {
			mesh.position.y = originalY;
		},
	};
});

/**
 * slideReveal — tiles ease into position from an offset (cascading entrance).
 * Params: offsetX (0), offsetY (20), durationFrames (20), easing ("easeOutCubic"), delay (0)
 * Use `delay` for stagger: [{ name: "slideReveal", delay: 0 }, { name: "slideReveal", delay: 5 }]
 */
registerBehaviour("slideReveal", (placeable, opts = {}, canonical) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	// During state transitions, skip entrance — tile is already visible
	if (canonical) return { update() {}, detach() {} };

	const offsetX = opts.offsetX ?? 0;
	const offsetY = opts.offsetY ?? 20;
	const durationFrames = opts.durationFrames ?? 20;
	const easingFn = resolveEasing(opts.easing ?? "easeOutCubic");
	const delay = opts.delay ?? 0;

	const originalX = mesh.position.x;
	const originalY = mesh.position.y;
	const originalAlpha = mesh.alpha;

	mesh.position.x = originalX + offsetX;
	mesh.position.y = originalY + offsetY;
	mesh.alpha = 0;

	let frame = -delay;

	return {
		update(dt) {
			frame += dt;
			if (frame < 0) return;
			if (frame >= durationFrames) {
				mesh.position.x = originalX;
				mesh.position.y = originalY;
				mesh.alpha = originalAlpha;
				return;
			}
			const progress = Math.min(frame / durationFrames, 1);
			const eased = easingFn(progress);
			mesh.position.x = originalX + offsetX * (1 - eased);
			mesh.position.y = originalY + offsetY * (1 - eased);
			mesh.alpha = originalAlpha * eased;
		},
		detach() {
			mesh.position.x = originalX;
			mesh.position.y = originalY;
			mesh.alpha = originalAlpha;
		},
	};
});
