/**
 * PlaceablePickerApplication — ApplicationV2 window for selecting scene placeables.
 *
 * Provides three selection methods:
 *   1. Tag input with Match Any / Match All mode
 *   2. Canvas click-to-select (pick mode)
 *   3. Visual tile browser grid with thumbnails
 *
 * Returns an array of selector strings to the consumer via callback.
 */

import { ApplicationV2, HandlebarsApplicationMixin } from "../../time-triggers/core/applications.js";
import { MODULE_ID } from "../../time-triggers/core/constants.js";
import { resolveSelector } from "../core/resolver.js";
import { bindPlaceablePickerEvents } from "../controllers/placeable-picker-bindings.js";
import { createPlaceablePickerHighlightController } from "../controllers/placeable-picker-highlight-controller.js";
import {
	addIdSelectorToPickerState,
	createPlaceablePickerState,
	createPlaceablePickerViewModel,
} from "../model/placeable-picker-state.js";

let pickModeApiPromise = null;
let pickModeApi = null;

async function loadPickModeApi() {
	pickModeApiPromise ??= import("./pick-mode.js").then((module) => {
		pickModeApi = module;
		return module;
	});
	return pickModeApiPromise;
}

function cancelLoadedPickMode() {
	pickModeApi?.cancelPickMode?.();
}

export default class PlaceablePickerApplication extends HandlebarsApplicationMixin(ApplicationV2) {
	static APP_ID = `${MODULE_ID}-placeable-picker`;

	static DEFAULT_OPTIONS = foundry.utils.mergeObject(
		super.DEFAULT_OPTIONS,
		{
			id: PlaceablePickerApplication.APP_ID,
			classes: Array.from(
				new Set([...(super.DEFAULT_OPTIONS?.classes ?? []), "eidolon-placeable-picker-window", "themed"])
			),
			tag: "section",
			window: {
				title: "Placeable Picker",
				icon: "fa-solid fa-crosshairs",
				resizable: true,
			},
			position: {
				width: 500,
				height: "auto",
			},
		},
		{ inplace: false },
	);

	static PARTS = {
		content: {
			template: `modules/${MODULE_ID}/templates/placeable-picker.html`,
		},
	};

	/** @type {{selections: string[], placeableType: string, tagMode: string}} */
	#state = createPlaceablePickerState();

	/** @type {boolean} Whether pick mode is active. */
	#pickModeActive = false;

	/** @type {((selectors: string[]) => void) | null} */
	#onApply = null;

	/** @type {(() => void) | null} */
	#onCancel = null;

	/** @type {Promise resolve function for the open() API. */
	#promiseResolve = null;

	#highlightController = null;

	/**
	 * @param {object} options
	 * @param {string[]} [options.selections]  Initial selections
	 * @param {string} [options.placeableType]  "Tile", "Token", etc.
	 * @param {(selectors: string[]) => void} [options.onApply]
	 * @param {() => void} [options.onCancel]
	 */
	constructor(options = {}) {
		super(options);
		this.#state = createPlaceablePickerState(options);
		this.#onApply = options.onApply ?? null;
		this.#onCancel = options.onCancel ?? null;
		this.#highlightController = createPlaceablePickerHighlightController({
			getSelections: () => this.#state.selections,
			getTilePlaceables: () => canvas.tiles?.placeables ?? [],
			resolveSelectorFn: resolveSelector
		});
	}

	// ── Context ───────────────────────────────────────────────────────────

	async _prepareContext() {
		return {
			...createPlaceablePickerViewModel({
				state: this.#state,
				tilePlaceables: canvas.tiles?.placeables ?? [],
				resolveSelector
			}),
			pickModeActive: this.#pickModeActive,
		};
	}

	// ── Render & Events ───────────────────────────────────────────────────

	_onRender(context, options) {
		super._onRender(context, options);
		bindPlaceablePickerEvents({
			root: this.element,
			state: this.#state,
			render: () => this.render({ force: true }),
			togglePickMode: () => this.#togglePickMode(),
			apply: () => this.#doApply(),
			cancel: () => this.#doCancel(),
			highlightController: this.#highlightController,
			getTagger: () => window.Tagger ?? game.modules.get("tagger")?.api,
			getSceneId: () => canvas.scene?.id
		});
		this.#highlightController.refreshSelectionHighlights();
	}

	async _onClose(options) {
		// Clean up pick mode if active
		if (this.#pickModeActive) {
			cancelLoadedPickMode();
			this.#pickModeActive = false;
		}

		this.#highlightController.clearAll();

		// If closed without Apply, treat as cancel
		if (this.#promiseResolve) {
			this.#promiseResolve(null);
			this.#promiseResolve = null;
		}

		return super._onClose(options);
	}

	async #togglePickMode() {
		if (this.#pickModeActive) {
			cancelLoadedPickMode();
			this.#pickModeActive = false;
			this.render({ force: true });
			return;
		}

		const { enterPickMode } = await loadPickModeApi();
		this.#pickModeActive = true;
		enterPickMode({
			placeableType: this.#state.placeableType,
			onPick: (doc) => {
				this.#addIdSelector(doc.id);
			},
			onCancel: () => {
				this.#pickModeActive = false;
				this.render({ force: true });
			},
		});
		this.render({ force: true });
	}

	#addIdSelector(docId) {
		if (addIdSelectorToPickerState(this.#state, docId)) {
			this.render({ force: true });
		}
	}

	// ── Apply / Cancel ──────────────────────────────────────────────────

	#doApply() {
		// Clean up pick mode
		if (this.#pickModeActive) {
			cancelLoadedPickMode();
			this.#pickModeActive = false;
		}
		this.#highlightController.clearAll();

		const result = [...this.#state.selections];

		this.#onApply?.(result);
		if (this.#promiseResolve) {
			this.#promiseResolve(result);
			this.#promiseResolve = null;
		}

		this.close({ force: true });
	}

	#doCancel() {
		// Clean up pick mode
		if (this.#pickModeActive) {
			cancelLoadedPickMode();
			this.#pickModeActive = false;
		}
		this.#highlightController.clearAll();

		this.#onCancel?.();
		if (this.#promiseResolve) {
			this.#promiseResolve(null);
			this.#promiseResolve = null;
		}

		this.close({ force: true });
	}

	// ── Promise-based API ────────────────────────────────────────────────

	/**
	 * Open the picker and return a Promise that resolves with the selected
	 * selector strings (or null if cancelled).
	 *
	 * @param {object} [options]
	 * @param {string[]} [options.selections]  Initial selections
	 * @param {string} [options.placeableType]  Placeable type filter
	 * @returns {Promise<string[] | null>}
	 */
	static open(options = {}) {
		return new Promise((resolve) => {
			const picker = new PlaceablePickerApplication({
				...options,
				onApply: (selectors) => resolve(selectors),
				onCancel: () => resolve(null),
			});
			picker.#promiseResolve = resolve;
			picker.render(true);
		});
	}
}
