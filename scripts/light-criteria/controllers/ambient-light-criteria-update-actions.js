import { getCriteriaMappingById } from "../../criteria-engine/model/criteria-mapping-view-model.js";
import { debugLog } from "../../time-triggers/core/debug.js";
import { localize } from "../../time-triggers/core/utils.js";
import { AMBIENT_LIGHT_BASE_SELECT_VALUE } from "./ambient-light-criteria-panel-controller.js";
import { captureAmbientLightFormConfig } from "../views/ambient-light-criteria-form-view.js";
import { formatAmbientLightCriteriaMappingOptionLabel } from "../views/ambient-light-criteria-panel-view.js";
import { createLogger } from "../../common/observability/logger.js";

const BASE_SELECT_VALUE = AMBIENT_LIGHT_BASE_SELECT_VALUE;
const logger = createLogger("light-criteria.update-actions");

export function bindAmbientLightCriteriaUpdateActions({
  app,
  persistedLight,
  lightDocument,
  controller,
  elements,
  categoryNameLookup,
  categoryOrder,
  stateEntry,
  getCurrentState,
  syncControllerSnapshot,
  syncStatusAndControls,
  refreshMappingSelector,
  closeActionsMenu,
  syncSwitcher
}) {
  const {
    makeDefaultButton,
    updateMappingButton
  } = elements;

  const updateSelectedMapping = async () => {
    const selectedValue = stateEntry.selectedMapping;
    if (!selectedValue) {
      ui.notifications?.warn?.(
        localize(
          "EIDOLON.LightCriteria.SelectMappingWarning",
          "Choose a criteria mapping before applying."
        )
      );
      return;
    }

    updateMappingButton.disabled = true;
    try {
      const config = captureAmbientLightFormConfig(app, persistedLight);
      if (selectedValue === BASE_SELECT_VALUE) {
        await controller.updateSelected(config);
        syncControllerSnapshot();
        debugLog("LightCriteria | Base lighting updated", {
          lightId: lightDocument?.id ?? null,
          configColor: config?.config?.color ?? null
        });
        ui.notifications?.info?.(
          localize(
            "EIDOLON.LightCriteria.BaseUpdated",
            "Updated the base lighting state with the current configuration."
          )
        );
        stateEntry.selectedMapping = BASE_SELECT_VALUE;
      } else {
        controller.selectMapping(selectedValue);
        const mappingBefore = controller.getSelectedMapping();
        if (!mappingBefore) {
          ui.notifications?.warn?.(
            localize(
              "EIDOLON.LightCriteria.MappingUnavailable",
              "The selected criteria mapping is no longer available."
            )
          );
          stateEntry.selectedMapping = "";
          refreshMappingSelector(stateEntry.selectedMapping);
          return;
        }

        await controller.updateSelected(config);
        syncControllerSnapshot();
        const currentState = getCurrentState();
        debugLog("LightCriteria | Mapping updated", {
          mappingId: selectedValue,
          hasColor: Boolean(config?.config?.color),
          stored: Array.isArray(currentState?.mappings)
            ? currentState.mappings.find((mapping) => mapping?.id === selectedValue)?.config ?? null
            : null
        });
        const mappingAfter = getCriteriaMappingById(currentState, selectedValue);
        const label = mappingAfter
          ? formatAmbientLightCriteriaMappingOptionLabel(mappingAfter, categoryNameLookup, categoryOrder)
          : formatAmbientLightCriteriaMappingOptionLabel(mappingBefore, categoryNameLookup, categoryOrder);
        debugLog("LightCriteria | Mapping updated", {
          mappingId: selectedValue,
          categories: mappingBefore.categories,
          updatedColor: config?.config?.color ?? null,
          storedColor: mappingAfter?.config?.config?.color ?? mappingBefore.config?.config?.color ?? null
        });
        ui.notifications?.info?.(
          localize(
            "EIDOLON.LightCriteria.MappingUpdated",
            "Saved changes to mapping: {label}"
          ).replace("{label}", label)
        );
        stateEntry.selectedMapping = selectedValue;
      }

      syncStatusAndControls();
      refreshMappingSelector(stateEntry.selectedMapping);
      closeActionsMenu();
    } catch (error) {
      logger.error("Failed to update light criteria mapping.", error, {
        lightId: persistedLight?.id ?? persistedLight?._id ?? null
      });
      ui.notifications?.error?.(
        localize(
          "EIDOLON.LightCriteria.MappingUpdateError",
          "Failed to save the mapping. Check the console for details."
        )
      );
    } finally {
      updateMappingButton.disabled = false;
      syncSwitcher();
    }
  };

  updateMappingButton.addEventListener("click", () => {
    void updateSelectedMapping();
  });

  makeDefaultButton.addEventListener("click", async () => {
    makeDefaultButton.disabled = true;
    try {
      const config = captureAmbientLightFormConfig(app, persistedLight);
      await controller.setBase(config);
      syncControllerSnapshot();
      debugLog("LightCriteria | Base lighting stored", {
        lightId: lightDocument?.id ?? null,
        configColor: config?.config?.color ?? null
      });
      ui.notifications?.info?.(
        localize(
          "EIDOLON.LightCriteria.BaseStored",
          "Saved the current configuration as the base lighting state."
        )
      );
      syncStatusAndControls();
      refreshMappingSelector(stateEntry.selectedMapping);
    } catch (error) {
      logger.error("Failed to store base light criteria state.", error, {
        lightId: persistedLight?.id ?? persistedLight?._id ?? null
      });
      ui.notifications?.error?.(
        localize(
          "EIDOLON.LightCriteria.BaseError",
          "Failed to save the base lighting state. Check the console for details."
        )
      );
    } finally {
      makeDefaultButton.disabled = false;
    }
  });
}
