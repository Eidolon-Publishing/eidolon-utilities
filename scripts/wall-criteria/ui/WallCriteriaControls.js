import { getSceneCriteria, getSceneCriteriaCategories } from "../../scene-criteria/core/storage.js";
import { getCriteriaSurfacesEnabled } from "../../scene-criteria/core/settings.js";
import { localize } from "../../time-triggers/core/utils.js";
import { asHTMLElement, readFormData } from "../../common/ui/foundry-compat.js";
import {
	getWallCriteriaState,
	setWallCriteriaState,
	storeBaseWallState,
	upsertWallCriteriaMapping,
	retargetWallCriteriaMapping,
	removeWallCriteriaMapping,
	storeCurrentWallCriteriaSelection,
	migrateWallCriteriaCategoriesToKeys,
	sanitizeWallConfigPayload,
	computeCriteriaMappingKey
} from "../core/storage.js";

const ROOT_CLASS = "eidolon-wall-criteria";
const SWITCHER_CLASS = "eidolon-wall-criteria-main-switcher";
const BASE_SELECT_VALUE = "__eidolon_default__";
const managerDialogs = new WeakMap();

export function registerWallCriteriaControls() {
	Hooks.on("renderWallConfig", handleWallConfigRender);
}

function handleWallConfigRender(app, html) {
	const root = asHTMLElement(html);
	if (!root) return;

	root.querySelectorAll(`.${ROOT_CLASS}, .${SWITCHER_CLASS}`).forEach((node) => node.remove());
	if (!getCriteriaSurfacesEnabled()) return;

	try {
		enhanceWallConfig(app, root);
	} catch (error) {
		console.error("eidolon-utilities | Failed to enhance WallConfig UI", error);
	}
}

