import { handleWatchedPlaceableClick } from "./placeable-click-controller.js";
import {
	canvasEventToLocalPoint,
	hitTestWatchedPlaceables
} from "./placeable-hit-testing.js";
import {
	resetPlaceableHoverState,
	updatePlaceableHoverState
} from "./placeable-hover-controller.js";

export function createBoardPointerController({
	state,
	startHoverAnimator,
	stopHoverAnimator
}) {
	function onPointerMove(event) {
		const pt = canvasEventToLocalPoint(event);
		if (!pt) return;

		const hit = hitTestWatchedPlaceables(pt, state.watchedPlaceables);
		const board = document.getElementById("board");
		const nextState = updatePlaceableHoverState({
			hit,
			currentHoveredId: state.hoveredPlaceableId,
			activeHoverAnimators: state.activeHoverAnimators,
			board,
			onTokenLayer: canvas.tokens?.active,
			savedCursor: state.savedCursor,
		});
		state.hoveredPlaceableId = nextState.hoveredPlaceableId;
		state.savedCursor = nextState.savedCursor;
	}

	function onPointerDown(event) {
		if (event.button !== 0) return;

		// Only fire click-to-macro on the token layer; other layers need normal select/edit.
		if (!canvas.tokens?.active) return;

		const pt = canvasEventToLocalPoint(event);
		if (!pt) return;

		const hit = hitTestWatchedPlaceables(pt, state.watchedPlaceables);
		if (!hit) return;
		if (!hit.clickConfig?.length && !hit.macroUuid) return;

		handleWatchedPlaceableClick(hit, {
			clickingPlaceables: state.clickingPlaceables,
			toggleStates: state.toggleStates,
			stopHoverAnimator,
			startHoverAnimator,
			activeHoverAnimators: state.activeHoverAnimators,
			getHoveredPlaceableId: () => state.hoveredPlaceableId,
		});
	}

	function onPointerLeave() {
		const nextState = resetPlaceableHoverState({
			currentHoveredId: state.hoveredPlaceableId,
			activeHoverAnimators: state.activeHoverAnimators,
			board: document.getElementById("board"),
			savedCursor: state.savedCursor,
		});
		state.hoveredPlaceableId = nextState.hoveredPlaceableId;
		state.savedCursor = nextState.savedCursor;
	}

	return {
		onPointerMove,
		onPointerDown,
		onPointerLeave
	};
}
