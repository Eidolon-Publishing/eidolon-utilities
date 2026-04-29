import { duplicateData } from "../../time-triggers/core/utils.js";
import {
  computeCriteriaMappingKey,
  sanitizeCriteriaCategories,
  sanitizeCurrentSelection
} from "./criteria-mapping-categories.js";

export {
  computeCriteriaMappingKey,
  generateCriteriaMappingId,
  sanitizeCriteriaCategories,
  sanitizeCurrentSelection
} from "./criteria-mapping-categories.js";

export {
  removeCriteriaMapping,
  retargetCriteriaMapping,
  setCriteriaMappingBase,
  setCurrentCriteriaSelection,
  upsertCriteriaMapping
} from "./criteria-mapping-mutations.js";

export const EMPTY_MAPPING_STATE = Object.freeze({
  base: null,
  mappings: [],
  current: null
});

export function isPlainObject(value) {
  return value && typeof value === "object" && !Array.isArray(value);
}

export function computeDelta(base, snapshot) {
  if (!isPlainObject(snapshot)) return {};

  const delta = {};
  for (const [key, value] of Object.entries(snapshot)) {
    const baseValue = base?.[key];
    if (isPlainObject(value) && isPlainObject(baseValue)) {
      const nested = computeDelta(baseValue, value);
      if (Object.keys(nested).length > 0) {
        delta[key] = nested;
      }
    } else if (value !== baseValue) {
      delta[key] = duplicateData(value);
    }
  }
  return delta;
}

export function sanitizeCriteriaMappingState(state, { sanitizeConfigPayload, sanitizeMappingEntry }) {
  const duplicated = duplicateData(state);
  if (!duplicated || typeof duplicated !== "object") {
    return duplicateData(EMPTY_MAPPING_STATE);
  }

  const base = sanitizeConfigPayload(duplicated.base);

  const mappingEntries = Array.isArray(duplicated.mappings) ? duplicated.mappings : [];
  const deduped = new Map();
  for (const entry of mappingEntries) {
    const sanitized = sanitizeMappingEntry(entry);
    if (!sanitized) continue;
    deduped.set(sanitized.key, sanitized);
  }

  const mappings = Array.from(deduped.values());
  const mappingById = new Map(mappings.map((mapping) => [mapping.id, mapping]));

  let current = sanitizeCurrentSelection(duplicated.current);
  if (current) {
    const hasCategories = current.categories && Object.keys(current.categories).length > 0;
    if (current.mappingId && !mappingById.has(current.mappingId)) {
      const matchedId = hasCategories
        ? mappings.find((mapping) => mapping.key === computeCriteriaMappingKey(current.categories))?.id ?? null
        : null;
      if (matchedId) {
        current = {
          ...current,
          mappingId: matchedId
        };
      } else if (!hasCategories) {
        // Keep mappingId, which may be a base/default sentinel.
      } else {
        current = {
          mappingId: null,
          categories: current.categories,
          updatedAt: current.updatedAt
        };
      }
    }
  }

  return {
    base: base ?? null,
    mappings,
    current
  };
}

export function convertCriteriaStateToPresets(state, { sanitizeState }) {
  const sanitized = sanitizeState(state);
  const base = sanitized.base ?? {};
  const rules = [];

  for (const mapping of sanitized.mappings) {
    const criteria = sanitizeCriteriaCategories(mapping?.categories);
    if (!criteria) continue;

    const delta = computeDelta(base, mapping?.config ?? {});
    if (Object.keys(delta).length === 0) continue;

    rules.push({
      criteria,
      delta
    });
  }

  return {
    base,
    rules
  };
}

export function migrateCriteriaCategoriesToKeys(state, sceneCriteria = [], { sanitizeState, sanitizeMappingEntry }) {
  const { idToKey, knownKeys } = buildCriteriaCategoryKeyIndex(sceneCriteria);
  const sanitized = sanitizeState(state);

  const remapCategories = (categories) =>
    remapCriteriaCategoriesToKeys(categories, { idToKey, knownKeys });

  const mappings = sanitized.mappings
    .map((mapping) => {
      const categories = remapCategories(mapping.categories);
      if (!categories) return null;
      return sanitizeMappingEntry({
        ...mapping,
        categories,
        key: computeCriteriaMappingKey(categories)
      });
    })
    .filter(Boolean);

  let current = sanitized.current;
  if (current?.categories) {
    const categories = remapCategories(current.categories);
    current = categories
      ? {
          ...current,
          categories
        }
      : null;
  }

  return sanitizeState({
    ...sanitized,
    mappings,
    current
  });
}

function buildCriteriaCategoryKeyIndex(sceneCriteria) {
  const idToKey = new Map();
  const knownKeys = new Set();

  for (const criterion of sceneCriteria) {
    if (typeof criterion?.key === "string" && criterion.key.trim()) {
      knownKeys.add(criterion.key.trim());
    }
    if (typeof criterion?.id === "string" && criterion.id.trim() && typeof criterion?.key === "string") {
      idToKey.set(criterion.id.trim(), criterion.key.trim());
    }
  }

  return { idToKey, knownKeys };
}

function remapCriteriaCategoriesToKeys(categories, { idToKey, knownKeys }) {
  const mapped = {};
  for (const [rawCategory, rawValue] of Object.entries(categories ?? {})) {
    const category = String(rawCategory ?? "").trim();
    const value = typeof rawValue === "string" ? rawValue.trim() : "";
    if (!category || !value) continue;

    if (knownKeys.has(category)) {
      mapped[category] = value;
      continue;
    }

    const remapped = idToKey.get(category);
    if (remapped) {
      mapped[remapped] = value;
    }
  }

  return Object.keys(mapped).length ? mapped : null;
}