function enhanceWallConfig(app, root) {
	const form =
		app?.form instanceof HTMLFormElement
			? app.form
			: root instanceof HTMLFormElement
				? root
				: root?.closest?.("form") ?? root.querySelector("form");
	if (!(form instanceof HTMLFormElement)) return;

	const wall = getWallDocument(app);
	if (!wall) return;
	const persistedWall = getPersistedWallDocument(wall);
	const activeWall = persistedWall ?? wall;
	const scene = activeWall?.parent ?? null;

	const categoriesRaw = scene ? getSceneCriteriaCategories(scene) : [];
	const categoriesWithValues = categoriesRaw.filter(
		(category) => Array.isArray(category?.values) && category.values.length > 0
	);
	const categoryNameLookup = buildCategoryNameLookup(categoriesRaw);
	const categoryOrder = categoriesRaw
		.map((category) => (typeof category?.id === "string" ? category.id : null))
		.filter(Boolean);
	const sceneCriteria = scene ? getSceneCriteria(scene) : [];

	let state = getWallCriteriaState(activeWall);
	const migratedState = migrateWallCriteriaCategoriesToKeys(state, sceneCriteria);
	if (JSON.stringify(migratedState) !== JSON.stringify(state)) {
		state = migratedState;
		void setWallCriteriaState(activeWall, migratedState).catch((error) => {
			console.warn("eidolon-utilities | Failed to persist migrated wall criteria keys", error);
		});
	}

	const fieldset = document.createElement("fieldset");
	fieldset.className = `eidolon-light-criteria ${ROOT_CLASS}`;

	const legend = document.createElement("legend");
	legend.textContent = localize("EIDOLON.WallCriteria.Legend", "Scene Criteria Walls");
	fieldset.appendChild(legend);

	const description = document.createElement("p");
	description.classList.add("notes");
	description.textContent = localize(
		"EIDOLON.WallCriteria.Description",
		"Capture a base wall state, then map criteria values to wall restrictions and door states."
	);
	fieldset.appendChild(description);

	const controlsRow = document.createElement("div");
	controlsRow.classList.add("eidolon-light-criteria__controls");

	const setBaseButton = document.createElement("button");
	setBaseButton.type = "button";
	setBaseButton.classList.add("eidolon-light-criteria__button");
	setBaseButton.textContent = localize("EIDOLON.WallCriteria.SetBase", "Set Base");
	controlsRow.appendChild(setBaseButton);

	const createButton = document.createElement("button");
	createButton.type = "button";
	createButton.classList.add("eidolon-light-criteria__button");
	createButton.textContent = localize("EIDOLON.WallCriteria.CreateMapping", "Add Criteria Mapping");
	controlsRow.appendChild(createButton);

	fieldset.appendChild(controlsRow);

	const statusLine = document.createElement("p");
	statusLine.classList.add("notes", "eidolon-light-criteria__status");
	fieldset.appendChild(statusLine);

	const switcherRegion = document.createElement("div");
	switcherRegion.className = `eidolon-light-criteria-main-switcher ${SWITCHER_CLASS}`;

	const switcher = document.createElement("div");
	switcher.classList.add("eidolon-light-criteria__switcher");
	switcherRegion.appendChild(switcher);

	const switcherLabel = document.createElement("label");
	switcherLabel.classList.add("eidolon-light-criteria__switcher-label");
	const selectId = `${app?.id ?? activeWall?.id ?? "eidolon-wall"}-mapping-select`;
	switcherLabel.htmlFor = selectId;
	switcherLabel.textContent = localize("EIDOLON.WallCriteria.SelectLabel", "Criteria Mapping");
	switcher.appendChild(switcherLabel);

	const switcherControls = document.createElement("div");
	switcherControls.classList.add("eidolon-light-criteria__switcher-controls");
	switcher.appendChild(switcherControls);

	const mappingSelect = document.createElement("select");
	mappingSelect.id = selectId;
	mappingSelect.classList.add("eidolon-light-criteria__select");
	switcherControls.appendChild(mappingSelect);

	const applyButton = document.createElement("button");
	applyButton.type = "button";
	applyButton.classList.add("eidolon-light-criteria__button", "secondary");
	applyButton.textContent = localize("EIDOLON.WallCriteria.Apply", "Apply");
	switcherControls.appendChild(applyButton);

	const actionsMenu = document.createElement("details");
	actionsMenu.classList.add("eidolon-light-criteria__menu");
	switcherControls.appendChild(actionsMenu);

	const actionsSummary = document.createElement("summary");
	actionsSummary.classList.add("eidolon-light-criteria__menu-toggle");
	actionsSummary.innerHTML = '<i class="fa-solid fa-ellipsis-vertical" inert=""></i>';
	actionsSummary.setAttribute("aria-label", localize("EIDOLON.WallCriteria.MoreActions", "More actions"));
	actionsMenu.appendChild(actionsSummary);

	const menuList = document.createElement("div");
	menuList.classList.add("eidolon-light-criteria__menu-list");
	actionsMenu.appendChild(menuList);

	const updateButton = document.createElement("button");
	updateButton.type = "button";
	updateButton.classList.add("eidolon-light-criteria__menu-item");
	updateButton.textContent = localize(
		"EIDOLON.WallCriteria.UpdateSelected",
		"Save current config to selected"
	);
	menuList.appendChild(updateButton);

	const editCriteriaButton = document.createElement("button");
	editCriteriaButton.type = "button";
	editCriteriaButton.classList.add("eidolon-light-criteria__menu-item");
	editCriteriaButton.textContent = localize(
		"EIDOLON.WallCriteria.EditSelectedCriteria",
		"Edit selected mapping criteria"
	);
	menuList.appendChild(editCriteriaButton);

	const removeButton = document.createElement("button");
	removeButton.type = "button";
	removeButton.classList.add("eidolon-light-criteria__menu-item", "danger");
	removeButton.textContent = localize("EIDOLON.WallCriteria.RemoveSelected", "Delete selected mapping");
	menuList.appendChild(removeButton);

	const switcherEmptyState = document.createElement("p");
	switcherEmptyState.classList.add("notes", "eidolon-light-criteria-main-switcher__empty");
	switcherEmptyState.textContent = localize(
		"EIDOLON.WallCriteria.ActiveRequiresBase",
		"Set Base Wall State to enable mapping selection and actions."
	);
	switcherRegion.appendChild(switcherEmptyState);

	const creationSection = document.createElement("div");
	creationSection.classList.add("eidolon-light-criteria__creation");
	creationSection.hidden = true;

	const selectionIntro = document.createElement("p");
	selectionIntro.classList.add("notes");
	selectionIntro.textContent = localize(
		"EIDOLON.WallCriteria.CreateDescription",
		"Assign scene criteria values to map the current wall configuration."
	);
	creationSection.appendChild(selectionIntro);

	const categoryList = document.createElement("div");
	categoryList.classList.add("eidolon-light-criteria__category-list");
	creationSection.appendChild(categoryList);

	for (const category of categoriesWithValues) {
		const categoryRow = document.createElement("label");
		categoryRow.classList.add("eidolon-light-criteria__category");

		const nameSpan = document.createElement("span");
		nameSpan.classList.add("eidolon-light-criteria__category-name");
		nameSpan.textContent = category.name?.trim?.()
			? category.name.trim()
			: localize("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category");
		categoryRow.appendChild(nameSpan);

		const select = document.createElement("select");
		select.dataset.categoryId = category.id;
		select.classList.add("eidolon-light-criteria__category-select");

		const placeholderOption = document.createElement("option");
		placeholderOption.value = "";
		placeholderOption.textContent = localize("EIDOLON.WallCriteria.IgnoreCategory", "Ignore");
		select.appendChild(placeholderOption);

		for (const value of category.values) {
			const option = document.createElement("option");
			option.value = value;
			option.textContent = value;
			select.appendChild(option);
		}

		categoryRow.appendChild(select);
		categoryList.appendChild(categoryRow);
	}

	const creationActions = document.createElement("div");
	creationActions.classList.add("eidolon-light-criteria__creation-actions");
	creationSection.appendChild(creationActions);

	const saveMappingButton = document.createElement("button");
	saveMappingButton.type = "button";
	saveMappingButton.classList.add("eidolon-light-criteria__button", "primary");
	saveMappingButton.textContent = localize("EIDOLON.WallCriteria.SaveMapping", "Save Mapping");
	creationActions.appendChild(saveMappingButton);

	const cancelMappingButton = document.createElement("button");
	cancelMappingButton.type = "button";
	cancelMappingButton.classList.add("eidolon-light-criteria__button", "secondary");
	cancelMappingButton.textContent = localize("EIDOLON.WallCriteria.Cancel", "Cancel");
	creationActions.appendChild(cancelMappingButton);

	if (categoriesRaw.length === 0) {
		const warning = document.createElement("p");
		warning.classList.add("notification", "warning", "eidolon-light-criteria__warning");
		warning.textContent = localize(
			"EIDOLON.WallCriteria.NoCategoriesWarning",
			"This scene has no criteria configured. Add criteria under Scene -> Criteria to enable criteria-driven wall states."
		);
		fieldset.appendChild(warning);
	} else if (categoriesWithValues.length === 0) {
		const warning = document.createElement("p");
		warning.classList.add("notification", "warning", "eidolon-light-criteria__warning");
		warning.textContent = localize(
			"EIDOLON.WallCriteria.NoValuesWarning",
			"Criteria exist, but none define selectable values. Add values in Scene -> Criteria."
		);
		fieldset.appendChild(warning);
	}

	fieldset.appendChild(creationSection);

	const mount = findMountPoint(root);
	if (!mount) return;
	mount.appendChild(switcherRegion);
	fieldset.hidden = true;
	ensureManagerHeaderButton(app, { fieldset, homeContainer: mount });

	let editingMappingId = null;
	let selectedMappingId = resolveInitialMappingSelection(state);

	const refresh = ({ preserveCreation = false } = {}) => {
		populateMappingSelector(mappingSelect, state, categoryNameLookup, selectedMappingId, { categoryOrder });
		selectedMappingId = mappingSelect.value;
		updateStatus(statusLine, state);
		updateActiveMappingVisibility({ switcher, emptyState: switcherEmptyState, state });
		syncMappingSwitcherState({
			mappingSelect,
			applyButton,
			updateButton,
			editCriteriaButton,
			removeButton,
			actionsMenu,
			state
		});
		if (!preserveCreation && !creationSection.hidden) {
			creationSection.hidden = true;
			editingMappingId = null;
			resetCategorySelections(categoryList);
		}
	};

	setBaseButton.addEventListener("click", async () => {
		const config = captureWallFormConfig(form, activeWall);
		state = await storeBaseWallState(activeWall, config);
		selectedMappingId = BASE_SELECT_VALUE;
		refresh();
	});

	createButton.addEventListener("click", () => {
		editingMappingId = null;
		resetCategorySelections(categoryList);
		creationSection.hidden = false;
	});

	cancelMappingButton.addEventListener("click", () => {
		creationSection.hidden = true;
		editingMappingId = null;
		resetCategorySelections(categoryList);
	});

	saveMappingButton.addEventListener("click", async () => {
		try {
			const categories = readCategorySelections(categoryList);
			const config = captureWallFormConfig(form, activeWall);
			state = editingMappingId
				? await retargetWallCriteriaMapping(activeWall, editingMappingId, categories, config)
				: await upsertWallCriteriaMapping(activeWall, categories, config);
			selectedMappingId = editingMappingId ? editingMappingId : findMappingIdByCategories(state, categories) ?? "";
			creationSection.hidden = true;
			editingMappingId = null;
			resetCategorySelections(categoryList);
			refresh();
		} catch (error) {
			ui.notifications?.error?.(error?.message ?? "Unable to save wall criteria mapping.");
		}
	});

	mappingSelect.addEventListener("change", () => {
		selectedMappingId = mappingSelect.value;
		syncMappingSwitcherState({
			mappingSelect,
			applyButton,
			updateButton,
			editCriteriaButton,
			removeButton,
			actionsMenu,
			state
		});
	});

	applyButton.addEventListener("click", async () => {
		if (!selectedMappingId) return;
		const targetConfig =
			selectedMappingId === BASE_SELECT_VALUE
				? state.base
				: getMappingById(state, selectedMappingId)?.config ?? null;
		if (!targetConfig) return;

		applyWallConfigToForm(form, targetConfig);
		await persistCurrentSelection(activeWall, state, selectedMappingId);
	});

	updateButton.addEventListener("click", async () => {
		try {
			const config = captureWallFormConfig(form, activeWall);
			if (selectedMappingId === BASE_SELECT_VALUE) {
				state = await storeBaseWallState(activeWall, config);
			} else if (selectedMappingId) {
				const mapping = getMappingById(state, selectedMappingId);
				if (!mapping) return;
				state = await upsertWallCriteriaMapping(activeWall, mapping.categories, config, { label: mapping.label ?? null });
			}
			refresh();
		} catch (error) {
			ui.notifications?.error?.(error?.message ?? "Unable to update wall criteria state.");
		}
	});

		editCriteriaButton.addEventListener("click", () => {
			if (!selectedMappingId || selectedMappingId === BASE_SELECT_VALUE) return;
			const mapping = getMappingById(state, selectedMappingId);
			if (!mapping) return;
			openManagerDialog(app, { fieldset, homeContainer: mount });
			editingMappingId = mapping.id;
			creationSection.hidden = false;
			setCategorySelections(categoryList, mapping.categories);
		});

	removeButton.addEventListener("click", async () => {
		if (!selectedMappingId || selectedMappingId === BASE_SELECT_VALUE) return;
		state = await removeWallCriteriaMapping(activeWall, selectedMappingId);
		selectedMappingId = resolveInitialMappingSelection(state);
		refresh();
	});

		refresh();
		app.setPosition?.({ height: "auto" });
}

