export function attachBoardInteractionListeners(board, {
	onPointerMove,
	onPointerDown,
	onPointerLeave
}) {
	if (!(board instanceof HTMLElement)) {
		return {
			pointerMove: null,
			pointerDown: null,
			pointerLeave: null
		};
	}

	board.addEventListener("pointermove", onPointerMove);
	board.addEventListener("pointerdown", onPointerDown);
	board.addEventListener("pointerleave", onPointerLeave);
	return {
		pointerMove: onPointerMove,
		pointerDown: onPointerDown,
		pointerLeave: onPointerLeave
	};
}

export function detachBoardInteractionListeners(board, bindings) {
	if (board instanceof HTMLElement) {
		if (bindings?.pointerMove) board.removeEventListener("pointermove", bindings.pointerMove);
		if (bindings?.pointerDown) board.removeEventListener("pointerdown", bindings.pointerDown);
		if (bindings?.pointerLeave) board.removeEventListener("pointerleave", bindings.pointerLeave);
	}
	return {
		pointerMove: null,
		pointerDown: null,
		pointerLeave: null
	};
}
