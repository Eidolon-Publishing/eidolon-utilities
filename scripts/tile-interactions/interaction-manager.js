/**
 * Placeable Interaction Manager (singleton)
 *
 * Watches tiles AND drawings flagged with hover effects, click animations,
 * and/or click-to-macro.
 * - Hover: persistent TileAnimator per placeable, starts in "idle" state on
 *   canvasReady, transitions to "hover" on pointer enter, back to "idle" on leave.
 * - Click bounce: plays forward + reverse tween, both commit:false.
 * - Click toggle: plays forward or reverse tween, commit:true, persists toggle state.
 * - Click macro: executes a Foundry macro UUID after click animations finish.
 *
 * Listeners are bubble-phase on #board so cinematic capture-phase listeners
 * take priority.
 */

import {
	startHoverAnimator as startHoverAnimatorForMap,
	stopHoverAnimator as stopHoverAnimatorForMap
} from "./controllers/hover-animation-controller.js";
import { createBoardPointerController } from "./controllers/board-pointer-controller.js";
import { createInteractionSession } from "./controllers/interaction-session.js";
import { scanCanvasInteractionPlaceables } from "./model/canvas-placeable-scanner.js";
export { readUnifiedConfig } from "./model/unified-animation-config.js";
import {
	attachBoardInteractionListeners,
	detachBoardInteractionListeners
} from "./ui/board-interaction-listeners.js";

// ── State ──────────────────────────────────────────────────────────────

/**
 * @typedef {object} WatchedEntry
 * @property {Document} doc  Tile or Drawing document
 * @property {PlaceableObject} placeable  The PIXI placeable
 * @property {object|null} animConfig  Unified animation config
 * @property {Array|null} clickConfig  Click tween configs
 * @property {string|null} macroUuid  Click-to-macro UUID
 * @property {"tile"|"drawing"} placeableType
 */

/** Bound listener references for cleanup. */
let boardListenerBindings = {
	pointerMove: null,
	pointerDown: null,
	pointerLeave: null
};

const session = createInteractionSession({
	startHoverAnimator: startHoverAnimatorForMap,
	stopHoverAnimator: stopHoverAnimatorForMap
});

const boardPointerController = createBoardPointerController({
	state: session.state,
	startHoverAnimator: session.startAnimator,
	stopHoverAnimator: session.stopAnimator
});

// ── Internal: register a placeable into the watched set ────────────────

/**
 * Parse a document's config and add to watched set if it has interactions.
 * @param {Document} doc
 * @param {PlaceableObject} placeable
 * @param {"tile"|"drawing"} placeableType
 */
function registerPlaceable(doc, placeable, placeableType) {
	session.registerPlaceable(doc, placeable, placeableType);
}

// ── Public API ─────────────────────────────────────────────────────────

/**
 * Rebuild the watched placeables map from the current scene.
 * Called on canvasReady.
 */
export function rebuild() {
	session.resetForRebuild();
	detachCurrentBoardListeners();
	scanCanvasInteractionPlaceables(canvas, registerPlaceable);

	// Install listeners only if there are watched placeables
	if (!session.hasWatchedPlaceables) return;

	attachCurrentBoardListeners();
}

/**
 * Public alias for rebuilding tile/drawing interactions after macros or tools
 * create, delete, or substantially retag placeables on the current canvas.
 */
export function refreshInteractions() {
	rebuild();
}

/**
 * Re-read a tile's flag and update/remove from watched set.
 * Called on updateTile.
 */
export function updateTile(doc) {
	updatePlaceable(doc, "tile");
}

/**
 * Remove a tile from watched set and clean up.
 * Called on deleteTile.
 */
export function removeTile(doc) {
	removePlaceable(doc);
}

/**
 * Re-read a drawing's flag and update/remove from watched set.
 * Called on updateDrawing.
 */
export function updateDrawing(doc) {
	updatePlaceable(doc, "drawing");
}

/**
 * Remove a drawing from watched set and clean up.
 * Called on deleteDrawing.
 */
export function removeDrawing(doc) {
	removePlaceable(doc);
}

// ── Internal update/remove ─────────────────────────────────────────────

function updatePlaceable(doc, placeableType) {
	session.updatePlaceable(doc, placeableType);
	syncListeners();
}

function removePlaceable(doc) {
	session.removePlaceable(doc);
	syncListeners();
}

/**
 * Ensure listeners match the current watched-placeable set.
 */
function syncListeners() {
	if (!session.hasWatchedPlaceables) {
		detachCurrentBoardListeners();
		return;
	}
	if (boardListenerBindings.pointerMove) return; // already attached
	attachCurrentBoardListeners();
}

function attachCurrentBoardListeners() {
	const board = document.getElementById("board");
	boardListenerBindings = attachBoardInteractionListeners(board, {
		onPointerMove: boardPointerController.onPointerMove,
		onPointerDown: boardPointerController.onPointerDown,
		onPointerLeave: boardPointerController.onPointerLeave
	});
}

function detachCurrentBoardListeners() {
	const board = document.getElementById("board");
	boardListenerBindings = detachBoardInteractionListeners(board, boardListenerBindings);
}