function ensureManagerHeaderButton(app, { fieldset, homeContainer }) {
	const appRoot = resolveApplicationRoot(app, homeContainer);
	if (!(appRoot instanceof HTMLElement)) return;

	const header = appRoot.querySelector(".window-header");
	if (!(header instanceof HTMLElement)) return;

	let button = header.querySelector('[data-eidolon-action="open-wall-criteria-manager"]');
	if (!(button instanceof HTMLElement)) {
		button = createHeaderActionControl(header, {
			action: "open-wall-criteria-manager",
			tooltip: localize("EIDOLON.WallCriteria.OpenManager", "Open Scene Criteria Walls"),
			iconClass: "fa-solid fa-sliders"
		});
		const insertBefore = findHeaderInsertAnchor(header);
		if (insertBefore) {
			insertBefore.before(button);
		} else {
			header.append(button);
		}
	}

	button.onclick = (event) => {
		event.preventDefault();
		event.stopPropagation();
		openManagerDialog(app, { fieldset, homeContainer });
	};
}

function createHeaderActionControl(header, { action, tooltip, iconClass }) {
	const usesLegacyControls = Boolean(header.querySelector(".header-button.control"));

	if (usesLegacyControls) {
		const control = document.createElement("a");
		control.classList.add("header-button", "control");
		control.dataset.eidolonAction = action;
		control.dataset.tooltip = tooltip;
		control.dataset.tooltipDirection = "UP";
		control.setAttribute("aria-label", tooltip);
		control.setAttribute("role", "button");
		control.href = "#";
		control.innerHTML = `<i class="${iconClass}"></i>`;
		return control;
	}

	const control = document.createElement("button");
	control.type = "button";
	control.classList.add("header-control");
	control.dataset.eidolonAction = action;
	control.dataset.tooltip = tooltip;
	control.setAttribute("aria-label", tooltip);
	control.innerHTML = `<i class="${iconClass}" inert=""></i>`;
	return control;
}

