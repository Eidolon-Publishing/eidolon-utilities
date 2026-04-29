export function captureAnimationTargetState(target) {
	if (!target) return null;
	return {
		x: target.position.x,
		y: target.position.y,
		scaleX: target.scale.x,
		scaleY: target.scale.y,
		angle: target.angle,
		alpha: target.alpha,
		tint: target.tint,
	};
}

export function restoreAnimationTargetState(target, state) {
	if (!target || !state) return;
	target.position.x = state.x;
	target.position.y = state.y;
	target.scale.x = state.scaleX;
	target.scale.y = state.scaleY;
	target.angle = state.angle;
	target.alpha = state.alpha;
	target.tint = state.tint;
}

export function easeOutCubic(progress) {
	return 1 - (1 - progress) ** 3;
}

export function blendAnimationTargetState(target, fromState, progress) {
	if (!target || !fromState) return;
	const eased = easeOutCubic(progress);
	target.position.x = fromState.x + (target.position.x - fromState.x) * eased;
	target.position.y = fromState.y + (target.position.y - fromState.y) * eased;
	target.scale.x = fromState.scaleX + (target.scale.x - fromState.scaleX) * eased;
	target.scale.y = fromState.scaleY + (target.scale.y - fromState.scaleY) * eased;
	target.angle = fromState.angle + (target.angle - fromState.angle) * eased;
	target.alpha = fromState.alpha + (target.alpha - fromState.alpha) * eased;
}
