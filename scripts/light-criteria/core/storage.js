import { MODULE_ID, FLAG_LIGHT_CRITERIA } from "./constants.js";
import { duplicateData } from "../../time-triggers/core/utils.js";
import {
  EMPTY_MAPPING_STATE,
  computeCriteriaMappingKey,
  convertCriteriaStateToPresets,
  generateCriteriaMappingId,
  migrateCriteriaCategoriesToKeys,
  removeCriteriaMapping,
  sanitizeCriteriaCategories,
  sanitizeCriteriaMappingState,
  setCriteriaMappingBase,
  setCurrentCriteriaSelection,
  retargetCriteriaMapping,
  upsertCriteriaMapping
} from "../../criteria-engine/model/criteria-mapping-state.js";

const EMPTY_STATE = EMPTY_MAPPING_STATE;

/**
 * Read the full criteria-mapping state from a light's module flags, sanitized.
 * @param {AmbientLightDocument} light
 * @returns {{ base: object|null, mappings: object[], current: object|null }}
 */
export function getLightCriteriaState(light) {
  const raw =
    light?.getFlag?.(MODULE_ID, FLAG_LIGHT_CRITERIA) ??
    EMPTY_STATE;
  return sanitizeLightCriteriaState(raw);
}

/**
 * Replace the entire criteria-mapping state on a light's module flags.
 * Clears the flag entirely when state is empty.
 * @param {AmbientLightDocument} light
 * @param {object} state
 * @returns {Promise<object>} The sanitized state that was persisted.
 */
export async function setLightCriteriaState(light, state) {
  const sanitized = sanitizeLightCriteriaState(state);
  if (!light?.setFlag) {
    return sanitized;
  }

  const hasBase = sanitized.base !== null;
  const hasMappings = sanitized.mappings.length > 0;
  const hasCurrent = sanitized.current !== null;

  if (!hasBase && !hasMappings && !hasCurrent) {
    if (typeof light.unsetFlag === "function") {
      await light.unsetFlag(MODULE_ID, FLAG_LIGHT_CRITERIA);
    } else {
      await light.setFlag(MODULE_ID, FLAG_LIGHT_CRITERIA, null);
    }
    return EMPTY_STATE;
  }

  await light.setFlag(MODULE_ID, FLAG_LIGHT_CRITERIA, sanitized);
  return sanitized;
}

/**
 * Read-modify-write helper. Calls `updater(currentState)` and persists the result.
 * @param {AmbientLightDocument} light
 * @param {(state: object) => object|Promise<object>} updater
 * @returns {Promise<object>}
 */
export async function updateLightCriteriaState(light, updater) {
  if (typeof updater !== "function") {
    throw new TypeError("updateLightCriteriaState requires an updater function.");
  }

  const current = duplicateData(getLightCriteriaState(light));
  const updated = await updater(current);
  return setLightCriteriaState(light, updated);
}

/**
 * Save a light config as the base lighting state.
 * @param {AmbientLightDocument} light
 * @param {object} config  Light config payload (color, alpha, etc.)
 */