function findHeaderInsertAnchor(header) {
	return header.querySelector(".header-button.control.send-to-taskbar")
		?? header.querySelector(".header-button.control.close")
		?? header.querySelector('[data-action="toggleControls"]')
		?? header.querySelector("button.close")
		?? header.querySelector('[data-action="close"]');
}

function openManagerDialog(app, { fieldset, homeContainer }) {
	const existing = managerDialogs.get(app);
	if (existing?.rendered) {
		existing.bringToTop?.();
		return;
	}

	const onRender = (...args) => {
		const root = findDialogRoot(args);
		const host = root?.querySelector?.(".eidolon-light-criteria-manager-host");
		if (!(host instanceof HTMLElement)) return;
		fieldset.hidden = false;
		host.appendChild(fieldset);
	};

	const onClose = () => {
		fieldset.remove();
		fieldset.hidden = true;
		managerDialogs.delete(app);
		requestAnimationFrame(() => {
			app.setPosition?.({ height: "auto" });
		});
	};

	const title = localize("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls");
	const content = '<div class="eidolon-light-criteria-manager-host"></div>';
	const closeLabel = localize("EIDOLON.WallCriteria.Close", "Close");

	const DialogV2 = foundry?.applications?.api?.DialogV2;
	if (typeof DialogV2?.wait === "function") {
		try {
			let didClose = false;
			const closeOnce = () => {
				if (didClose) return;
				didClose = true;
				onClose();
			};

			managerDialogs.set(app, {
				rendered: true,
				bringToTop: () => {}
			});

			void DialogV2.wait({
				window: { title },
				content,
				buttons: [{ action: "close", label: closeLabel, default: true }],
				render: (...args) => onRender(...args),
				close: closeOnce,
				rejectClose: false
			}).catch((error) => {
				console.warn("eidolon-utilities | DialogV2 wall manager failed, falling back to Dialog", error);
				closeOnce();
			});
			return;
		} catch (error) {
			console.warn("eidolon-utilities | DialogV2 wall manager failed, falling back to Dialog", error);
			onClose();
		}
	}

	const DialogClass = globalThis.Dialog;
	if (typeof DialogClass !== "function") return;

	const dialog = new DialogClass(
		{
			title,
			content,
			buttons: {
				close: {
					label: closeLabel
				}
			},
			render: (...args) => onRender(...args),
			close: onClose
		},
		{
			width: 640,
			resizable: true
		}
	);

	managerDialogs.set(app, dialog);
	dialog.render(true);
}

