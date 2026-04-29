/**
 * AppV2 dialog for adding a scene link.
 *
 * Three picker modes:
 *   1. Browse — folder-grouped <select>
 *   2. UUID   — paste a scene ID / UUID
 *   3. Sidebar — click a scene in the Scenes directory sidebar
 */

import { ApplicationV2, HandlebarsApplicationMixin } from "../../time-triggers/core/applications.js";
import { localize } from "../../time-triggers/core/utils.js";
import {
	buildAddLinkContext,
	getFolderPath
} from "../model/add-link-context.js";
import { submitSceneLink } from "../controllers/add-link-submit-controller.js";
import { activateScenePicker } from "./scene-picker-controller.js";

const MODULE_ID = "eidolon-utilities";

export default class AddLinkApplication extends HandlebarsApplicationMixin(ApplicationV2) {
	#scene = null;
	#onComplete = null;
	#activeMode = "browse";
	#sidebarCleanup = null;
	#selectedSidebarId = null;
	#pickerSelectedId = null;

	constructor(options = {}) {
		const { scene, onComplete, ...rest } = options ?? {};
		super(rest);
		this.#scene = scene ?? null;
		this.#onComplete = typeof onComplete === "function" ? onComplete : null;
	}

	static DEFAULT_OPTIONS = foundry.utils.mergeObject(
		super.DEFAULT_OPTIONS,
		{
			id: `${MODULE_ID}-add-scene-link`,
			classes: Array.from(new Set([...(super.DEFAULT_OPTIONS?.classes ?? []), "standard-form", "themed"])),
			window: {
				title: localize("EIDOLON.SceneLinks.AddDialog.Title", "Add Scene Link"),
				resizable: false,
			},
			position: {
				width: 420,
				height: "auto",
			},
		},
		{ inplace: false },
	);

	static PARTS = {
		content: {
			template: `modules/${MODULE_ID}/templates/scene-links-add.html`,
		},
	};

	async _prepareContext() {
		return buildAddLinkContext({
			currentScene: this.#scene,
			scenes: game.scenes
		});
	}

	_onRender(context, options) {
		super._onRender(context, options);
		const root = this.element;
		if (!root) return;

		// Mode switching
		root.querySelectorAll("[data-picker-mode]").forEach((btn) => {
			btn.addEventListener("click", (e) => {
				e.preventDefault();
				this.#switchMode(btn.dataset.pickerMode);
			});
		});

		const hiddenTarget = root.querySelector('input[name="target"]');

		// Browse: searchable scene picker
		activateScenePicker({
			root,
			hiddenTarget,
			currentFolder: getFolderPath(this.#scene),
			onSelect: (id) => {
				this.#pickerSelectedId = id;
			},
			onClose: (handler) => this.addEventListener("close", handler, { once: true })
		});

		// UUID input → sync hidden target
		const uuidInput = root.querySelector('input[name="targetUuid"]');
		if (uuidInput) {
			uuidInput.addEventListener("input", () => {
				if (this.#activeMode !== "uuid") return;
				const raw = uuidInput.value.trim();
				hiddenTarget.value = raw.startsWith("Scene.") ? raw.slice(6) : raw;
			});
		}

		// Reverse link checkbox toggle
		const reverseCheckbox = root.querySelector('input[name="reverse"]');
		const reverseLabelGroup = root.querySelector("[data-reverse-label-group]");
		if (reverseCheckbox && reverseLabelGroup) {
			reverseCheckbox.addEventListener("change", () => {
				reverseLabelGroup.style.display = reverseCheckbox.checked ? "" : "none";
			});
		}

		// Form submit
		const form = root.querySelector("form");
		if (form) form.addEventListener("submit", this.#onSubmit);

		// Cancel button
		root.querySelector('[data-action="cancel"]')?.addEventListener("click", (e) => {
			e.preventDefault();
			this.close();
		});
	}

	_onClose(options) {
		this.#cleanupSidebar();
		super._onClose?.(options);
	}

	// ── Mode switching ───────────────────────────────────────────────────

	#switchMode(mode) {
		this.#activeMode = mode;
		const root = this.element;
		if (!root) return;

		root.querySelectorAll("[data-picker-mode]").forEach((btn) => btn.classList.toggle("active", btn.dataset.pickerMode === mode));
		root.querySelectorAll("[data-panel]").forEach((p) => (p.style.display = p.dataset.panel === mode ? "" : "none"));

		const hiddenTarget = root.querySelector('input[name="target"]');

		if (mode === "browse") {
			// Restore picker's selected value
			if (hiddenTarget && this.#pickerSelectedId) hiddenTarget.value = this.#pickerSelectedId;
			this.#cleanupSidebar();
		} else if (mode === "uuid") {
			const uuidInput = root.querySelector('input[name="targetUuid"]');
			if (uuidInput && hiddenTarget) {
				const raw = uuidInput.value.trim();
				hiddenTarget.value = raw.startsWith("Scene.") ? raw.slice(6) : raw;
			}
			this.#cleanupSidebar();
		} else if (mode === "sidebar") {
			this.#activateSidebarPicker();
		}
	}

	// ── Sidebar picker ───────────────────────────────────────────────────

	#activateSidebarPicker() {
		this.#cleanupSidebar();

		// Switch Foundry sidebar to Scenes tab
		const scenesTab = document.querySelector('#sidebar-tabs [data-tab="scenes"]');
		if (scenesTab) scenesTab.click();

		const sidebar = document.querySelector("#scenes");
		if (!sidebar) return;

		const excludeId = this.#scene?.id;
		const root = this.element;
		const hiddenTarget = root?.querySelector('input[name="target"]');
		const waitingEl = root?.querySelector(".scene-links-picker__sidebar-waiting");
		const selectedEl = root?.querySelector(".scene-links-picker__sidebar-selected");

		const clickHandler = (e) => {
			const entry = e.target.closest(".directory-item.document");
			if (!entry) return;
			const sceneId = entry.dataset.documentId ?? entry.dataset.entryId;
			if (!sceneId || sceneId === excludeId) return;

			const pickedScene = game.scenes.get(sceneId);
			if (!pickedScene) return;

			e.preventDefault();
			e.stopPropagation();

			this.#selectedSidebarId = sceneId;
			if (hiddenTarget) hiddenTarget.value = sceneId;
			if (waitingEl) waitingEl.style.display = "none";
			if (selectedEl) {
				selectedEl.textContent = pickedScene.name;
				selectedEl.style.display = "";
			}
		};

		sidebar.addEventListener("click", clickHandler, true);
		this.#sidebarCleanup = () => sidebar.removeEventListener("click", clickHandler, true);
	}

	#cleanupSidebar() {
		if (this.#sidebarCleanup) {
			this.#sidebarCleanup();
			this.#sidebarCleanup = null;
		}
	}

	// ── Submit ────────────────────────────────────────────────────────────

	#onSubmit = async (event) => {
		event.preventDefault();
		const form = event.currentTarget;
		if (!(form instanceof HTMLFormElement)) return;

		const formData = new FormData(form);
		const targetId = String(formData.get("target") ?? "").trim();
		const label = String(formData.get("label") ?? "").trim();
		const addReverse = form.querySelector('input[name="reverse"]')?.checked ?? false;
		const reverseLabel = String(formData.get("reverseLabel") ?? "").trim();

		const result = await submitSceneLink({
			sourceScene: this.#scene,
			targetId,
			label,
			addReverse,
			reverseLabel
		});
		if (!result.success) return;

		if (this.#onComplete) this.#onComplete();
		this.close();
	};
}
