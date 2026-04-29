import { localize } from "../../time-triggers/core/utils.js";
import { AMBIENT_LIGHT_BASE_SELECT_VALUE } from "./ambient-light-criteria-panel-controller.js";
import {
  applyConfigToForm,
  applyFormlessProperties,
  logAppliedColorState
} from "../views/ambient-light-criteria-form-view.js";
import { hideAmbientLightCriteriaMappingEditor } from "../views/ambient-light-criteria-mapping-editor-view.js";
import { formatAmbientLightCriteriaMappingOptionLabel } from "../views/ambient-light-criteria-panel-view.js";

const BASE_SELECT_VALUE = AMBIENT_LIGHT_BASE_SELECT_VALUE;

export function bindAmbientLightCriteriaApplyActions({
  app,
  form,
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
  closeActionsMenu
}) {
  const {
    fieldset,
    createButton,
    mappingSelect,
    applyMappingButton,
    creationSection
  } = elements;

  const applySelectedMapping = async () => {
    const selectedValue = mappingSelect.value ?? "";
    if (!selectedValue) {
      ui.notifications?.warn?.(
        localize(
          "EIDOLON.LightCriteria.SelectMappingWarning",
          "Choose a criteria mapping before applying."
        )
      );
      refreshMappingSelector(stateEntry.selectedMapping);
      return;
    }

    if (selectedValue === BASE_SELECT_VALUE) {
      const currentState = getCurrentState();
      if (!currentState?.base) {
        ui.notifications?.warn?.(
          localize(
            "EIDOLON.LightCriteria.BaseUnavailable",
            "Set a base lighting state before applying it."
          )
        );
        return;
      }
      hideAmbientLightCriteriaMappingEditor({ fieldset, creationSection, createButton, stateEntry });
      applyConfigToForm(app, form, currentState.base);
      await applyFormlessProperties(lightDocument, currentState.base);
      controller.selectMapping(BASE_SELECT_VALUE);
      await controller.persistSelectedMapping();
      syncControllerSnapshot();
      refreshMappingSelector(stateEntry.selectedMapping);
      syncStatusAndControls();
      logAppliedColorState(form, {
        mappingId: BASE_SELECT_VALUE,
        color: getCurrentState()?.base?.config?.color ?? null
      });
      ui.notifications?.info?.(
        localize(
          "EIDOLON.LightCriteria.BaseApplied",
          "Applied the base lighting state to the form."
        )
      );
      closeActionsMenu();
      return;
    }

    controller.selectMapping(selectedValue);
    const mapping = controller.getSelectedMapping();
    if (!mapping) {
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

    hideAmbientLightCriteriaMappingEditor({ fieldset, creationSection, createButton, stateEntry });
    applyConfigToForm(app, form, mapping.config);
    await applyFormlessProperties(lightDocument, mapping.config);
    controller.selectMapping(mapping.id);
    await controller.persistSelectedMapping();
    syncControllerSnapshot();
    refreshMappingSelector(stateEntry.selectedMapping);
    syncStatusAndControls();
    logAppliedColorState(form, {
      mappingId: mapping.id,
      color: mapping.config?.config?.color ?? null
    });
    const mappingLabel = formatAmbientLightCriteriaMappingOptionLabel(
      mapping,
      categoryNameLookup,
      categoryOrder
    );
    ui.notifications?.info?.(
      localize(
        "EIDOLON.LightCriteria.MappingApplied",
        "Applied mapping: {label}"
      ).replace("{label}", mappingLabel)
    );
    closeActionsMenu();
  };

  applyMappingButton.addEventListener("click", () => {
    void applySelectedMapping();
  });
  mappingSelect.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      void applySelectedMapping();
    }
  });
}