function findDialogRoot(args) {
	for (const arg of args) {
		const direct = asHTMLElement(arg);
		if (direct) return direct;
		const nested = asHTMLElement(arg?.element);
		if (nested) return nested;
	}
	return null;
}

function resolveApplicationRoot(app, fallbackRoot) {
	const appElement = asHTMLElement(app?.element);
	if (appElement) return appElement;
	return fallbackRoot?.closest?.(".application") ?? null;
}

function updateStatus(element, state) {
	if (!(element instanceof HTMLElement)) return;
	const baseLabel = state?.base
		? localize("EIDOLON.WallCriteria.BaseReady", "Base state captured")
		: localize("EIDOLON.WallCriteria.BaseMissing", "No base state captured yet");
	const mappingCount = Array.isArray(state?.mappings) ? state.mappings.length : 0;
	element.textContent = `${baseLabel}. ${mappingCount} ${mappingCount === 1 ? "mapping" : "mappings"}.`;
}

function captureWallFormConfig(form, persistedWall) {
	const formData = readFormData(form);
	const fallback = persistedWall?._source ?? persistedWall?.toObject?.() ?? {};
	return sanitizeWallConfigPayload({
		door: formData.door ?? fallback.door,
		ds: formData.ds ?? fallback.ds,
		dir: formData.dir ?? fallback.dir,
		light: formData.light ?? fallback.light,
		move: formData.move ?? fallback.move,
		sight: formData.sight ?? fallback.sight,
		sound: formData.sound ?? fallback.sound,
		threshold: formData.threshold ?? fallback.threshold
	});
}

