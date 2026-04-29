import {
  filterCriteriaMappingsByCriteria
} from "../../criteria-engine/model/criteria-mapping-view-model.js";
import {
  readCriteriaMappingFilterSelections,
  resetCriteriaMappingFilterSelections
} from "../../criteria-engine/views/criteria-mapping-filter-view.js";
import {
  populateAmbientLightCriteriaMappingSelector,
  syncAmbientLightCriteriaActiveMappingVisibility,
  syncAmbientLightCriteriaMappingSwitcherState,
  updateAmbientLightCriteriaCreateButtonState,
  updateAmbientLightCriteriaMappingFilterMeta,
  updateAmbientLightCriteriaStatusLine
} from "../views/ambient-light-criteria-panel-view.js";

export function createAmbientLightCriteriaPanelSession({
  app,
  controller,
  elements,
  categoriesWithValues,
  categoryNameLookup,
  categoryOrder
}) {
  const {
    switcher,
    switcherEmptyState,
    createButton,
    statusLine,
    filterDetails,
    filterGrid,
    filterMeta,
    clearFiltersButton,
    mappingSelect,
    applyMappingButton,
    actionsMenu,
    actionsSummary,
    updateMappingButton,
    editCriteriaButton,
    removeMappingButton
  } = elements;

  let { state: currentState } = controller.snapshot();
  const stateEntry = {
    restoreConfig: null,
    app,
    selectedMapping: controller.snapshot().selectedMappingId,
    editorMode: "create",
    editingMappingId: null,
    mappingFilters: {}
  };

  const getCurrentState = () => currentState;

  const closeActionsMenu = () => {
    actionsMenu.open = false;
  };

  const syncControllerSnapshot = () => {
    const snapshot = controller.snapshot();
    currentState = snapshot.state;
    stateEntry.selectedMapping = snapshot.selectedMappingId;
    stateEntry.editingMappingId = snapshot.editingMappingId;
  };

  const syncStatusAndControls = () => {
    updateAmbientLightCriteriaStatusLine(statusLine, currentState);
    syncAmbientLightCriteriaActiveMappingVisibility({
      switcher,
      emptyState: switcherEmptyState,
      state: currentState
    });
    updateAmbientLightCriteriaCreateButtonState(createButton, {
      state: currentState,
      hasCategories: categoriesWithValues.length > 0
    });
  };

  const syncSwitcher = () => {
    syncAmbientLightCriteriaMappingSwitcherState({
      mappingSelect,
      applyMappingButton,
      updateMappingButton,
      editCriteriaButton,
      removeMappingButton,
      actionsMenu,
      state: currentState
    });
  };

  const refreshMappingSelector = (preferredSelection = stateEntry.selectedMapping) => {
    const filters = readCriteriaMappingFilterSelections(filterGrid);
    const allMappings = Array.isArray(currentState?.mappings) ? currentState.mappings : [];
    const filteredMappings = filterCriteriaMappingsByCriteria(allMappings, filters, categoryNameLookup);
    const activeFilterCount = Object.keys(filters).length;

    stateEntry.mappingFilters = filters;
    clearFiltersButton.disabled = activeFilterCount === 0;
    updateAmbientLightCriteriaMappingFilterMeta(filterMeta, {
      totalCount: allMappings.length,
      visibleCount: filteredMappings.length,
      hasFilters: activeFilterCount > 0,
      activeFilterCount
    });
    filterDetails.classList.toggle("has-active-filters", activeFilterCount > 0);

    populateAmbientLightCriteriaMappingSelector(
      mappingSelect,
      currentState,
      categoryNameLookup,
      preferredSelection,
      {
        mappings: filteredMappings,
        categoryOrder
      }
    );
    stateEntry.selectedMapping = mappingSelect.value ?? "";
    controller.selectMapping(stateEntry.selectedMapping);

    syncSwitcher();

    if (actionsMenu.classList.contains("is-disabled")) {
      closeActionsMenu();
    }
  };

  const bindSelectionEvents = () => {
    actionsSummary.addEventListener("click", (event) => {
      if (!actionsMenu.classList.contains("is-disabled")) return;
      event.preventDefault();
      closeActionsMenu();
    });

    filterGrid.querySelectorAll("select[data-filter-category-id]").forEach((select) => {
      select.addEventListener("change", () => {
        const previousSelection = stateEntry.selectedMapping;
        refreshMappingSelector(previousSelection);
        if (stateEntry.selectedMapping !== previousSelection) {
          void controller.persistSelectedMapping().then(() => {
            syncControllerSnapshot();
          });
        }
      });
    });

    clearFiltersButton.addEventListener("click", () => {
      resetCriteriaMappingFilterSelections(filterGrid);
      const previousSelection = stateEntry.selectedMapping;
      refreshMappingSelector(previousSelection);
      filterDetails.open = false;
      if (stateEntry.selectedMapping !== previousSelection) {
        void controller.persistSelectedMapping().then(() => {
          syncControllerSnapshot();
        });
      }
    });

    mappingSelect.addEventListener("change", () => {
      ({ selectedMappingId: stateEntry.selectedMapping } = controller.selectMapping(mappingSelect.value ?? ""));
      syncSwitcher();
      void controller.persistSelectedMapping().then(() => {
        syncControllerSnapshot();
      });
    });
  };

  syncStatusAndControls();

  return {
    stateEntry,
    getCurrentState,
    closeActionsMenu,
    syncControllerSnapshot,
    syncStatusAndControls,
    syncSwitcher,
    refreshMappingSelector,
    bindSelectionEvents
  };
}
