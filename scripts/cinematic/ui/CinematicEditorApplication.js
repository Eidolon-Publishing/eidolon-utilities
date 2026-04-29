import { ApplicationV2, HandlebarsApplicationMixin } from "../../time-triggers/core/applications.js";
import { MODULE_ID } from "../../time-triggers/core/constants.js";
import { validateCinematicFromEditor } from "../controllers/cinematic-validation-controller.js";
import { resolveCinematicEditorClose } from "../controllers/cinematic-editor-close-controller.js";
import {
	exportCinematicJsonFromEditor,
	playCinematicFromEditor,
	resetCinematicTrackingFromEditor,
	saveCinematicFromEditor
} from "../controllers/cinematic-editor-toolbar-controller.js";
import { CinematicEditorPlaybackController } from "../controllers/cinematic-editor-playback-controller.js";
import { CinematicPlaybackSubscriptionController } from "../controllers/cinematic-playback-subscription-controller.js";
import { CinematicInsertMenuController } from "../controllers/cinematic-insert-menu-controller.js";
import { createCinematicEditorEventContext } from "../controllers/cinematic-editor-event-context.js";
import { EditorKeyboardShortcutController } from "../controllers/editor-keyboard-shortcut-controller.js";
import { applyTweenChangeToState } from "../controllers/editor-tween-change-controller.js";
import { EditorHistoryStack } from "../model/editor-history.js";
import { EditorTweenChangeBuffer } from "../model/editor-tween-change-buffer.js";
import { CinematicState } from "../model/cinematic-state.js";

import { buildCinematicEditorContext } from "./cinematic-editor-view-model.js";
import { bindCinematicEditorEvents } from "./cinematic-editor-event-binder.js";
import { ensureCinematicEditorPartialsLoaded } from "./cinematic-editor-template-partials.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("cinematic.editor");

export default class CinematicEditorApplication extends HandlebarsApplicationMixin(ApplicationV2) {
	static APP_ID = `${MODULE_ID}-cinematic-editor`;

	static DEFAULT_OPTIONS = foundry.utils.mergeObject(
		super.DEFAULT_OPTIONS,
		{
			id: CinematicEditorApplication.APP_ID,
			classes: Array.from(
				new Set([...(super.DEFAULT_OPTIONS?.classes ?? []), "eidolon-cinematic-editor-window", "themed"])
			),
			tag: "section",
			window: {
				title: "Cinematic Editor",
				icon: "fa-solid fa-film",
				resizable: true,
			},
			position: {
				width: 1100,
				height: "auto",
			},
		},
		{ inplace: false },
	);

	static PARTS = {
		content: {
			template: `modules/${MODULE_ID}/templates/cinematic-editor.html`,
		},
	};