function applyWallConfigToForm(form, config) {
	const flattened = flattenObject(config);
	for (const [name, value] of Object.entries(flattened)) {
		const element = form.querySelector(`[name="${CSS.escape(name)}"]`);
		if (!(element instanceof HTMLElement)) continue;
		applyValueToControl(element, value);
	}
}

function applyValueToControl(element, value) {
	if (element instanceof HTMLInputElement) {
		if (element.type === "checkbox") {
			element.checked = Boolean(value);
		} else {
			element.value = value === undefined || value === null ? "" : String(value);
		}
	} else if (element instanceof HTMLSelectElement || element instanceof HTMLTextAreaElement) {
		element.value = value === undefined || value === null ? "" : String(value);
	}

	element.dispatchEvent(new Event("input", { bubbles: true, cancelable: true }));
	element.dispatchEvent(new Event("change", { bubbles: true, cancelable: true }));
}

function flattenObject(source, prefix = "", output = {}) {
	if (!source || typeof source !== "object") return output;
	for (const [key, value] of Object.entries(source)) {
		const path = prefix ? `${prefix}.${key}` : key;
		if (value && typeof value === "object" && !Array.isArray(value)) {
			flattenObject(value, path, output);
		} else {
			output[path] = value;
		}
	}
	return output;
}

function getWallDocument(app) {
	const document = app?.document ?? app?.object?.document ?? app?.object ?? null;
	if (!document?.isEmbedded) return null;
	if (document.documentName !== "Wall") return null;
	return document;
}

function getPersistedWallDocument(document) {
	if (!document?.isEmbedded) return null;
	const parent = document.parent ?? null;
	if (!parent) return document;
	if (typeof parent.getEmbeddedDocument === "function") {
		const embedded = parent.getEmbeddedDocument(document.documentName, document.id);
		if (embedded) return embedded;
	}
	const collection = parent.walls;
	if (collection?.get) {
		const embedded = collection.get(document.id);
		if (embedded) return embedded;
	}
	return document;
}

function findMountPoint(root) {
	const v13Body = root.querySelector(".standard-form [data-application-part='body']")
		?? root.querySelector(".standard-form.scrollable");
	if (v13Body) return v13Body;

	const form = root.querySelector("form");
	if (!form) return null;

	const footer = form.querySelector(":scope > footer") ?? form.querySelector(".form-footer");
	if (footer?.parentElement === form) {
		const mount = document.createElement("div");
		form.insertBefore(mount, footer);
		return mount;
	}

	return form;
}

