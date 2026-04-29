import { bindAmbientLightCriteriaApplyActions } from "./ambient-light-criteria-apply-actions.js";
import { bindAmbientLightCriteriaEditorActions } from "./ambient-light-criteria-editor-actions.js";
import { bindAmbientLightCriteriaUpdateActions } from "./ambient-light-criteria-update-actions.js";

export function bindAmbientLightCriteriaPanelCommandActions({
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
}) {
  const { stateEntry } = session;
  let currentState = session.getCurrentState();

  const syncControllerSnapshot = () => {
    session.syncControllerSnapshot();
    currentState = session.getCurrentState();
  };
  const syncStatusAndControls = () => {
    session.syncStatusAndControls();
    currentState = session.getCurrentState();
  };
  const refreshMappingSelector = (...args) => {
    session.refreshMappingSelector(...args);
    currentState = session.getCurrentState();
  };
  const closeActionsMenu = () => session.closeActionsMenu();
  const getCurrentState = () => currentState;

  bindAmbientLightCriteriaApplyActions({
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
  });

  bindAmbientLightCriteriaUpdateActions({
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
    syncSwitcher: session.syncSwitcher
  });

  refreshMappingSelector(stateEntry.selectedMapping);
  bindAmbientLightCriteriaEditorActions({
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
  });
}
