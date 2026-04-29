import { getSceneCriteria, getSceneCriteriaCategories } from "../../scene-criteria/core/storage.js";
import { getCriteriaSurfacesEnabled } from "../../scene-criteria/core/settings.js";
import { asHTMLElement } from "../../common/ui/foundry-compat.js";
import { getPersistedEmbeddedDocument } from "../../common/foundry/embedded-documents.js";
import {
	getWallCriteriaState,
	setWallCriteriaState,
	migrateWallCriteriaCategoriesToKeys
} from "../core/storage.js";
import {
	createWallCriteriaPanelController,
	WALL_BASE_SELECT_VALUE
} from "../controllers/wall-criteria-panel-controller.js";
import { bindWallCriteriaPanelActions } from "../controllers/wall-criteria-panel-bindings.js";
import { ensureWallCriteriaManagerHeaderButton } from "../views/wall-criteria-manager-view.js";
import {
	buildWallCriteriaCategoryNameLookup as buildCategoryNameLookup,
	createWallCriteriaPanelElements
} from "../views/wall-criteria-panel-view.js";
import { createLogger } from "../../common/observability/logger.js";

const ROOT_CLASS = "eidolon-wall-criteria";
const SWITCHER_CLASS = "eidolon-wall-criteria-main-switcher";
const BASE_SELECT_VALUE = WALL_BASE_SELECT_VALUE;
const managerDialogs = new WeakMap();
const logger = createLogger("wall-criteria.controls");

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
		logger.error("Failed to enhance WallConfig UI.", error);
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
			logger.warn("Failed to persist migrated wall criteria keys.", { error });
		});
	}

	const {
		fieldset,
		switcherRegion,
		setBaseButton,
		createButton,
		statusLine,
		switcher,
		switcherEmptyState,
		mappingSelect,
		applyButton,
		actionsMenu,
		updateButton,
		editCriteriaButton,
		removeButton,
		creationSection,
		categoryList,
		saveMappingButton,
		cancelMappingButton
	} = createWallCriteriaPanelElements({ app, activeWall, categoriesRaw, categoriesWithValues });

	const mount = findMountPoint(root);
	if (!mount) return;
	mount.appendChild(switcherRegion);
	fieldset.hidden = true;
	ensureWallCriteriaManagerHeaderButton({ app, fieldset, homeContainer: mount, registry: managerDialogs });

	const controller = createWallCriteriaPanelController({
		wallDocument: activeWall,
		initialState: state,
		baseSelectValue: BASE_SELECT_VALUE
	});
	bindWallCriteriaPanelActions({
		app,
		form,
		activeWall,
		fieldset,
		controller,
		elements: {
			setBaseButton,
			createButton,
			statusLine,
			switcher,
			switcherEmptyState,
			mappingSelect,
			applyButton,
			actionsMenu,
			updateButton,
			editCriteriaButton,
			removeButton,
			creationSection,
			categoryList,
			saveMappingButton,
			cancelMappingButton
		},
		categoryNameLookup,
		categoryOrder,
		managerDialogs
	});
}

function getWallDocument(app) {
	const document = app?.document ?? app?.object?.document ?? app?.object ?? null;
	if (!document?.isEmbedded) return null;
	if (document.documentName !== "Wall") return null;
	return document;
}

function getPersistedWallDocument(document) {
	return getPersistedEmbeddedDocument(document, "walls");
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