function syncMappingSwitcherState({
	mappingSelect,
	applyButton,
	updateButton,
	editCriteriaButton,
	removeButton,
	actionsMenu,
	state
}) {
	const selectedValue = mappingSelect?.value ?? "";
	const hasBase = Boolean(state?.base);
	const mappingExists =
		selectedValue && selectedValue !== BASE_SELECT_VALUE
			? Boolean(getMappingById(state, selectedValue))
			: false;

	if (applyButton instanceof HTMLButtonElement) {
		applyButton.disabled = !selectedValue || (selectedValue === BASE_SELECT_VALUE ? !hasBase : !mappingExists);
	}

	if (updateButton instanceof HTMLButtonElement) {
		if (!selectedValue) updateButton.disabled = true;
		else if (selectedValue === BASE_SELECT_VALUE) updateButton.disabled = !hasBase;
		else updateButton.disabled = !mappingExists;
	}

	if (editCriteriaButton instanceof HTMLButtonElement) {
		editCriteriaButton.disabled = !selectedValue || selectedValue === BASE_SELECT_VALUE || !mappingExists;
	}

	if (removeButton instanceof HTMLButtonElement) {
		removeButton.disabled = !selectedValue || selectedValue === BASE_SELECT_VALUE || !mappingExists;
	}

	if (actionsMenu instanceof HTMLElement) {
		const hasEnabledAction =
			(updateButton instanceof HTMLButtonElement && !updateButton.disabled)
			|| (editCriteriaButton instanceof HTMLButtonElement && !editCriteriaButton.disabled)
			|| (removeButton instanceof HTMLButtonElement && !removeButton.disabled);
		actionsMenu.classList.toggle("is-disabled", !hasEnabledAction);
		if (!hasEnabledAction && "open" in actionsMenu) {
			actionsMenu.open = false;
		}
	}
}

function populateMappingSelector(select, state, categoryNameLookup, selectedValue, options = {}) {
	if (!(select instanceof HTMLSelectElement)) return;

	const selection = typeof selectedValue === "string" ? selectedValue : "";
	const hasBase = Boolean(state?.base);
	const categoryOrder = Array.isArray(options?.categoryOrder) ? options.categoryOrder : [];
	const mappings = Array.isArray(state?.mappings) ? state.mappings.slice() : [];

	select.innerHTML = "";

	const placeholderOption = document.createElement("option");
	placeholderOption.value = "";
	placeholderOption.textContent = localize("EIDOLON.WallCriteria.SelectPlaceholder", "Select a mapping");
	placeholderOption.disabled = hasBase;
	select.appendChild(placeholderOption);

	const defaultOption = document.createElement("option");
	defaultOption.value = BASE_SELECT_VALUE;
	defaultOption.textContent = localize("EIDOLON.WallCriteria.BaseOption", "Base Wall State");
	defaultOption.disabled = !hasBase;
	select.appendChild(defaultOption);

	mappings
		.slice()
		.sort((a, b) => formatMappingOptionLabel(a, categoryNameLookup, categoryOrder).localeCompare(
			formatMappingOptionLabel(b, categoryNameLookup, categoryOrder),
			game.i18n?.lang ?? undefined,
			{ sensitivity: "base" }
		))
		.forEach((mapping) => {
			if (!mapping?.id) return;
			const option = document.createElement("option");
			option.value = mapping.id;
			option.textContent = formatMappingOptionLabel(mapping, categoryNameLookup, categoryOrder);
			select.appendChild(option);
		});

	const validValues = new Set(Array.from(select.options).filter((option) => !option.disabled).map((option) => option.value));
	if (selection && validValues.has(selection)) {
		select.value = selection;
	} else if (hasBase) {
		select.value = BASE_SELECT_VALUE;
	} else {
		select.value = "";
	}
}

function formatMappingOptionLabel(mapping, categoryNameLookup, categoryOrder = []) {
	if (!mapping || typeof mapping !== "object") {
		return localize("EIDOLON.WallCriteria.UnnamedMapping", "Unnamed Mapping");
	}

	if (typeof mapping.label === "string" && mapping.label.trim()) {
		return mapping.label.trim();
	}

	const categories = mapping.categories ?? {};
	const orderedCategoryIds = [];
	const seen = new Set();

	for (const categoryId of categoryOrder) {
		if (!categoryId || seen.has(categoryId)) continue;
		orderedCategoryIds.push(categoryId);
		seen.add(categoryId);
	}

	for (const categoryId of Object.keys(categories).sort((left, right) => left.localeCompare(right))) {
		if (seen.has(categoryId)) continue;
		orderedCategoryIds.push(categoryId);
		seen.add(categoryId);
	}

	const pairs = orderedCategoryIds
		.map((categoryId) => {
			const rawValue = categories?.[categoryId];
			if (typeof rawValue !== "string" || !rawValue.trim()) return null;
			const categoryName = categoryNameLookup.get(categoryId)
				?? localize("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category");
			return `${categoryName}=${rawValue.trim()}`;
		})
		.filter(Boolean);

	return pairs.length > 0
		? pairs.join(" | ")
		: localize("EIDOLON.WallCriteria.UnnamedMapping", "Unnamed Mapping");
}

