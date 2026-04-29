import { getAnimationTarget } from "../model/animation-target.js";
import { registerBehaviour } from "../model/behaviour-registry.js";

/**
 * pulse — alpha oscillation on the tile's mesh.
 * Params: minAlpha (0.6), maxAlpha (1.0), speed (0.05)
 */
registerBehaviour("pulse", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const minAlpha = opts.minAlpha ?? 0.6;
	const maxAlpha = opts.maxAlpha ?? 1.0;
	const speed = opts.speed ?? 0.05;
	const originalAlpha = mesh.alpha;
	let phase = Math.PI / 2;

	return {
		update(dt) {
			phase += dt * speed;
			const t = (Math.sin(phase) + 1) / 2;
			mesh.alpha = minAlpha + (maxAlpha - minAlpha) * t;
		},
		detach() {
			mesh.alpha = originalAlpha;
		},
	};
});

/**
 * none — no-op behaviour (explicit opt-out for a state).
 */
registerBehaviour("none", () => {
	return { update() {}, detach() {} };
});
