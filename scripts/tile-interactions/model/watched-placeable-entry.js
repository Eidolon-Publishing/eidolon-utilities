export function hasAnimationStates(config) {
	return Boolean(config)
		&& ((config.always?.length > 0) || (config.idle?.length > 0) || (config.hover?.length > 0));
}

export function buildWatchedPlaceableEntry({ doc, placeable, placeableType, config }) {
	if (!config || !placeable) return null;

	const hasAnimations = hasAnimationStates(config);
	const clickConfig = Array.isArray(config.click) && config.click.length ? config.click : null;
	const macroUuid = config.macro || null;

	if (!hasAnimations && !clickConfig && !macroUuid) return null;

	return {
		doc,
		placeable,
		animConfig: config,
		clickConfig,
		macroUuid,
		placeableType,
		hasAnimations
	};
}
