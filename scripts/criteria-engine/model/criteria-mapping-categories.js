export function sanitizeCriteriaCategories(categories) {
  const sanitized = {};
  if (Array.isArray(categories)) {
    for (const entry of categories) {
      const categoryId = normalizeCategoryId(entry?.id ?? entry?.categoryId ?? entry?.category);
      const value = normalizeCategoryValue(entry?.value ?? entry?.selection ?? entry?.label);
      if (!categoryId || !value) continue;
      sanitized[categoryId] = value;
    }
  } else if (categories && typeof categories === "object") {
    for (const [categoryIdRaw, valueRaw] of Object.entries(categories)) {
      const categoryId = normalizeCategoryId(categoryIdRaw);
      const value = normalizeCategoryValue(valueRaw);
      if (!categoryId || !value) continue;
      sanitized[categoryId] = value;
    }
  }

  return Object.keys(sanitized).length > 0 ? sanitized : null;
}

export function computeCriteriaMappingKey(categories) {
  if (!categories || typeof categories !== "object") return "";
  const pieces = Object.entries(categories)
    .filter(([, value]) => typeof value === "string" && value)
    .map(([categoryId, value]) => `${categoryId}:${value}`);
  pieces.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  return pieces.join("|");
}

export function sanitizeCurrentSelection(selection) {
  if (!selection || typeof selection !== "object") return null;

  const mappingId =
    typeof selection.mappingId === "string" && selection.mappingId.trim()
      ? selection.mappingId.trim()
      : null;
  const categories = sanitizeCriteriaCategories(selection.categories);

  if (!mappingId && !categories) return null;

  return {
    mappingId,
    categories,
    updatedAt: Number.isFinite(selection.updatedAt) ? Number(selection.updatedAt) : Date.now()
  };
}

export function generateCriteriaMappingId() {
  if (globalThis.foundry?.utils?.randomID) {
    return globalThis.foundry.utils.randomID();
  }
  if (typeof globalThis.crypto?.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2, 10);
}

function normalizeCategoryId(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

function normalizeCategoryValue(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}
