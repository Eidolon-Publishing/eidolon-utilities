import { buildCriteriaCategoryNameLookup } from "../../criteria-engine/model/criteria-mapping-view-model.js";
import { populateCriteriaMappingSelector } from "../../criteria-engine/views/criteria-mapping-selector-view.js";
import {
	syncCriteriaMappingActiveVisibility,
	syncCriteriaMappingSwitcherControls
} from "../../criteria-engine/views/criteria-mapping-switcher-view.js";
import { createCriteriaMappingCreationSection } from "../../criteria-engine/views/criteria-mapping-creation-view.js";
import {
	appendCriteriaMappingAvailabilityWarning,
	updateCriteriaMappingStatus
} from "../../criteria-engine/views/criteria-mapping-status-view.js";
import {
	createCriteriaMappingPanelShell,
	createCriteriaMappingSwitcherPanel
} from "../../criteria-engine/views/criteria-mapping-panel-view.js";
import { localize } from "../../time-triggers/core/utils.js";
import { WALL_BASE_SELECT_VALUE } from "../controllers/wall-criteria-panel-controller.js";

const BASE_SELECT_VALUE = WALL_BASE_SELECT_VALUE;

export function createWallCriteriaPanelElements({
	app,
	activeWall,
	categoriesRaw,
	categoriesWithValues
}) {
	const {
		fieldset,
		makeDefaultButton: setBaseButton,
		createButton,
		statusLine
	} = createCriteriaMappingPanelShell({
		fieldsetClasses: ["eidolon-light-criteria", "eidolon-wall-criteria"],
		legendText: localize("EIDOLON.WallCriteria.Legend", "Scene Criteria Walls"),
		descriptionText: localize(
			"EIDOLON.WallCriteria.Description",
			"Capture a base wall state, then map criteria values to wall restrictions and door states."
		),
		controlsClassName: "eidolon-light-criteria__controls",
		buttonClassName: "eidolon-light-criteria__button",
		statusClassNames: ["notes", "eidolon-light-criteria__status"],
		setBaseButton: {
			label: localize("EIDOLON.WallCriteria.SetBase", "Set Base")
		},
		createButton: {
			label: localize("EIDOLON.WallCriteria.CreateMapping", "Add Criteria Mapping")
		}
	});

	const selectId = `${app?.id ?? activeWall?.id ?? "eidolon-wall"}-mapping-select`;
	const {
		switcherRegion,
		switcher,
		switcherEmptyState,
		mappingSelect,
		applyButton,
		actionsMenu,
		menuButtons
	} = createCriteriaMappingSwitcherPanel({
		selectId,
		regionClasses: ["eidolon-light-criteria-main-switcher", "eidolon-wall-criteria-main-switcher"],
		switcherClassName: "eidolon-light-criteria__switcher",
		switcherLabelClassName: "eidolon-light-criteria__switcher-label",
		switcherControlsClassName: "eidolon-light-criteria__switcher-controls",
		selectClassName: "eidolon-light-criteria__select",
		buttonClassName: "eidolon-light-criteria__button",
		menuClassName: "eidolon-light-criteria__menu",
		menuToggleClassName: "eidolon-light-criteria__menu-toggle",
		menuListClassName: "eidolon-light-criteria__menu-list",
		menuItemClassName: "eidolon-light-criteria__menu-item",
		emptyStateClasses: ["notes", "eidolon-light-criteria-main-switcher__empty"],
		selectLabel: localize("EIDOLON.WallCriteria.SelectLabel", "Criteria Mapping"),
		applyLabel: localize("EIDOLON.WallCriteria.Apply", "Apply"),
		emptyStateText: localize(
			"EIDOLON.WallCriteria.ActiveRequiresBase",
			"Set Base Wall State to enable mapping selection and actions."
		),
		moreActionsLabel: localize("EIDOLON.WallCriteria.MoreActions", "More actions"),
		menuItems: [
			{
				key: "update",
				label: localize(
					"EIDOLON.WallCriteria.UpdateSelected",
					"Save current config to selected"
				)
			},
			{
				key: "editCriteria",
				label: localize(
					"EIDOLON.WallCriteria.EditSelectedCriteria",
					"Edit selected mapping criteria"
				)
			},
			{
				key: "remove",
				danger: true,
				label: localize("EIDOLON.WallCriteria.RemoveSelected", "Delete selected mapping")
			}
		]
	});
	const updateButton = menuButtons.update;
	const editCriteriaButton = menuButtons.editCriteria;
	const removeButton = menuButtons.remove;

	const {
		section: creationSection,
		categoryList,
		saveButton: saveMappingButton,
		cancelButton: cancelMappingButton
	} = createCriteriaMappingCreationSection(categoriesWithValues, {
		classBase: "eidolon-light-criteria",
		description: localize(
			"EIDOLON.WallCriteria.CreateDescription",
			"Assign scene criteria values to map the current wall configuration."
		),
		unnamedCategoryLabel: localize("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category"),
		categoryPlaceholderLabel: localize("EIDOLON.WallCriteria.IgnoreCategory", "Ignore"),
		saveLabel: localize("EIDOLON.WallCriteria.SaveMapping", "Save Mapping"),
		cancelLabel: localize("EIDOLON.WallCriteria.Cancel", "Cancel")
	});

	appendCriteriaMappingAvailabilityWarning(fieldset, {
		categories: categoriesRaw,
		categoriesWithValues,
		className: "eidolon-light-criteria__warning",
		noCategoriesText: localize(
			"EIDOLON.WallCriteria.NoCategoriesWarning",
			"This scene has no criteria configured. Add criteria under Scene -> Criteria to enable criteria-driven wall states."
		),
		noValuesText: localize(
			"EIDOLON.WallCriteria.NoValuesWarning",
			"Criteria exist, but none define selectable values. Add values in Scene -> Criteria."
		)
	});

	fieldset.appendChild(creationSection);

	return {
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
	};
}

