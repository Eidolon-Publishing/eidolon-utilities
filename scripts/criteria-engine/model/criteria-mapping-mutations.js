import {
  computeCriteriaMappingKey,
  generateCriteriaMappingId,
  sanitizeCriteriaCategories,
  sanitizeCurrentSelection
} from "./criteria-mapping-categories.js";

export function setCriteriaMappingBase(
  state,
  config,
  {
    sanitizeConfigPayload,
    invalidConfigMessage = "Invalid configuration payload."
  }
) {
  const sanitizedConfig = sanitizeConfigPayload(config);
  if (!sanitizedConfig) {
    throw new Error(invalidConfigMessage);
  }

  return {
    ...state,
    base: sanitizedConfig
  };
}

export function upsertCriteriaMapping(
  state,
  categories,
  config,
  {
    label,
    sanitizeConfigPayload,
    sanitizeMappingEntry,
    generateMappingId = generateCriteriaMappingId,
    emptyCategoriesMessage = "Cannot create a mapping without at least one category selection.",
    invalidConfigMessage = "Invalid configuration payload.",
    sanitizeFailedMessage = "Failed to sanitize criteria mapping entry."
  }
) {
  const sanitizedCategories = sanitizeCriteriaCategories(categories);
  if (!sanitizedCategories) {
    throw new Error(emptyCategoriesMessage);
  }

  const sanitizedConfig = sanitizeConfigPayload(config);
  if (!sanitizedConfig) {
    throw new Error(invalidConfigMessage);
  }

  const key = computeCriteriaMappingKey(sanitizedCategories);
  const mappings = Array.isArray(state?.mappings) ? [...state.mappings] : [];
  const existingIndex = mappings.findIndex((mapping) => mapping?.key === key);

  const existing = existingIndex >= 0 ? mappings[existingIndex] : null;
  const id =
    typeof existing?.id === "string" && existing.id.trim()
      ? existing.id.trim()
      : generateMappingId();

  const nextEntry = sanitizeMappingEntry({
    id,
    key,
    categories: sanitizedCategories,
    config: sanitizedConfig,
    label: typeof label === "string" ? label : existing?.label ?? null,
    updatedAt: Date.now()
  });

  if (!nextEntry) {
    throw new Error(sanitizeFailedMessage);
  }

  if (existingIndex >= 0) {
    mappings[existingIndex] = nextEntry;
  } else {
    mappings.push(nextEntry);
  }

  return {
    ...state,
    mappings
  };
}

export function retargetCriteriaMapping(
  state,
  mappingId,
  categories,
  config,
  {
    replaceExisting = false,
    sanitizeConfigPayload,
    sanitizeMappingEntry,
    missingIdMessage = "A mapping id is required to retarget criteria.",
    emptyCategoriesMessage = "Cannot retarget mapping without at least one category selection.",
    invalidConfigMessage = "Invalid configuration payload.",
    missingMappingMessage = "The selected mapping no longer exists.",
    conflictMessage = "A mapping already exists for the selected criteria.",
    sanitizeFailedMessage = "Failed to sanitize updated mapping."
  }
) {
  const sanitizedMappingId = typeof mappingId === "string" ? mappingId.trim() : "";
  if (!sanitizedMappingId) {
    throw new Error(missingIdMessage);
  }

  const sanitizedCategories = sanitizeCriteriaCategories(categories);
  if (!sanitizedCategories) {
    throw new Error(emptyCategoriesMessage);
  }

  const sanitizedConfig = sanitizeConfigPayload(config);
  if (!sanitizedConfig) {
    throw new Error(invalidConfigMessage);
  }

  const mappings = Array.isArray(state?.mappings) ? [...state.mappings] : [];
  const index = mappings.findIndex((mapping) => mapping?.id === sanitizedMappingId);
  if (index < 0) {
    throw new Error(missingMappingMessage);
  }

  const nextKey = computeCriteriaMappingKey(sanitizedCategories);
  const conflictIndex = mappings.findIndex(
    (mapping, idx) => idx !== index && mapping?.key === nextKey
  );

  if (conflictIndex >= 0 && !replaceExisting) {
    throw new Error(conflictMessage);
  }

  const updatedAt = Date.now();
  const current = mappings[index];
  const next = sanitizeMappingEntry({
    ...current,
    id: sanitizedMappingId,
    key: nextKey,
    categories: sanitizedCategories,
    config: sanitizedConfig,
    updatedAt
  });
  if (!next) {
    throw new Error(sanitizeFailedMessage);
  }

  mappings[index] = next;

  let removedConflictId = null;
  if (conflictIndex >= 0) {
    const [removed] = mappings.splice(conflictIndex, 1);
    removedConflictId = removed?.id ?? null;
  }

  let currentSelection = state?.current ?? null;
  if (currentSelection && typeof currentSelection === "object") {
    if (currentSelection.mappingId === sanitizedMappingId) {
      currentSelection = {
        ...currentSelection,
        mappingId: sanitizedMappingId,
        categories: sanitizedCategories,
        updatedAt
      };
    } else if (removedConflictId && currentSelection.mappingId === removedConflictId) {
      currentSelection = {
        ...currentSelection,
        mappingId: sanitizedMappingId,
        categories: sanitizedCategories,
        updatedAt
      };
    }
  }

  return {
    ...state,
    mappings,
    current: currentSelection
  };
}

export function removeCriteriaMapping(
  state,
  mappingId,
  {
    missingIdMessage = "A mapping id is required to remove a mapping."
  } = {}
) {
  const sanitizedMappingId = typeof mappingId === "string" ? mappingId.trim() : "";
  if (!sanitizedMappingId) {
    throw new Error(missingIdMessage);
  }

  const mappings = Array.isArray(state?.mappings) ? [...state.mappings] : [];
  const index = mappings.findIndex((mapping) => mapping?.id === sanitizedMappingId);
  if (index < 0) return state;

  mappings.splice(index, 1);

  let current = state?.current ?? null;
  if (current?.mappingId === sanitizedMappingId) {
    current = null;
  }

  return {
    ...state,
    mappings,
    current
  };
}

export function setCurrentCriteriaSelection(state, selection) {
  return {
    ...state,
    current: sanitizeCurrentSelection(selection)
  };
}
