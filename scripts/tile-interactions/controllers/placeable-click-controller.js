import { playClickAnimation } from "./click-animation-runner.js";
import { hasAnimationStates } from "../model/watched-placeable-entry.js";

const MODULE_ID = "eidolon-utilities";

/**
 * Handle a click on a watched placeable: pause hover animator, play click tweens,
 * execute macro, and restore hover animation state.
 */
export async function handleWatchedPlaceableClick(
	entry,
	{
		clickingPlaceables,
		toggleStates,
		stopHoverAnimator,
		startHoverAnimator,
		activeHoverAnimators,
		getHoveredPlaceableId = () => null,
		playAnimation = playClickAnimation,
		resolveUuid = globalThis.fromUuid,
		logger = console,
	} = {},
) {
	const placeableId = entry.doc.id;
	if (clickingPlaceables.has(placeableId)) return false;
	clickingPlaceables.add(placeableId);

	try {
		stopHoverAnimator(placeableId);

		if (entry.clickConfig?.length) {
			const promises = entry.clickConfig.map((config) => playAnimation(entry.doc, config, { toggleStates }));
			await Promise.all(promises);
		}

		if (entry.macroUuid) {
			const macro = await resolveUuid(entry.macroUuid);
			if (macro) {
				macro.execute({ placeable: entry.placeable });
			} else {
				logger.warn(`[${MODULE_ID}] tile-interactions: macro not found: ${entry.macroUuid}`);
			}
		}
	} finally {
		clickingPlaceables.delete(placeableId);

		if (hasAnimationStates(entry.animConfig)) {
			startHoverAnimator(placeableId, entry.placeable, entry.animConfig);
			if (getHoveredPlaceableId() === placeableId) {
				activeHoverAnimators.get(placeableId)?.setState("hover");
			}
		}
	}

	return true;
}
