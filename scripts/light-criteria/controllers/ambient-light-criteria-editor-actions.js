import { readCriteriaCategorySelections } from "../../criteria-engine/views/criteria-category-selection-view.js";
import { debugLog } from "../../time-triggers/core/debug.js";
import { localize } from "../../time-triggers/core/utils.js";
import { AMBIENT_LIGHT_BASE_SELECT_VALUE } from "./ambient-light-criteria-panel-controller.js";
import {
  applyConfigToForm,
  captureAmbientLightFormConfig
} from "../views/ambient-light-criteria-form-view.js";
import { openAmbientLightCriteriaManagerDialog } from "../views/ambient-light-criteria-manager-view.js";
import {
  hideAmbientLightCriteriaMappingEditor,
  openAmbientLightCriteriaMappingEditor
} from "../views/ambient-light-criteria-mapping-editor-view.js";
import {
  confirmAmbientLightCriteriaConflict,
  confirmAmbientLightCriteriaMappingRemoval,
  syncAmbientLightCriteriaActiveMappingVisibility,
  updateAmbientLightCriteriaStatusLine
} from "../views/ambient-light-criteria-panel-view.js";
import { createLogger } from "../../common/observability/logger.js";

const BASE_SELECT_VALUE = AMBIENT_LIGHT_BASE_SELECT_VALUE;
const logger = createLogger("light-criteria.editor-actions");

