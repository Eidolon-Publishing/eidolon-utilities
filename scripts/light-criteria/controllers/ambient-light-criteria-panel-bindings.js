import { debugLog } from "../../time-triggers/core/debug.js";
import { bindAmbientLightCriteriaPanelCommandActions } from "./ambient-light-criteria-panel-actions.js";
import { createAmbientLightCriteriaPanelSession } from "./ambient-light-criteria-panel-session.js";

export function bindAmbientLightCriteriaPanelActions({
  app,
  form,
  persistedLight,
  lightDocument,
  ambientLight,
  scene,
  controller,
  elements,
  categoriesWithValues,
  categoryNameLookup,
  categoryOrder,
  managerDialogs
}) {
  const session = createAmbientLightCriteriaPanelSession({
    app,
    controller,
    elements,
    categoriesWithValues,
    categoryNameLookup,
    categoryOrder
  });
  const currentState = session.getCurrentState();

  debugLog("LightCriteria | Controls injected", {
    sceneId: scene?.id ?? null,
    lightId: ambientLight?.id ?? null,
    hasBase: Boolean(currentState?.base),
    mappingCount: Array.isArray(currentState?.mappings) ? currentState.mappings.length : 0,
    categories: categoriesWithValues.length
  });
  session.bindSelectionEvents();
  bindAmbientLightCriteriaPanelCommandActions({
    app,
    form,
    persistedLight,
    lightDocument,
    controller,
    elements,
    categoriesWithValues,
    categoryNameLookup,
    categoryOrder,
    managerDialogs,
    session
  });
}
