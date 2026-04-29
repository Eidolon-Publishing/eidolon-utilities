import { readUnifiedConfig } from "../model/unified-animation-config.js";
import { buildWatchedPlaceableEntry } from "../model/watched-placeable-entry.js";

export function createInteractionSession({
	startHoverAnimator,
	stopHoverAnimator,
	readConfig = readUnifiedConfig,
	buildEntry = buildWatchedPlaceableEntry,
	getBoard = () => document.getElementById("board")
} = {}) {
	const watchedPlaceables = new Map();
	const activeHoverAnimators = new Map();
	const toggleStates = new WeakMap();
	const clickingPlaceables = new Set();

	const state = {
		watchedPlaceables,
		activeHoverAnimators,
		toggleStates,
		clickingPlaceables,
		hoveredPlaceableId: null,
		savedCursor: null,
	};

	function startAnimator(placeableId, placeable, config) {
		return startHoverAnimator?.(placeableId, placeable, config, activeHoverAnimators);
	}

	function stopAnimator(placeableId) {
		return stopHoverAnimator?.(placeableId, activeHoverAnimators);
	}

	function resetForRebuild() {
		for (const placeableId of Array.from(activeHoverAnimators.keys())) {
			stopAnimator(placeableId);
		}
		watchedPlaceables.clear();
		clickingPlaceables.clear();
		state.hoveredPlaceableId = null;
		restoreSavedCursor();
	}

	function registerPlaceable(doc, placeable, placeableType) {
		const config = readConfig(doc);
		const entry = buildEntry({ doc, placeable, placeableType, config });
		if (!entry) return null;

		watchedPlaceables.set(doc.id, entry);
		if (entry.hasAnimations) {
			startAnimator(doc.id, placeable, config);
		}
		return entry;
	}

	function updatePlaceable(doc, placeableType) {
		const placeableId = doc?.id;
		if (!placeableId) return null;

		const placeable = doc.object;
		if (!placeable) {
			removePlaceable(doc);
			return null;
		}

		const config = readConfig(doc);
		const entry = buildEntry({ doc, placeable, placeableType, config });
		if (!entry) {
			removePlaceable(doc);
			return null;
		}

		stopAnimator(placeableId);
		watchedPlaceables.set(placeableId, entry);
		if (entry.hasAnimations) {
			startAnimator(placeableId, placeable, config);
		}
		return entry;
	}

	function removePlaceable(doc) {
		const placeableId = doc?.id;
		if (!placeableId) return false;

		stopAnimator(placeableId);
		watchedPlaceables.delete(placeableId);
		clickingPlaceables.delete(placeableId);

		if (state.hoveredPlaceableId === placeableId) {
			state.hoveredPlaceableId = null;
			restoreSavedCursor();
		}

		return true;
	}

	function restoreSavedCursor() {
		if (state.savedCursor === null) return;
		const board = getBoard();
		if (board) board.style.cursor = state.savedCursor;
		state.savedCursor = null;
	}

	return {
		state,
		get watchedCount() { return watchedPlaceables.size; },
		get hasWatchedPlaceables() { return watchedPlaceables.size > 0; },
		resetForRebuild,
		registerPlaceable,
		updatePlaceable,
		removePlaceable,
		startAnimator,
		stopAnimator
	};
}