export function bindAmbientLightCriteriaEditorActions({
  app,
  form,
  persistedLight,
  controller,
  elements,
  categoriesWithValues,
  managerDialogs,
  stateEntry,
  getCurrentState,
  syncControllerSnapshot,
  refreshMappingSelector,
  closeActionsMenu
}) {
  const {
    fieldset,
    switcher,
    switcherEmptyState,
    createButton,
    statusLine,
    editCriteriaButton,
    removeMappingButton,
    creationSection,
    categoryList,
    saveMappingButton,
    cancelMappingButton
  } = elements;

  createButton.addEventListener("click", () => {
    const currentState = getCurrentState();
    if (!currentState?.base) {
      ui.notifications?.warn?.(
        localize(
          "EIDOLON.LightCriteria.RequiresBase",
          "Set a base lighting state before adding criteria mappings."
        )
      );
      return;
    }
    if (categoriesWithValues.length === 0) {
      ui.notifications?.warn?.(
        localize(
          "EIDOLON.LightCriteria.NoCategoriesAvailable",
          "Add scene criteria with values in the Scene configuration before creating mappings."
        )
      );
      return;
    }

    controller.beginCreate();
    syncControllerSnapshot();
    openAmbientLightCriteriaMappingEditor({
      app,
      fieldset,
      createButton,
      creationSection,
      categoryList,
      form,
      persistedLight,
      stateEntry,
      mode: "create",
      mapping: null,
      preloadConfig: getCurrentState().base
    });
  });

  editCriteriaButton.addEventListener("click", () => {
    const selectedValue = stateEntry.selectedMapping;
    if (!selectedValue || selectedValue === BASE_SELECT_VALUE) {
      ui.notifications?.warn?.(
        localize(
          "EIDOLON.LightCriteria.SelectMappingForCriteriaEdit",
          "Select a mapping before editing criteria."
        )
      );
      return;
    }

    controller.selectMapping(selectedValue);
    const mapping = controller.beginEdit(selectedValue);
    if (!mapping) {
      ui.notifications?.warn?.(
        localize(
          "EIDOLON.LightCriteria.MappingUnavailable",
          "The selected criteria mapping is no longer available."
        )
      );
      return;
    }

    closeActionsMenu();
    openAmbientLightCriteriaManagerDialog({ app, fieldset, registry: managerDialogs });

    openAmbientLightCriteriaMappingEditor({
      app,
      fieldset,
      createButton,
      creationSection,
      categoryList,
      form,
      persistedLight,
      stateEntry,
      mode: "retarget",
      mapping,
      preloadConfig: mapping.config
    });
  });

  saveMappingButton.addEventListener("click", async () => {
    const categoriesSelection = readCriteriaCategorySelections(categoryList);
    if (!categoriesSelection) {
      ui.notifications?.warn?.(
        localize(
          "EIDOLON.LightCriteria.SelectionRequired",
          "Select at least one criteria value to identify the mapping."
        )
      );
      return;
    }

    saveMappingButton.disabled = true;
    try {
      const config = captureAmbientLightFormConfig(app, persistedLight);
      if (stateEntry.editorMode === "retarget" && stateEntry.editingMappingId) {
        const editingMappingId = stateEntry.editingMappingId;
        const conflictId = controller.findConflictForCategories(categoriesSelection);
        let replaceExisting = false;
        if (conflictId) {
          replaceExisting = await confirmAmbientLightCriteriaConflict();
          if (!replaceExisting) {
            saveMappingButton.disabled = false;
            return;
          }
        }

        await controller.saveMapping({
          categories: categoriesSelection,
          config,
          replaceExisting
        });
        syncControllerSnapshot();

        debugLog("LightCriteria | Mapping criteria retargeted", {
          mappingId: editingMappingId,
          categories: categoriesSelection,
          replaced: replaceExisting,
          configColor: config?.config?.color ?? null
        });
        ui.notifications?.info?.(
          localize(
            "EIDOLON.LightCriteria.MappingCriteriaUpdated",
            "Updated mapping criteria for the selected mapping."
          )
        );
      } else {
        await controller.saveMapping({
          categories: categoriesSelection,
          config
        });
        syncControllerSnapshot();
        debugLog("LightCriteria | Mapping saved from editor", {
          categories: categoriesSelection,
          configColor: config?.config?.color ?? null
        });
        ui.notifications?.info?.(
          localize(
            "EIDOLON.LightCriteria.MappingSaved",
            "Updated lighting mapping for the selected scene criteria."
          )
        );
      }
      const currentState = getCurrentState();
      updateAmbientLightCriteriaStatusLine(statusLine, currentState);
      syncAmbientLightCriteriaActiveMappingVisibility({
        switcher,
        emptyState: switcherEmptyState,
        state: currentState
      });
      refreshMappingSelector(stateEntry.selectedMapping);
      hideAmbientLightCriteriaMappingEditor({ fieldset, creationSection, createButton, stateEntry });
      closeActionsMenu();
    } catch (error) {
      logger.error("Failed to persist light criteria mapping.", error, {
        lightId: persistedLight?.id ?? persistedLight?._id ?? null
      });
      ui.notifications?.error?.(
        localize(
          "EIDOLON.LightCriteria.MappingError",
          "Failed to save the mapping. Check the console for details."
        )
      );
    } finally {
      saveMappingButton.disabled = false;
    }
  });

  cancelMappingButton.addEventListener("click", () => {
    if (stateEntry?.restoreConfig) {
      applyConfigToForm(app, form, stateEntry.restoreConfig);
    }
    hideAmbientLightCriteriaMappingEditor({ fieldset, creationSection, createButton, stateEntry });
  });

  removeMappingButton.addEventListener("click", async () => {
    const selectedValue = stateEntry.selectedMapping;
    if (!selectedValue || selectedValue === BASE_SELECT_VALUE) return;

    const confirmed = await confirmAmbientLightCriteriaMappingRemoval();
    if (!confirmed) return;

    controller.selectMapping(selectedValue);
    await controller.removeSelected();
    syncControllerSnapshot();
    const currentState = getCurrentState();
    updateAmbientLightCriteriaStatusLine(statusLine, currentState);
    syncAmbientLightCriteriaActiveMappingVisibility({
      switcher,
      emptyState: switcherEmptyState,
      state: currentState
    });
    refreshMappingSelector(stateEntry.selectedMapping);
    closeActionsMenu();
    ui.notifications?.info?.(
      localize("EIDOLON.LightCriteria.MappingRemoved", "Removed selected mapping.")
    );
  });
}