export function updateWallCriteriaStatus(element, state) {
	updateCriteriaMappingStatus(element, state, {
		baseReadyLabel: localize("EIDOLON.WallCriteria.BaseReady", "Base state captured"),
		baseMissingLabel: localize("EIDOLON.WallCriteria.BaseMissing", "No base state captured yet"),
		countLabel: (mappingCount) => `${mappingCount} ${mappingCount === 1 ? "mapping" : "mappings"}.`,
		joiner: ". "
	});
}

export function buildWallCriteriaCategoryNameLookup(categories) {
	return buildCriteriaCategoryNameLookup(categories, {
		unnamedCategoryLabel: localize("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
	});
}

export function populateWallCriteriaMappingSelector(
	select,
	state,
	categoryNameLookup,
	selectedValue,
	options = {}
) {
	populateCriteriaMappingSelector(select, state, categoryNameLookup, selectedValue, {
		baseSelectValue: BASE_SELECT_VALUE,
		categoryOrder: options?.categoryOrder,
		placeholderLabel: localize("EIDOLON.WallCriteria.SelectPlaceholder", "Select a mapping"),
		baseLabel: localize("EIDOLON.WallCriteria.BaseOption", "Base Wall State"),
		unnamedMappingLabel: localize("EIDOLON.WallCriteria.UnnamedMapping", "Unnamed Mapping"),
		unnamedCategoryLabel: localize("EIDOLON.WallCriteria.UnnamedCategory", "Unnamed Category")
	});
}

export function syncWallCriteriaMappingSwitcherState({
	mappingSelect,
	applyButton,
	updateButton,
	editCriteriaButton,
	removeButton,
	actionsMenu,
	state
}) {
	syncCriteriaMappingSwitcherControls({
		mappingSelect,
		applyButton,
		updateButton,
		editCriteriaButton,
		removeButton,
		actionsMenu,
		state,
		baseSelectValue: BASE_SELECT_VALUE
	});
}

export function syncWallCriteriaActiveMappingVisibility({ switcher, emptyState, state }) {
	syncCriteriaMappingActiveVisibility({ switcher, emptyState, state });
}
