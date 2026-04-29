import { TileAnimator } from "../../cinematic/tile-animator.js";

export function buildAnimatorConfig(unifiedConfig) {
	return {
		always: unifiedConfig.always ?? [],
		idle: unifiedConfig.idle?.length ? unifiedConfig.idle : ["none"],
		hover: unifiedConfig.hover?.length ? unifiedConfig.hover : ["none"],
	};
}

export function startHoverAnimator(placeableId, placeable, unifiedConfig, activeHoverAnimators, {
	AnimatorClass = TileAnimator
} = {}) {
	stopHoverAnimator(placeableId, activeHoverAnimators);

	const animConfig = buildAnimatorConfig(unifiedConfig);
	const animator = new AnimatorClass(placeable, animConfig);
	animator.start("idle");
	activeHoverAnimators.set(placeableId, animator);
	return animator;
}

export function stopHoverAnimator(placeableId, activeHoverAnimators) {
	const animator = activeHoverAnimators.get(placeableId);
	if (!animator) return false;

	animator.detach();
	activeHoverAnimators.delete(placeableId);
	return true;
}
