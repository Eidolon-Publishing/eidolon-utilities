import {
  DEFAULT_MAPPING_SELECT_VALUE,
  getCriteriaMappingById
} from "../model/criteria-mapping-view-model.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("criteria-engine.mapping-selection");

export async function persistCriteriaMappingSelection({
  document,
  state,
  selectedMappingId,
  storeCurrentSelection,
  baseSelectValue = DEFAULT_MAPPING_SELECT_VALUE,
  warningMessage = "eidolon-utilities | Failed to persist mapping selection"
}) {
  if (!document || typeof storeCurrentSelection !== "function") return null;

  try {
    if (!selectedMappingId) {
      return await storeCurrentSelection(document, {});
    }

    if (selectedMappingId === baseSelectValue) {
      return await storeCurrentSelection(document, {
        mappingId: baseSelectValue,
        categories: null,
        updatedAt: Date.now()
      });
    }

    const mapping = getCriteriaMappingById(state, selectedMappingId);
    if (!mapping) return null;

    return await storeCurrentSelection(document, {
      mappingId: mapping.id,
      categories: mapping.categories,
      updatedAt: Date.now()
    });
  } catch (error) {
    logger.warn("Failed to persist mapping selection.", { warningMessage, error });
    return null;
  }
}
