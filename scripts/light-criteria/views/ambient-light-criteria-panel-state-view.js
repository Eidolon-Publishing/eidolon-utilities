import { confirmDialog } from "../../common/ui/confirm-dialog.js";
import {
  buildCriteriaCategoryNameLookup,
  formatCriteriaMappingOptionLabel,
  isCriteriaMappingStaleForScene
} from "../../criteria-engine/model/criteria-mapping-view-model.js";
import { populateCriteriaMappingSelector } from "../../criteria-engine/views/criteria-mapping-selector-view.js";
import {
  syncCriteriaMappingActiveVisibility,
  syncCriteriaMappingSwitcherControls
} from "../../criteria-engine/views/criteria-mapping-switcher-view.js";
import {
  updateCriteriaMappingCreateButtonState,
  updateCriteriaMappingStatus
} from "../../criteria-engine/views/criteria-mapping-status-view.js";
import { updateCriteriaMappingFilterMeta } from "../../criteria-engine/views/criteria-mapping-filter-view.js";
import { localize } from "../../time-triggers/core/utils.js";
import { AMBIENT_LIGHT_BASE_SELECT_VALUE } from "../controllers/ambient-light-criteria-panel-controller.js";

const BASE_SELECT_VALUE = AMBIENT_LIGHT_BASE_SELECT_VALUE;

export async function confirmAmbientLightCriteriaConflict() {
  return confirmDialog({
    title: localize("EIDOLON.LightCriteria.ConflictTitle", "Replace Existing Mapping?"),
    content: `<p>${localize(
      "EIDOLON.LightCriteria.ConflictBody",
      "A mapping already exists for this criteria combination. Replace it with the edited mapping?"
    )}</p>`,
    defaultYes: false
  });
}

export async function confirmAmbientLightCriteriaMappingRemoval() {
  return confirmDialog({
    title: localize("EIDOLON.LightCriteria.RemoveTitle", "Remove Mapping?"),
    content: `<p>${localize(
      "EIDOLON.LightCriteria.RemoveBody",
      "Remove the currently selected mapping? This cannot be undone."
    )}</p>`,
    defaultYes: false
  });
}

export function updateAmbientLightCriteriaStatusLine(statusElement, state) {
  updateCriteriaMappingStatus(statusElement, state, {
    baseReadyLabel: localize("EIDOLON.LightCriteria.StatusBaseSaved", "Base lighting saved."),
    baseMissingLabel: localize(
      "EIDOLON.LightCriteria.StatusBaseMissing",
      "Base lighting not yet saved."
    ),
    countLabel: localize("EIDOLON.LightCriteria.StatusMappingCount", "Mappings: {count}")
  });
}

export function updateAmbientLightCriteriaCreateButtonState(button, { state, hasCategories }) {
  updateCriteriaMappingCreateButtonState(button, {
    state,
    hasCategories,
    noBaseTitle: localize(
      "EIDOLON.LightCriteria.CreateDisabledNoBase",
      "Save a base lighting state before creating criteria mappings."
    ),
    noCategoriesTitle: localize(
      "EIDOLON.LightCriteria.CreateDisabledNoCategories",
      "Add scene criteria with values before creating mappings."
    )
  });
}

export function syncAmbientLightCriteriaMappingSwitcherState({
  mappingSelect,
  applyMappingButton,
  updateMappingButton,
  editCriteriaButton,
  removeMappingButton,
  actionsMenu,
  state
}) {
  syncCriteriaMappingSwitcherControls({
    mappingSelect,
    applyButton: applyMappingButton,
    updateButton: updateMappingButton,
    editCriteriaButton,
    removeButton: removeMappingButton,
    actionsMenu,
    state,
    baseSelectValue: BASE_SELECT_VALUE,
    allowBaseUpdateWithoutBase: true
  });
}

export function buildAmbientLightCriteriaCategoryNameLookup(categories) {
  return buildCriteriaCategoryNameLookup(categories, {
    unnamedCategoryLabel: localize("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}

export function updateAmbientLightCriteriaMappingFilterMeta(
  element,
  { totalCount = 0, visibleCount = 0, hasFilters = false, activeFilterCount = 0 } = {}
) {
  updateCriteriaMappingFilterMeta(
    element,
    { totalCount, visibleCount, hasFilters, activeFilterCount },
    {
      allLabel: localize("EIDOLON.LightCriteria.FilterSummaryAll", "All ({count})"),
      activeLabel: localize(
        "EIDOLON.LightCriteria.FilterSummaryActive",
        "{active} filters · {visible}/{total}"
      )
    }
  );
}

export function populateAmbientLightCriteriaMappingSelector(
  select,
  state,
  categoryNameLookup,
  selectedValue,
  options = {}
) {
  populateCriteriaMappingSelector(select, state, categoryNameLookup, selectedValue, {
    baseSelectValue: BASE_SELECT_VALUE,
    categoryOrder: options?.categoryOrder,
    mappings: options?.mappings,
    placeholderLabel: localize("EIDOLON.LightCriteria.SelectPlaceholder", "Select a mapping"),
    baseLabel: localize("EIDOLON.LightCriteria.BaseOption", "Base Lighting"),
    unnamedMappingLabel: localize("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: localize("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category"),
    preservePreviousSelection: true,
    isStaleMapping: (mapping) => isCriteriaMappingStaleForScene(mapping, categoryNameLookup)
  });
}

export function formatAmbientLightCriteriaMappingOptionLabel(
  mapping,
  categoryNameLookup,
  categoryOrder = []
) {
  return formatCriteriaMappingOptionLabel(mapping, categoryNameLookup, categoryOrder, {
    unnamedMappingLabel: localize("EIDOLON.LightCriteria.UnnamedMapping", "Unnamed Mapping"),
    unnamedCategoryLabel: localize("EIDOLON.LightCriteria.UnnamedCategory", "Unnamed Category")
  });
}

export function syncAmbientLightCriteriaActiveMappingVisibility({ switcher, emptyState, state }) {
  syncCriteriaMappingActiveVisibility({ switcher, emptyState, state });
}
