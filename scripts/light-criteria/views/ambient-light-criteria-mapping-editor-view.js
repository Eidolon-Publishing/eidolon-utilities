import { localize } from "../../time-triggers/core/utils.js";
import {
  resetCriteriaCategorySelections,
  setCriteriaCategorySelections
} from "../../criteria-engine/views/criteria-category-selection-view.js";
import { applyConfigToForm, captureAmbientLightFormConfig } from "./ambient-light-criteria-form-view.js";
import { syncAmbientLightCriteriaManagerSectionVisibility } from "./ambient-light-criteria-manager-view.js";

export function openAmbientLightCriteriaMappingEditor({
  app,
  fieldset,
  createButton,
  creationSection,
  categoryList,
  form,
  persistedLight,
  stateEntry,
  mode,
  mapping,
  preloadConfig
}) {
  if (stateEntry) {
    stateEntry.restoreConfig = captureAmbientLightFormConfig(app, persistedLight);
    stateEntry.editorMode = mode;
    stateEntry.editingMappingId = mode === "retarget" ? mapping?.id ?? null : null;
  }

  if (preloadConfig) {
    applyConfigToForm(app, form, preloadConfig);
  }

  if (mode === "retarget" && mapping?.categories) {
    setCriteriaCategorySelections(categoryList, mapping.categories);
  } else {
    resetCriteriaCategorySelections(categoryList);
  }

  const intro = creationSection.querySelector("p.notes");
  if (intro instanceof HTMLElement) {
    intro.textContent =
      mode === "retarget"
        ? localize(
            "EIDOLON.LightCriteria.EditCriteriaDescription",
            "Adjust criteria values for the selected mapping."
          )
        : localize(
            "EIDOLON.LightCriteria.CreateDescription",
            "Assign scene criteria values to map the current configuration."
          );
  }

  const saveButton = creationSection.querySelector('button[data-action="save-mapping"]');
  if (saveButton instanceof HTMLButtonElement) {
    saveButton.textContent =
      mode === "retarget"
        ? localize("EIDOLON.LightCriteria.SaveCriteriaChanges", "Save Criteria Changes")
        : localize("EIDOLON.LightCriteria.SaveMapping", "Save Mapping");
  }

  creationSection.hidden = false;
  createButton.setAttribute("aria-expanded", "true");
  syncAmbientLightCriteriaManagerSectionVisibility(fieldset, creationSection);
  requestAnimationFrame(() => {
    app.setPosition?.({ height: "auto" });
  });
}

export function hideAmbientLightCriteriaMappingEditor({
  fieldset,
  creationSection,
  createButton,
  stateEntry
}) {
  if (stateEntry) {
    stateEntry.restoreConfig = null;
    stateEntry.editorMode = "create";
    stateEntry.editingMappingId = null;
  }
  creationSection.hidden = true;
  createButton.setAttribute("aria-expanded", "false");

  const intro = creationSection.querySelector("p.notes");
  if (intro instanceof HTMLElement) {
    intro.textContent = localize(
      "EIDOLON.LightCriteria.CreateDescription",
      "Assign scene criteria values to map the current configuration."
    );
  }

  const saveButton = creationSection.querySelector('button[data-action="save-mapping"]');
  if (saveButton instanceof HTMLButtonElement) {
    saveButton.textContent = localize("EIDOLON.LightCriteria.SaveMapping", "Save Mapping");
  }

  syncAmbientLightCriteriaManagerSectionVisibility(fieldset, creationSection);
  requestAnimationFrame(() => {
    stateEntry?.app?.setPosition?.({ height: "auto" });
  });
}
