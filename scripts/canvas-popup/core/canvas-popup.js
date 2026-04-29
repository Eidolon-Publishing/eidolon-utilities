/**
 * CanvasPopup — a canvas-anchored HTML popup primitive.
 *
 * Positions a DOM element relative to a canvas coordinate, placeable, or document.
 * Tracks pan/zoom via the canvasPan hook and scales with the canvas.
 * Dismisses on click-outside or Escape by default.
 *
 * This is a generic container — it has zero knowledge of its content.
 */

import { resolveCanvasPopupAnchor } from "./anchor-model.js";
import { attachCanvasPopupDismissals } from "./canvas-popup-dismissals.js";
import {
	applyCanvasPopupContentWidth,
	createCanvasPopupDom,
	removeCanvasPopupElement,
	revealCanvasPopupElement,
	setCanvasPopupContent
} from "./canvas-popup-dom.js";
import {
	INITIAL_POPUP_SCREEN_POSITION,
	repositionCanvasPopup
} from "./popup-positioner.js";
import { createCanvasPopupEventBus } from "./canvas-popup-events.js";
import { CanvasPopupTrackingController } from "./canvas-popup-tracking.js";
import { createLogger } from "../../common/observability/logger.js";

/** @type {Set<CanvasPopup>} All mounted instances. */
const instances = new Set();
const logger = createLogger("canvas-popup.core");

export class CanvasPopup {
	/**
	 * @param {object} options
	 * @param {{ x: number, y: number } | { placeable: PlaceableObject } | { document: object }} options.anchor
	 * @param {{ x?: number, y?: number }} [options.offset]
	 * @param {"left" | "center" | "right"} [options.anchorX]
	 * @param {"top" | "center" | "bottom"} [options.anchorY]
	 * @param {"grid" | "canvas" | "screen"} [options.sizeUnit]
	 * @param {{ clickOutside?: boolean, rightClickOutside?: boolean, escape?: boolean }} [options.dismiss]
	 * @param {string} [options.cssClass]
	 * @param {boolean} [options.animate]
	 * @param {number | "anchor"} [options.width]
	 * @param {boolean} [options.clampToViewport]
	 * @param {HTMLElement | string} [options.content]
	 */
	constructor(options = {}) {
		this._anchor = resolveCanvasPopupAnchor(options.anchor);
		this._offset = { x: options.offset?.x ?? 0, y: options.offset?.y ?? 0 };
		this._anchorX = options.anchorX ?? "left";
		this._anchorY = options.anchorY ?? "top";
		this._sizeUnit = options.sizeUnit ?? "grid";
		this._dismiss = {
			clickOutside: options.dismiss?.clickOutside ?? true,
			rightClickOutside: options.dismiss?.rightClickOutside ?? false,
			escape: options.dismiss?.escape ?? true,
		};
		this._cssClass = options.cssClass ?? "";
		this._animate = options.animate ?? true;
		this._width = options.width ?? null;
		this._clampToViewport = options.clampToViewport ?? true;
		this._initialContent = options.content ?? null;

		/** @type {HTMLElement | null} */
		this.element = null;

		/** @type {boolean} */
		this.isOpen = false;

		this._cleanups = [];
		this._events = createCanvasPopupEventBus({ logger });
		this._tracking = new CanvasPopupTrackingController();
		this._lastScreenPos = { ...INITIAL_POPUP_SCREEN_POSITION };
	}

	// ── Public API ────────────────────────────────────────────────────────

	/**
	 * Append popup to the DOM and start tracking.
	 * @returns {this}
	 */
	mount() {
		if (this.isOpen) return this;

		const { root, contentWrap } = createCanvasPopupDom({ cssClass: this._cssClass });
		this.element = root;
		this._contentWrap = contentWrap;

		applyCanvasPopupContentWidth({
			contentWrap,
			width: this._width,
			anchor: this._anchor,
			sizeUnit: this._sizeUnit
		});

		if (this._initialContent) {
			this.setContent(this._initialContent);
		}

		document.body.appendChild(root);
		this.reposition();
		revealCanvasPopupElement(root, this._animate);

		this._tracking.bind(this._anchor, () => this.reposition());

		// Dismissal handlers
		const dismissFn = (reason) => {
			this._emit("dismiss", reason);
			this.destroy();
		};

		this._cleanups.push(...attachCanvasPopupDismissals({
			root,
			dismiss: this._dismiss,
			onDismiss: dismissFn
		}));

		this.isOpen = true;
		instances.add(this);
		this._emit("open");

		return this;
	}

	/**
	 * Remove from DOM and clean up everything. Idempotent.
	 */
	destroy() {
		if (!this.isOpen) return;
		this.isOpen = false;
		instances.delete(this);

		// Cleanup dismissal handlers
		for (const fn of this._cleanups) fn();
		this._cleanups.length = 0;

		this._tracking.dispose();

		const el = this.element;
		if (!el) return;

		removeCanvasPopupElement(el, this._animate);
		this.element = null;
		this._contentWrap = null;
		this._emit("close");
	}

	/**
	 * Replace inner content.
	 * @param {HTMLElement | string} content
	 */
	setContent(content) {
		if (!this._contentWrap) {
			this._initialContent = content;
			return;
		}
		setCanvasPopupContent(this._contentWrap, content);
	}

	/**
	 * Change the anchor point.
	 * @param {{ x: number, y: number } | { placeable: PlaceableObject } | { document: object }} newAnchor
	 */
	setAnchor(newAnchor) {
		this._anchor = resolveCanvasPopupAnchor(newAnchor);
		if (this.isOpen) this._tracking.syncAnchor(this._anchor);

		this._lastScreenPos = { ...INITIAL_POPUP_SCREEN_POSITION };
		this.reposition();
	}

	/**
	 * Force recalculate position. Auto-called on canvasPan and ticker.
	 */
	reposition() {
		if (!this.element) return;
		const result = repositionCanvasPopup({
			element: this.element,
			anchor: this._anchor,
			offset: this._offset,
			anchorX: this._anchorX,
			anchorY: this._anchorY,
			sizeUnit: this._sizeUnit,
			clampToViewport: this._clampToViewport,
			lastScreenPos: this._lastScreenPos
		});
		this._lastScreenPos = result.lastScreenPos;
		if (result.moved) this._emit("reposition", result.position);
	}

	// ── Event emitter ─────────────────────────────────────────────────────

	/**
	 * Register a lifecycle callback.
	 * @param {"open" | "close" | "dismiss" | "reposition"} event
	 * @param {Function} fn
	 * @returns {this}
	 */
	on(event, fn) {
		this._events.on(event, fn);
		return this;
	}

	/**
	 * Unregister a lifecycle callback.
	 * @param {"open" | "close" | "dismiss" | "reposition"} event
	 * @param {Function} fn
	 * @returns {this}
	 */
	off(event, fn) {
		this._events.off(event, fn);
		return this;
	}

	// ── Static ────────────────────────────────────────────────────────────

	/**
	 * Destroy all mounted popup instances.
	 */
	static destroyAll() {
		for (const popup of [...instances]) {
			popup.destroy();
		}
	}

	// ── Internal ──────────────────────────────────────────────────────────

	/**
	 * Emit a lifecycle event.
	 * @param {string} event
	 * @param  {...any} args
	 */
	_emit(event, ...args) {
		this._events.emit(this, event, ...args);
	}
}
