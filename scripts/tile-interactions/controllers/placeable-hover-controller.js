export function updatePlaceableHoverState({
	hit,
	currentHoveredId,
	activeHoverAnimators,
	board,
	onTokenLayer,
	savedCursor,
}) {
	const hitId = hit?.doc.id ?? null;
	if (hitId === currentHoveredId) {
		return { hoveredPlaceableId: currentHoveredId, savedCursor };
	}

	if (currentHoveredId) {
		activeHoverAnimators.get(currentHoveredId)?.setState("idle");
	}

	if (hitId) {
		activeHoverAnimators.get(hitId)?.setState("hover");
	}

	const cursorFlag = hit?.animConfig?.cursor;
	const hasClickAction = !!(hit?.clickConfig?.length || hit?.macroUuid);
	const showCursor = !!(onTokenLayer && hitId && (cursorFlag === true || (cursorFlag !== false && hasClickAction)));

	let nextSavedCursor = savedCursor;
	if (showCursor) {
		if (nextSavedCursor === null) {
			nextSavedCursor = board?.style.cursor ?? "";
		}
		if (board) board.style.cursor = "pointer";
	} else if (nextSavedCursor !== null) {
		if (board) board.style.cursor = nextSavedCursor;
		nextSavedCursor = null;
	}

	return { hoveredPlaceableId: hitId, savedCursor: nextSavedCursor };
}

export function resetPlaceableHoverState({
	currentHoveredId,
	activeHoverAnimators,
	board,
	savedCursor,
}) {
	if (currentHoveredId) {
		activeHoverAnimators.get(currentHoveredId)?.setState("idle");
	}

	if (savedCursor !== null) {
		if (board) board.style.cursor = savedCursor;
		savedCursor = null;
	}

	return { hoveredPlaceableId: null, savedCursor };
}
