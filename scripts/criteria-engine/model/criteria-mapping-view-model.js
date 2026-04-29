import { computeCriteriaMappingKey } from "./criteria-mapping-state.js";

export const DEFAULT_MAPPING_SELECT_VALUE = "__eidolon_default__";

export function buildCriteriaCategoryNameLookup(categories, { unnamedCategoryLabel = "Unnamed Category" } = {}) {
  const lookup = new Map();
  for (const category of categories ?? []) {
    if (!category) continue;
    const id = typeof category.id === "string" ? category.id : null;
    if (!id) continue;
    const name =
      typeof category.name === "string" && category.name.trim()
        ? category.name.trim()
        : unnamedCategoryLabel;
    if (!lookup.has(id)) {
      lookup.set(id, name);
    }
  }
  return lookup;
}

export function formatCriteriaMappingOptionLabel(
  mapping,
  categoryNameLookup,
  categoryOrder = [],
  {
    unnamedMappingLabel = "Unnamed Mapping",
    unnamedCategoryLabel = "Unnamed Category"
  } = {}
) {
  if (!mapping || typeof mapping !== "object") {
    return unnamedMappingLabel;
  }

  if (typeof mapping.label === "string" && mapping.label.trim()) {
    return mapping.label.trim();
  }

  const categories = mapping.categories ?? {};
  const orderedCategoryIds = [];
  const seen = new Set();

  for (const categoryId of categoryOrder) {
    if (!categoryId || seen.has(categoryId)) continue;
    orderedCategoryIds.push(categoryId);
    seen.add(categoryId);
  }

  for (const categoryId of Object.keys(categories).sort((left, right) => left.localeCompare(right))) {
    if (seen.has(categoryId)) continue;
    orderedCategoryIds.push(categoryId);
    seen.add(categoryId);
  }

  const pairs = orderedCategoryIds
    .map((categoryId) => {
      const rawValue = categories?.[categoryId];
      if (typeof rawValue !== "string" || !rawValue.trim()) return null;

      const trimmedValue = rawValue.trim();
      const categoryName = categoryNameLookup?.get?.(categoryId) ?? unnamedCategoryLabel;
      return `${categoryName}=${trimmedValue}`;
    })
    .filter(Boolean);

  return pairs.length > 0 ? pairs.join(" | ") : unnamedMappingLabel;
}

export function filterCriteriaMappingsByCriteria(mappings, filters, knownCategoryKeys) {
  const source = Array.isArray(mappings) ? mappings : [];
  const entries = Object.entries(filters ?? {}).filter(([, value]) => Boolean(value));
  if (!entries.length) return source.slice();

  return source.filter((mapping) => {
    if (!mapping || typeof mapping !== "object") return false;
    if (knownCategoryKeys && isCriteriaMappingStaleForScene(mapping, knownCategoryKeys)) return true;
    const categories = mapping.categories ?? {};
    for (const [categoryId, expected] of entries) {
      if (categories?.[categoryId] !== expected) return false;
    }
    return true;
  });
}

export function isCriteriaMappingStaleForScene(mapping, knownCategoryKeys) {
  const categories = mapping?.categories;
  if (!categories || typeof categories !== "object") return false;
  for (const key of Object.keys(categories)) {
    if (!knownCategoryKeys.has(key)) return true;
  }
  return false;
}

export function findCriteriaMappingIdByCategories(state, categoriesSelection) {
  if (!state || typeof state !== "object") return null;
  if (!Array.isArray(state.mappings)) return null;
  const key = computeCriteriaMappingKey(categoriesSelection);
  if (!key) return null;
  const mapping = state.mappings.find((entry) => entry?.key === key);
  return mapping?.id ?? null;
}

export function getCriteriaMappingById(state, mappingId) {
  if (!mappingId) return null;
  if (!state || typeof state !== "object") return null;
  if (!Array.isArray(state.mappings)) return null;
  return state.mappings.find((mapping) => mapping?.id === mappingId) ?? null;
}

export function resolveInitialCriteriaMappingSelection(
  state,
  { baseSelectValue = DEFAULT_MAPPING_SELECT_VALUE } = {}
) {
  if (!state || typeof state !== "object") return "";
  const current = state.current;

  if (current?.mappingId) {
    if (current.mappingId === baseSelectValue) {
      return state?.base ? baseSelectValue : "";
    }
    if (Array.isArray(state.mappings) && state.mappings.some((mapping) => mapping.id === current.mappingId)) {
      return current.mappingId;
    }
  }

  if (current?.categories) {
    const matched = findCriteriaMappingIdByCategories(state, current.categories);
    if (matched) return matched;
  }

  return "";
}

export function buildCriteriaMappingSwitcherState(
  state,
  selectedValue,
  {
    baseSelectValue = DEFAULT_MAPPING_SELECT_VALUE,
    allowBaseUpdateWithoutBase = false
  } = {}
) {
  const selection = typeof selectedValue === "string" ? selectedValue : "";
  const hasBase = Boolean(state?.base);
  const mappingExists =
    selection && selection !== baseSelectValue
      ? Boolean(getCriteriaMappingById(state, selection))
      : false;

  const applyDisabled = !selection || (selection === baseSelectValue ? !hasBase : !mappingExists);
  let updateDisabled = true;
  if (selection === baseSelectValue) {
    updateDisabled = allowBaseUpdateWithoutBase ? false : !hasBase;
  } else if (selection) {
    updateDisabled = !mappingExists;
  }

  const editCriteriaDisabled = !selection || selection === baseSelectValue || !mappingExists;
  const removeDisabled = !selection || selection === baseSelectValue || !mappingExists;

  return {
    selectedValue: selection,
    hasBase,
    mappingExists,
    applyDisabled,
    updateDisabled,
    editCriteriaDisabled,
    removeDisabled,
    hasEnabledAction: !updateDisabled || !editCriteriaDisabled || !removeDisabled
  };
}
