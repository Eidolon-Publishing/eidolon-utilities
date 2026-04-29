import { resolveEasing } from "../../tween/core/easing.js";
import { getAnimationTarget } from "../model/animation-target.js";
import { registerBehaviour } from "../model/behaviour-registry.js";

/**
 * scale — smooth eased scale transition toward a target factor.
 * Params: factor (1.12), durationFrames (15), easing ("easeOutCubic")
 */
registerBehaviour("scale", (placeable, opts = {}, canonicalState) => {
	const target = getAnimationTarget(placeable);
	if (!target) return { update() {}, detach() {} };

	const factor = opts.factor ?? 1.12;
	const durationFrames = opts.durationFrames ?? 15;
	const easingFn = resolveEasing(opts.easing ?? "easeOutCubic");

	const originalScaleX = target.scale.x;
	const originalScaleY = target.scale.y;
	const targetScaleX = originalScaleX * factor;
	const targetScaleY = originalScaleY * factor;
	const hasCenteredOrigin = !!placeable.mesh || (target.pivot?.x || target.pivot?.y);
	const needsCenterFix = !hasCenteredOrigin;
	const cx = needsCenterFix ? ((placeable.document?.shape?.width ?? 0) / 2) : 0;
	const cy = needsCenterFix ? ((placeable.document?.shape?.height ?? 0) / 2) : 0;
	const canonX = canonicalState?.x ?? target.position.x;
	const canonY = canonicalState?.y ?? target.position.y;

	let frame = 0;

	return {
		update(dt) {
			if (frame >= durationFrames) return;
			frame += dt;
			const progress = Math.min(frame / durationFrames, 1);
			const eased = easingFn(progress);
			const sx = originalScaleX + (targetScaleX - originalScaleX) * eased;
			const sy = originalScaleY + (targetScaleY - originalScaleY) * eased;
			target.scale.x = sx;
			target.scale.y = sy;
			if (needsCenterFix) {
				target.position.x = canonX - cx * (sx - originalScaleX);
				target.position.y = canonY - cy * (sy - originalScaleY);
			}
		},
		detach() {
			target.scale.x = originalScaleX;
			target.scale.y = originalScaleY;
			if (needsCenterFix) {
				target.position.x = canonX;
				target.position.y = canonY;
			}
		},
	};
});

/**
 * wobble — rapid rotation oscillation.
 * Params: speed (0.15), angle (2.5°)
 */
registerBehaviour("wobble", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const speed = opts.speed ?? 0.15;
	const angle = opts.angle ?? 2.5;
	const originalAngle = mesh.angle;
	let elapsed = 0;

	return {
		update(dt) {
			elapsed += dt;
			mesh.angle = originalAngle + Math.sin(elapsed * speed) * angle;
		},
		detach() {
			mesh.angle = originalAngle;
		},
	};
});

/**
 * spin — continuous rotation at constant angular velocity.
 * Params: speed (0.5 deg/frame-tick)
 */
registerBehaviour("spin", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const speed = opts.speed ?? 0.5;
	const originalAngle = mesh.angle;
	let elapsed = 0;

	return {
		update(dt) {
			elapsed += dt;
			mesh.angle = originalAngle + elapsed * speed;
		},
		detach() {
			mesh.angle = originalAngle;
		},
	};
});

/**
 * breathe — slow, subtle scale oscillation so tiles feel "alive" at rest.
 * Gentler than `scale` (which targets a factor and stops).
 * Params: factor (1.03), speed (0.02)
 */
registerBehaviour("breathe", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const factor = opts.factor ?? 1.03;
	const speed = opts.speed ?? 0.02;
	const originalScaleX = mesh.scale.x;
	const originalScaleY = mesh.scale.y;
	let elapsed = 0;

	return {
		update(dt) {
			elapsed += dt;
			const t = Math.sin(elapsed * speed);
			mesh.scale.x = originalScaleX * (1 + (factor - 1) * t);
			mesh.scale.y = originalScaleY * (1 + (factor - 1) * t);
		},
		detach() {
			mesh.scale.x = originalScaleX;
			mesh.scale.y = originalScaleY;
		},
	};
});

/**
 * tiltFollow — slight rotation toward cursor on hover for a 3D parallax feel.
 * Reads canvas.mousePosition each frame.
 * Params: maxAngle (3°), smoothing (0.15)
 */
registerBehaviour("tiltFollow", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const maxAngle = opts.maxAngle ?? 3;
	const smoothing = opts.smoothing ?? 0.15;
	const doc = placeable.document;
	const originalAngle = mesh.angle;
	let currentAngle = 0;

	return {
		update() {
			const mouse = canvas.mousePosition;
			if (!mouse) return;
			const width = Math.abs(doc.width);
			const centerX = doc.x + width / 2;
			const dx = mouse.x - centerX;
			const targetAngle = Math.max(-maxAngle, Math.min(maxAngle, (dx / (width / 2)) * maxAngle));
			currentAngle += (targetAngle - currentAngle) * smoothing;
			mesh.angle = originalAngle + currentAngle;
		},
		detach() {
			mesh.angle = originalAngle;
		},
	};
});
