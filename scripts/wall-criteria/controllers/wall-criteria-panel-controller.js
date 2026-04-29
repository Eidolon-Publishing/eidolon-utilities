import { persistCriteriaMappingSelection } from "../../criteria-engine/controllers/criteria-mapping-selection-controller.js";
import {
  findCriteriaMappingIdByCategories,
  getCriteriaMappingById,
  resolveInitialCriteriaMappingSelection
} from "../../criteria-engine/model/criteria-mapping-view-model.js";
import {
  removeWallCriteriaMapping,
  retargetWallCriteriaMapping,
  storeBaseWallState,
  storeCurrentWallCriteriaSelection,
  upsertWallCriteriaMapping
} from "../core/storage.js";

export const WALL_BASE_SELECT_VALUE = "__eidolon_default__";

export function createWallCriteriaPanelController({
  wallDocument,
  initialState,
  baseSelectValue = WALL_BASE_SELECT_VALUE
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
    state = await storeBaseWallState(wallDocument, config);
    selectedMappingId = baseSelectValue;
    editingMappingId = null;
    return snapshot();
  };

  const saveMapping = async ({ categories, config }) => {
    state = editingMappingId
      ? await retargetWallCriteriaMapping(wallDocument, editingMappingId, categories, config)
      : await upsertWallCriteriaMapping(wallDocument, categories, config);
    selectedMappingId = editingMappingId
      ? editingMappingId
      : findCriteriaMappingIdByCategories(state, categories) ?? "";
    editingMappingId = null;
    return snapshot();
  };

  const getSelectedConfig = () => {
    if (!selectedMappingId) return null;
    if (selectedMappingId === baseSelectValue) return state?.base ?? null;
    return getCriteriaMappingById(state, selectedMappingId)?.config ?? null;
  };

  const persistSelectedMapping = async () => {
    const nextState = await persistCriteriaMappingSelection({
      document: wallDocument,
      state,
      selectedMappingId,
      storeCurrentSelection: storeCurrentWallCriteriaSelection,
      baseSelectValue,
      warningMessage: "eidolon-utilities | Failed to persist wall mapping selection"
    });
    if (nextState) state = nextState;
    return snapshot();
  };

  const updateSelected = async (config) => {
    if (selectedMappingId === baseSelectValue) {
      state = await storeBaseWallState(wallDocument, config);
    } else if (selectedMappingId) {
      const mapping = getCriteriaMappingById(state, selectedMappingId);
      if (!mapping) return snapshot();
      state = await upsertWallCriteriaMapping(wallDocument, mapping.categories, config, {
        label: mapping.label ?? null
      });
    }
    return snapshot();
  };

  const removeSelected = async () => {
    if (!selectedMappingId || selectedMappingId === baseSelectValue) return snapshot();
    state = await removeWallCriteriaMapping(wallDocument, selectedMappingId);
    selectedMappingId = resolveInitialCriteriaMappingSelection(state, { baseSelectValue });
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
    saveMapping,
    getSelectedConfig,
    persistSelectedMapping,
    updateSelected,
    removeSelected
  };
}
