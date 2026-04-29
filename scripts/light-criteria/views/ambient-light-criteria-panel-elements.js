import { appendCriteriaMappingAvailabilityWarning } from "../../criteria-engine/views/criteria-mapping-status-view.js";
import { createCriteriaMappingCreationSection } from "../../criteria-engine/views/criteria-mapping-creation-view.js";
import { createCriteriaMappingFilterControls } from "../../criteria-engine/views/criteria-mapping-filter-view.js";
import {
  createCriteriaMappingPanelShell,
  createCriteriaMappingSwitcherPanel
} from "../../criteria-engine/views/criteria-mapping-panel-view.js";
import { localize } from "../../time-triggers/core/utils.js";

export function createAmbientLightCriteriaPanelElements({
  app,
  ambientLight,
  categoriesRaw,
  categoriesWithValues
}) {
  const {
    fieldset,
    makeDefaultButton,
    createButton,
    statusLine
  } = createCriteriaMappingPanelShell({
    fieldsetClasses: "eidolon-light-criteria",
    legendText: localize("EIDOLON.LightCriteria.Legend", "Scene Criteria Lighting"),
    descriptionText: localize(
      "EIDOLON.LightCriteria.Description",
      "Capture a base lighting state, then map criteria values to lighting configurations."
    ),
    controlsClassName: "eidolon-light-criteria__controls",
    buttonClassName: "eidolon-light-criteria__button",
    statusClassNames: ["notes", "eidolon-light-criteria__status"],
    setBaseButton: {
      label: localize("EIDOLON.LightCriteria.SetBase", "Set Base"),
      action: "make-default"
    },
    createButton: {
      label: localize("EIDOLON.LightCriteria.CreateMapping", "Add Criteria Mapping"),
      action: "create-mapping",
      ariaExpanded: false
    }
  });

  const selectId = `${app?.id ?? ambientLight?.id ?? "eidolon-light"}-mapping-select`;
  const filterControls = createAmbientLightCriteriaFilterControls(categoriesWithValues);
  const switcherPanel = createAmbientLightCriteriaSwitcherPanel(selectId, filterControls.filterDetails);

  appendCriteriaMappingAvailabilityWarning(fieldset, {
    categories: categoriesRaw,
    categoriesWithValues,
    className: "eidolon-light-criteria__warning",
    noCategoriesText: localize(
      "EIDOLON.LightCriteria.NoCategoriesWarning",
      "This scene has no criteria configured. Add criteria under Scene -> Criteria to enable criteria-driven lighting."
    ),
    noValuesText: localize(
      "EIDOLON.LightCriteria.NoValuesWarning",
      "Criteria exist, but none define selectable values. Add values in Scene -> Criteria."
    )
  });

  const creation = createAmbientLightCriteriaCreationSection(categoriesWithValues);
  fieldset.appendChild(creation.creationSection);

  return {
    fieldset,
    ...switcherPanel,
    makeDefaultButton,
    createButton,
    statusLine,
    ...filterControls,
    ...creation
  };
}

function createAmbientLightCriteriaFilterControls(categoriesWithValues) {
  const {
    details: filterDetails,
    grid: filterGrid,
    meta: filterMeta,
    clearButton: clearFiltersButton
  } = createCriteriaMappingFilterControls(categoriesWithValues, {
    classBase: "eidolon-light-criteria",
    headingLabel: localize("EIDOLON.LightCriteria.FilterHeading", "Filter mappings"),
    unnamedCategoryLabel: localize("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    anyLabel: localize("EIDOLON.LightCriteria.FilterAny", "Any"),
    clearLabel: localize("EIDOLON.LightCriteria.ClearFilters", "Clear Filters")
  });

  return { filterDetails, filterGrid, filterMeta, clearFiltersButton };
}

function createAmbientLightCriteriaSwitcherPanel(selectId, filterElement) {
  const {
    switcherRegion,
    switcher,
    switcherEmptyState,
    mappingSelect,
    applyButton: applyMappingButton,
    actionsMenu,
    actionsSummary,
    menuButtons
  } = createCriteriaMappingSwitcherPanel({
    selectId,
    regionClasses: "eidolon-light-criteria-main-switcher",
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
    selectLabel: localize("EIDOLON.LightCriteria.SelectLabel", "Criteria Mapping"),
    applyLabel: localize("EIDOLON.LightCriteria.ApplyButton", "Apply"),
    emptyStateText: localize(
      "EIDOLON.LightCriteria.ActiveRequiresBase",
      "Set Base Lighting to enable mapping selection and actions."
    ),
    moreActionsLabel: localize("EIDOLON.LightCriteria.MoreActions", "More actions"),
    filterElement,
    selectAction: "select-mapping",
    applyAction: "apply-selected-mapping",
    menuAction: "mapping-actions-menu",
    menuItems: [
      {
        key: "update",
        action: "update-selected-mapping",
        label: localize(
          "EIDOLON.LightCriteria.UpdateSelected",
          "Save current config to selected"
        )
      },
      {
        key: "editCriteria",
        action: "edit-selected-mapping-criteria",
        label: localize(
          "EIDOLON.LightCriteria.EditSelectedCriteria",
          "Edit selected mapping criteria"
        )
      },
      {
        key: "remove",
        action: "remove-selected-mapping",
        danger: true,
        label: localize("EIDOLON.LightCriteria.RemoveSelected", "Delete selected mapping")
      }
    ]
  });

  return {
    switcherRegion,
    switcher,
    switcherEmptyState,
    mappingSelect,
    applyMappingButton,
    actionsMenu,
    actionsSummary,
    updateMappingButton: menuButtons.update,
    editCriteriaButton: menuButtons.editCriteria,
    removeMappingButton: menuButtons.remove
  };
}

function createAmbientLightCriteriaCreationSection(categoriesWithValues) {
  const {
    section: creationSection,
    categoryList,
    saveButton: saveMappingButton,
    cancelButton: cancelMappingButton
  } = createCriteriaMappingCreationSection(categoriesWithValues, {
    classBase: "eidolon-light-criteria",
    description: localize(
      "EIDOLON.LightCriteria.CreateDescription",
      "Assign scene criteria values to map the current configuration."
    ),
    unnamedCategoryLabel: localize("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    categoryPlaceholderLabel: localize("EIDOLON.LightCriteria.IgnoreCategory", "Ignore"),
    saveLabel: localize("EIDOLON.LightCriteria.SaveMapping", "Save Mapping"),
    cancelLabel: localize("EIDOLON.LightCriteria.Cancel", "Cancel"),
    includeSectionDataset: true,
    saveAction: "save-mapping",
    cancelAction: "cancel-create"
  });

  return { creationSection, categoryList, saveMappingButton, cancelMappingButton };
}
