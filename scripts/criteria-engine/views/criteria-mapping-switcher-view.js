import {
  DEFAULT_MAPPING_SELECT_VALUE,
  buildCriteriaMappingSwitcherState
} from "../model/criteria-mapping-view-model.js";

export function syncCriteriaMappingSwitcherControls({
  mappingSelect,
  applyButton,
  updateButton,
  editCriteriaButton,
  removeButton,
  actionsMenu,
  state,
  baseSelectValue = DEFAULT_MAPPING_SELECT_VALUE,
  allowBaseUpdateWithoutBase = false
}) {
  const switcherState = buildCriteriaMappingSwitcherState(state, mappingSelect?.value ?? "", {
    baseSelectValue,
    allowBaseUpdateWithoutBase
  });

  if (applyButton instanceof HTMLButtonElement) {
    applyButton.disabled = switcherState.applyDisabled;
  }

  if (updateButton instanceof HTMLButtonElement) {
    updateButton.disabled = switcherState.updateDisabled;
  }

  if (editCriteriaButton instanceof HTMLButtonElement) {
    editCriteriaButton.disabled = switcherState.editCriteriaDisabled;
  }

  if (removeButton instanceof HTMLButtonElement) {
    removeButton.disabled = switcherState.removeDisabled;
  }

  if (actionsMenu instanceof HTMLElement) {
    actionsMenu.classList.toggle("is-disabled", !switcherState.hasEnabledAction);
    if (!switcherState.hasEnabledAction && "open" in actionsMenu) {
      actionsMenu.open = false;
    }
  }

  return switcherState;
}

export function syncCriteriaMappingActiveVisibility({ switcher, emptyState, state }) {
  const hasBase = Boolean(state?.base);

  if (switcher instanceof HTMLElement) {
    switcher.hidden = !hasBase;
  }

  if (emptyState instanceof HTMLElement) {
    emptyState.hidden = hasBase;
  }
}