	#scene = null;
	#state = null;
	#selectedPath = null;
	#expandedTweens = new Set();
	#dirty = false;
	#history = new EditorHistoryStack(50);
	#tweenChanges = new EditorTweenChangeBuffer({
		debounceMs: 120,
		onFlush: (change) => {
			const result = applyTweenChangeToState(this.#state, change);
			if (!result.applied) return;
			this.#state = result.state;
			this.#dirty = true;
		}
	});
	#keyboardShortcuts = null;
	#insertMenu = null;
	#playback = null;
	#playbackSubscription = null;

	constructor(options = {}) {
		super(options);
		this.#scene = options.scene ?? canvas.scene ?? null;
		this.#state = CinematicState.fromScene(this.#scene);
		this.#keyboardShortcuts = new EditorKeyboardShortcutController({
			target: document,
			onUndo: () => this.#undo(),
			onRedo: () => this.#redo()
		});
		this.#insertMenu = new CinematicInsertMenuController({
			getRoot: () => this.element
		});
		this.#playback = new CinematicEditorPlaybackController({
			getRoot: () => this.element,
			getActiveSegmentName: () => this.#state.activeSegmentName,
			switchSegment: (name) => {
				this.#state = this.#state.switchSegment(name);
				this.#selectedPath = null;
				this.#expandedTweens.clear();
				this.render({ force: true });
			}
		});
		this.#playbackSubscription = new CinematicPlaybackSubscriptionController({
			getApi: () => game.modules.get(MODULE_ID)?.api?.cinematic,
			onEvent: (event) => this.#onPlaybackEvent(event)
		});
	}

	// ── Context ───────────────────────────────────────────────────────────

	async _prepareContext() {
		await ensureCinematicEditorPartialsLoaded();
		return buildCinematicEditorContext({
			scene: this.#scene,
			state: this.#state,
			selectedPath: this.#selectedPath,
			expandedTweens: this.#expandedTweens,
			dirty: this.#dirty,
			canUndo: this.#canUndo,
			canRedo: this.#canRedo,
			windowWidth: this.position?.width ?? 1100,
		});
	}

	// ── Render & Events ───────────────────────────────────────────────────

	_onRender(context, options) {
		super._onRender(context, options);
		bindCinematicEditorEvents(this.element, this.#createEventContext());

		this.#playbackSubscription.bind();
		this.#playback.restoreAfterRender();

		this.#keyboardShortcuts.bind();
	}

	async close(options = {}) {
		const result = await resolveCinematicEditorClose({
			dirty: this.#dirty,
			force: options.force,
			flushPending: () => { if (this.#tweenChanges.hasPending) this.#tweenChanges.flush(); },
			save: () => this.#onSave(),
			DialogClass: Dialog
		});
		if (!result.proceed) return;
		return super.close(options);
	}

	async _onClose(options) {
		this.#tweenChanges.dispose();
		this.#keyboardShortcuts.dispose();
		this.#playbackSubscription.dispose();
		this.#playback.dispose();
		return super._onClose(options);
	}

	#createEventContext() {
		return createCinematicEditorEventContext({
			getState: () => this.#state,
			getSelectedPath: () => this.#selectedPath,
			getScene: () => this.#scene,
			getExpandedTweens: () => this.#expandedTweens,
			getInsertMenuState: () => this.#insertMenu.state,
			mutate: (fn) => this.#mutate(fn),
			setSelectedPath: (p) => { this.#selectedPath = p; this.render({ force: true }); },
			render: () => this.render({ force: true }),
			switchCinematic: (name) => {
				if (this.#tweenChanges.hasPending) this.#tweenChanges.flush();
				this.#state = this.#state.switchCinematic(name);
				this.#selectedPath = null;
				this.#expandedTweens.clear();
				this.render({ force: true });
			},
			selectSegment: (name) => {
				if (this.#tweenChanges.hasPending) this.#tweenChanges.flush();
				this.#state = this.#state.switchSegment(name);
				this.#selectedPath = null;
				this.#expandedTweens.clear();
				this.render({ force: true });
			},
			queueTweenChange: (idx, patch) => this.#queueTweenChange(idx, patch),
			flushTweenChanges: () => { if (this.#tweenChanges.hasPending) this.#tweenChanges.flush(); },
			flushTweenChangesImmediate: () => {
				this.#tweenChanges.cancelTimer();
				this.#tweenChanges.flush();
			},
			showInsertMenu: (el, idx, lane) => this.#insertMenu.show(el, idx, lane),
			hideInsertMenu: () => this.#insertMenu.hide(),
			save: () => this.#onSave(),
			play: () => this.#onPlay(),
			resetTracking: () => this.#onResetTracking(),
			exportJSON: () => this.#onExportJSON(),
			validate: () => this.#onValidate(),
			undo: () => this.#undo(),
			redo: () => this.#redo(),
		});
	}

	// ── State mutation ────────────────────────────────────────────────────

	#mutate(fn) {
		this.#history.record(this.#state);
		this.#state = fn(this.#state);
		this.#dirty = true;
		this.render({ force: true });
	}

	get #canUndo() { return this.#history.canUndo; }
	get #canRedo() { return this.#history.canRedo; }

	#undo() {
		const previousState = this.#history.undo(this.#state);
		if (!previousState) return;
		this.#state = previousState;
		this.#dirty = true;
		this.render({ force: true });
	}

	#redo() {
		const nextState = this.#history.redo();
		if (!nextState) return;
		this.#state = nextState;
		this.#dirty = true;
		this.render({ force: true });
	}

	#queueTweenChange(tweenIdx, patch) {
		if (this.#selectedPath == null) return;
		this.#tweenChanges.queue({ entryPath: this.#selectedPath, tweenIndex: tweenIdx, patch });
	}

	// ── Toolbar handlers ──────────────────────────────────────────────────

	async #onSave() {
		const result = await saveCinematicFromEditor({
			scene: this.#scene,
			state: this.#state,
			loadState: (scene, cinematicName) => CinematicState.fromScene(scene, cinematicName),
			flushPending: () => { if (this.#tweenChanges.hasPending) this.#tweenChanges.flush(); },
			DialogClass: Dialog
		});
		if (result.status === "saved" || result.status === "reloaded") {
			this.#state = result.state;
			this.#dirty = result.dirty;
			if (result.resetHistory) this.#history.reset();
			if (result.notify) ui.notifications?.info?.(result.notify);
			this.render({ force: true });
		}
	}

	async #onPlay() {
		await playCinematicFromEditor({
			sceneId: this.#scene?.id,
			cinematicName: this.#state.activeCinematicName,
			api: game.modules.get(MODULE_ID)?.api?.cinematic
		});
	}

	async #onResetTracking() {
		await resetCinematicTrackingFromEditor({
			sceneId: this.#scene?.id,
			cinematicName: this.#state.activeCinematicName,
			api: game.modules.get(MODULE_ID)?.api?.cinematic
		});
	}

	async #onExportJSON() {
		await exportCinematicJsonFromEditor({
			data: this.#state.toJSON(),
			clipboard: navigator.clipboard,
			DialogClass: Dialog
		});
	}

	#onValidate() {
		validateCinematicFromEditor({
			data: this.#state.toJSON(),
			DialogClass: Dialog
		});
	}

	// ── Playback progress ────────────────────────────────────────────────

	#onPlaybackEvent(ev) {
		logger.debug("Playback event.", { type: ev.type, event: ev });
		this.#playback.handleEvent(ev);
	}
}
