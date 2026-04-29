import { readCriteriaCategorySelections as readCategorySelections } from "../../criteria-engine/views/criteria-category-selection-view.js";
import {
	applyWallConfigToForm,
	captureWallFormConfig
} from "../views/wall-criteria-form-view.js";
import { openWallCriteriaManagerDialog } from "../views/wall-criteria-manager-view.js";
import {
	populateWallCriteriaMappingSelector as populateMappingSelector,
	syncWallCriteriaActiveMappingVisibility as updateActiveMappingVisibility,
	syncWallCriteriaMappingSwitcherState as syncMappingSwitcherState,
	updateWallCriteriaStatus as updateStatus
} from "../views/wall-criteria-panel-view.js";
import {
	hideWallCriteriaMappingEditor,
	openWallCriteriaMappingEditor
} from "../views/wall-criteria-mapping-editor-view.js";
import { WALL_BASE_SELECT_VALUE } from "./wall-criteria-panel-controller.js";

const BASE_SELECT_VALUE = WALL_BASE_SELECT_VALUE;

export function bindWallCriteriaPanelActions({
	app,
	form,
	activeWall,
	fieldset,
	controller,
	elements,
	categoryNameLookup,
	categoryOrder,
	managerDialogs
}) {
	const {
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
	} = elements;

	let { state, selectedMappingId } = controller.snapshot();

	const refresh = () => {
		({ state, selectedMappingId } = controller.snapshot());
		populateMappingSelector(mappingSelect, state, categoryNameLookup, selectedMappingId, { categoryOrder });
		selectedMappingId = mappingSelect.value;
		controller.selectMapping(selectedMappingId);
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
		if (!creationSection.hidden) {
			hideWallCriteriaMappingEditor({ controller, creationSection, categoryList });
		}
	};

	setBaseButton.addEventListener("click", async () => {
		const config = captureWallFormConfig(form, activeWall);
		await controller.setBase(config);
		refresh();
	});

	createButton.addEventListener("click", () => {
		openWallCriteriaMappingEditor({ controller, creationSection, categoryList });
	});

	cancelMappingButton.addEventListener("click", () => {
		hideWallCriteriaMappingEditor({ controller, creationSection, categoryList });
	});

	saveMappingButton.addEventListener("click", async () => {
		try {
			const categories = readCategorySelections(categoryList);
			const config = captureWallFormConfig(form, activeWall);
			await controller.saveMapping({ categories, config });
			hideWallCriteriaMappingEditor({ controller, creationSection, categoryList });
			refresh();
		} catch (error) {
			ui.notifications?.error?.(error?.message ?? "Unable to save wall criteria mapping.");
		}
	});

	mappingSelect.addEventListener("change", () => {
		({ selectedMappingId } = controller.selectMapping(mappingSelect.value));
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
		const targetConfig = controller.getSelectedConfig();
		if (!targetConfig) return;

		applyWallConfigToForm(form, targetConfig);
		await controller.persistSelectedMapping();
	});

	updateButton.addEventListener("click", async () => {
		try {
			const config = captureWallFormConfig(form, activeWall);
			await controller.updateSelected(config);
			refresh();
		} catch (error) {
			ui.notifications?.error?.(error?.message ?? "Unable to update wall criteria state.");
		}
	});

	editCriteriaButton.addEventListener("click", () => {
		if (!selectedMappingId || selectedMappingId === BASE_SELECT_VALUE) return;
		const mapping = controller.beginEdit(selectedMappingId);
		if (!mapping) return;
		openWallCriteriaManagerDialog({ app, fieldset, registry: managerDialogs });
		openWallCriteriaMappingEditor({ controller, creationSection, categoryList, mapping });
	});

	removeButton.addEventListener("click", async () => {
		if (!selectedMappingId || selectedMappingId === BASE_SELECT_VALUE) return;
		await controller.removeSelected();
		refresh();
	});

	refresh();
	app.setPosition?.({ height: "auto" });
}