export async function storeBaseLighting(light, config) {
  return updateLightCriteriaState(light, (state) =>
    setCriteriaMappingBase(state, config, {
      sanitizeConfigPayload: sanitizeLightConfigPayload,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}

/**
 * Insert or update a criteria mapping for the given category combination.
 * Matching is by computed key (sorted category pairs), so order doesn't matter.
 * @param {AmbientLightDocument} light
 * @param {object|Array} categories  Category selections (e.g. `{ mood: "Night" }`)
 * @param {object} config            Light config payload
 * @param {object} [options]
 * @param {string} [options.label]   Optional display label
 */
export async function upsertLightCriteriaMapping(light, categories, config, { label } = {}) {
  return updateLightCriteriaState(light, (state) =>
    upsertCriteriaMapping(state, categories, config, {
      label,
      sanitizeConfigPayload: sanitizeLightConfigPayload,
      sanitizeMappingEntry: sanitizeCriteriaMappingEntry,
      generateMappingId: generateLightMappingId,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}

/**
 * Retarget an existing mapping to a new criteria selection.
 * Optionally replaces any conflicting mapping already using the target key.
 * @param {AmbientLightDocument} light
 * @param {string} mappingId
 * @param {object|Array} categories
 * @param {object} config
 * @param {object} [options]
 * @param {boolean} [options.replaceExisting=false]
 */
export async function retargetLightCriteriaMapping(
  light,
  mappingId,
  categories,
  config,
  { replaceExisting = false } = {}
) {
  return updateLightCriteriaState(light, (state) =>
    retargetCriteriaMapping(state, mappingId, categories, config, {
      replaceExisting,
      sanitizeConfigPayload: sanitizeLightConfigPayload,
      sanitizeMappingEntry: sanitizeCriteriaMappingEntry,
      invalidConfigMessage: "Invalid light configuration payload."
    })
  );
}

/**
 * Remove a mapping by id.
 * @param {AmbientLightDocument} light
 * @param {string} mappingId
 */
export async function removeLightCriteriaMapping(light, mappingId) {
  return updateLightCriteriaState(light, (state) => removeCriteriaMapping(state, mappingId));
}

/**
 * Persist which mapping (by ID) and categories are currently active on a light.
 * @param {AmbientLightDocument} light
 * @param {object} selection  `{ mappingId, categories, updatedAt }`
 */
export async function storeCurrentCriteriaSelection(light, selection) {
  return updateLightCriteriaState(light, (state) => setCurrentCriteriaSelection(state, selection));
}

/**
 * Convert current light criteria mappings into a `{ base, rules[] }` resolver shape.
 */
export function convertLightCriteriaStateToPresets(state) {
  return convertCriteriaStateToPresets(state, {
    sanitizeState: sanitizeLightCriteriaState
  });
}

/**
 * One-way migration: remap mapping category keys from criterion IDs to criterion keys.
 * Unknown categories are dropped.
 */
export function migrateLightCriteriaCategoriesToKeys(state, sceneCriteria = []) {
  return migrateCriteriaCategoriesToKeys(state, sceneCriteria, {
    sanitizeState: sanitizeLightCriteriaState,
    sanitizeMappingEntry: sanitizeCriteriaMappingEntry
  });
}

/**
 * Deep-clone and normalize a raw criteria state object.
 * Deduplicates mappings by key and repairs stale `current.mappingId` references.
 * @param {object} state
 * @returns {{ base: object|null, mappings: object[], current: object|null }}
 */
export function sanitizeLightCriteriaState(state) {
  return sanitizeCriteriaMappingState(state, {
    sanitizeConfigPayload: sanitizeLightConfigPayload,
    sanitizeMappingEntry: sanitizeCriteriaMappingEntry
  });
}

/**
 * Deep-clone a light config and strip everything except the `config` subtree
 * (and `hidden` for No Lights mappings).
 *
 * The full document includes positional fields (x, y, elevation, rotation),
 * state fields (vision, walls), and other modules' flags — none of which
 * belong in a criteria mapping. Only the lighting configuration matters.
 * @param {object} payload
 * @returns {object|null} Sanitized config, or null if invalid.
 */
export function sanitizeLightConfigPayload(payload) {
  const duplicated = duplicateData(payload);
  if (!duplicated || typeof duplicated !== "object") return null;

  // Keep only lighting-relevant top-level keys
  const ALLOWED_KEYS = new Set(["config", "hidden", "vision"]);
  for (const key of Object.keys(duplicated)) {
    if (!ALLOWED_KEYS.has(key)) {
      delete duplicated[key];
    }
  }

  return duplicated;
}

/**
 * Validate and normalize a single criteria mapping entry (categories + config + metadata).
 * @param {object} entry
 * @returns {object|null} Sanitized entry with `id`, `key`, `categories`, `config`, `updatedAt`, or null.
 */
export function sanitizeCriteriaMappingEntry(entry) {
  if (!entry || typeof entry !== "object") return null;

  const categories = sanitizeCriteriaCategories(entry.categories);
  if (!categories) return null;

  const config = sanitizeLightConfigPayload(entry.config);
  if (!config) return null;

  const id =
    typeof entry.id === "string" && entry.id.trim()
      ? entry.id.trim()
      : generateLightMappingId();
  const key = computeCriteriaMappingKey(categories);

  const result = {
    id,
    key,
    categories,
    config,
    updatedAt: Number.isFinite(entry.updatedAt) ? Number(entry.updatedAt) : Date.now()
  };

  if (typeof entry.label === "string" && entry.label.trim()) {
    result.label = entry.label.trim();
  }

  return result;
}

export { computeCriteriaMappingKey, sanitizeCriteriaCategories };

/** Generate a random ID, preferring Foundry's `randomID` when available. */
export function generateLightMappingId() {
  return generateCriteriaMappingId();
}
