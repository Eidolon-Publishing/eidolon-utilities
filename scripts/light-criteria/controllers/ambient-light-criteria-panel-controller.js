import { persistCriteriaMappingSelection } from "../../criteria-engine/controllers/criteria-mapping-selection-controller.js";
import {
  findCriteriaMappingIdByCategories,
  getCriteriaMappingById,
  resolveInitialCriteriaMappingSelection
} from "../../criteria-engine/model/criteria-mapping-view-model.js";
import {
  removeLightCriteriaMapping,
  retargetLightCriteriaMapping,
  storeBaseLighting,
  storeCurrentCriteriaSelection,
  upsertLightCriteriaMapping
} from "../core/storage.js";

export const AMBIENT_LIGHT_BASE_SELECT_VALUE = "__eidolon_default__";

export function createAmbientLightCriteriaPanelController({
  lightDocument,
  initialState,
  baseSelectValue = AMBIENT_LIGHT_BASE_SELECT_VALUE
}) {
  let state = initialState;
  let selectedMappingId = resolveInitialCriteriaMappingSelection(state, { baseSelectValue });
  let editingMappingId = null;

  const snapshot = () => ({
    state,
    selectedMappingId,
    editingMappingId
  });

  const selectMapping = (mappingId) => {
    selectedMappingId = mappingId ?? "";
    return snapshot();
  };

  const beginCreate = () => {
    editingMappingId = null;
    return snapshot();
  };

  const beginEdit = (mappingId = selectedMappingId) => {
    if (!mappingId || mappingId === baseSelectValue) return null;
    const mapping = getCriteriaMappingById(state, mappingId);
    if (!mapping) return null;
    editingMappingId = mapping.id;
    selectedMappingId = mapping.id;
    return mapping;
  };

  const cancelEdit = () => {
    editingMappingId = null;
    return snapshot();
  };

  const setBase = async (config) => {
    state = await storeBaseLighting(lightDocument, config);
    selectedMappingId = baseSelectValue;
    editingMappingId = null;
    return snapshot();
  };

  const findConflictForCategories = (categories) => {
    if (!editingMappingId) return null;
    const conflictId = findCriteriaMappingIdByCategories(state, categories);
    return conflictId && conflictId !== editingMappingId ? conflictId : null;
  };

  const saveMapping = async ({ categories, config, replaceExisting = false }) => {
    state = editingMappingId
      ? await retargetLightCriteriaMapping(lightDocument, editingMappingId, categories, config, {
          replaceExisting
        })
      : await upsertLightCriteriaMapping(lightDocument, categories, config, {});
    selectedMappingId = findCriteriaMappingIdByCategories(state, categories) ?? editingMappingId ?? "";
    editingMappingId = null;
    return snapshot();
  };

  const getSelectedMapping = () => getCriteriaMappingById(state, selectedMappingId);

  const getSelectedConfig = () => {
    if (!selectedMappingId) return null;
    if (selectedMappingId === baseSelectValue) return state?.base ?? null;
    return getSelectedMapping()?.config ?? null;
  };

  const persistSelectedMapping = async () => {
    const nextState = await persistCriteriaMappingSelection({
      document: lightDocument,
      state,
      selectedMappingId,
      storeCurrentSelection: storeCurrentCriteriaSelection,
      baseSelectValue,
      warningMessage: "eidolon-utilities | Failed to persist mapping selection"
    });
    if (nextState) state = nextState;
    return snapshot();
  };

  const updateSelected = async (config) => {
    if (selectedMappingId === baseSelectValue) {
      state = await storeBaseLighting(lightDocument, config);
    } else if (selectedMappingId) {
      const mapping = getSelectedMapping();
      if (!mapping) return snapshot();
      state = await upsertLightCriteriaMapping(lightDocument, mapping.categories, config, {
        label: mapping.label ?? null
      });
    }
    return snapshot();
  };

  const removeSelected = async () => {
    if (!selectedMappingId || selectedMappingId === baseSelectValue) return snapshot();
    state = await removeLightCriteriaMapping(lightDocument, selectedMappingId);
    selectedMappingId = "";
    editingMappingId = null;
    return snapshot();
  };

  return {
    snapshot,
    selectMapping,
    beginCreate,
    beginEdit,
    cancelEdit,
    setBase,
    findConflictForCategories,
    saveMapping,
    getSelectedMapping,
    getSelectedConfig,
    persistSelectedMapping,
    updateSelected,
    removeSelected
  };
}