function buildCategoryNameLookup(categories) {
	const lookup = new Map();
	for (const category of categories) {
		if (!category) continue;
		const id = typeof category.id === "string" ? category.id : null;
		if (!id) continue;
		const name =
			typeof category.name === "string" && category.name.trim()
				? category.name.trim()
				: localize("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category");
		if (!lookup.has(id)) lookup.set(id, name);
	}
	return lookup;
}

function readCategorySelections(container) {
	const selection = {};
	container.querySelectorAll("select[data-category-id]").forEach((select) => {
		const categoryId = select.dataset.categoryId;
		const value = select.value?.trim?.();
		if (!categoryId || !value) return;
		selection[categoryId] = value;
	});
	return Object.keys(selection).length > 0 ? selection : null;
}

function resetCategorySelections(container) {
	container.querySelectorAll("select[data-category-id]").forEach((select) => {
		select.value = "";
	});
}

function setCategorySelections(container, categories) {
	const normalized = categories && typeof categories === "object" ? categories : {};
	container.querySelectorAll("select[data-category-id]").forEach((select) => {
		const categoryId = select.dataset.categoryId;
		if (!categoryId) return;
		select.value = typeof normalized[categoryId] === "string" ? normalized[categoryId] : "";
	});
}

function findMappingIdByCategories(state, categoriesSelection) {
	if (!state || !Array.isArray(state.mappings)) return null;
	const key = computeCriteriaMappingKey(categoriesSelection);
	if (!key) return null;
	return state.mappings.find((entry) => entry?.key === key)?.id ?? null;
}

function getMappingById(state, mappingId) {
	if (!mappingId || !state || !Array.isArray(state.mappings)) return null;
	return state.mappings.find((mapping) => mapping?.id === mappingId) ?? null;
}

function resolveInitialMappingSelection(state) {
	if (!state || typeof state !== "object") return "";
	const current = state.current;

	if (current?.mappingId) {
		if (current.mappingId === BASE_SELECT_VALUE) {
			return state?.base ? BASE_SELECT_VALUE : "";
		}
		if (Array.isArray(state.mappings) && state.mappings.some((mapping) => mapping.id === current.mappingId)) {
			return current.mappingId;
		}
	}

	if (current?.categories) {
		const matched = findMappingIdByCategories(state, current.categories);
		if (matched) return matched;
	}

	return "";
}

async function persistCurrentSelection(wallDocument, state, selectedMappingId) {
	if (!wallDocument) return null;

	try {
		if (!selectedMappingId) {
			return await storeCurrentWallCriteriaSelection(wallDocument, {});
		}

		if (selectedMappingId === BASE_SELECT_VALUE) {
			return await storeCurrentWallCriteriaSelection(wallDocument, {
				mappingId: BASE_SELECT_VALUE,
				categories: null,
				updatedAt: Date.now()
			});
		}

		const mapping = getMappingById(state, selectedMappingId);
		if (!mapping) return null;

		return await storeCurrentWallCriteriaSelection(wallDocument, {
			mappingId: mapping.id,
			categories: mapping.categories,
			updatedAt: Date.now()
		});
	} catch (error) {
		console.warn("eidolon-utilities | Failed to persist wall mapping selection", error);
		return null;
	}
}

function updateActiveMappingVisibility({ switcher, emptyState, state }) {
	const hasBase = Boolean(state?.base);
	if (switcher instanceof HTMLElement) switcher.hidden = !hasBase;
	if (emptyState instanceof HTMLElement) emptyState.hidden = hasBase;
}
