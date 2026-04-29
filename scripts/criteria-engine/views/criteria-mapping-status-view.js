export function updateCriteriaMappingStatus(element, state, {
  baseReadyLabel,
  baseMissingLabel,
  countLabel,
  joiner = " "
}) {
  if (!(element instanceof HTMLElement)) return;

  const hasBase = Boolean(state?.base);
  const mappingCount = Array.isArray(state?.mappings) ? state.mappings.length : 0;
  const baseLabel = hasBase ? baseReadyLabel : baseMissingLabel;
  const resolvedCountLabel =
    typeof countLabel === "function"
      ? countLabel(mappingCount)
      : String(countLabel ?? "").replace("{count}", String(mappingCount));

  element.textContent = [baseLabel, resolvedCountLabel].filter(Boolean).join(joiner);
}

export function updateCriteriaMappingCreateButtonState(button, {
  state,
  hasCategories,
  noBaseTitle,
  noCategoriesTitle
}) {
  if (!(button instanceof HTMLButtonElement)) return;
  const hasBase = Boolean(state?.base);
  const enabled = hasBase && hasCategories;
  button.disabled = !enabled;
  button.title = enabled ? "" : !hasBase ? noBaseTitle : noCategoriesTitle;
}

export function appendCriteriaMappingAvailabilityWarning(parent, {
  categories,
  categoriesWithValues,
  className,
  noCategoriesText,
  noValuesText
}) {
  if (!(parent instanceof HTMLElement)) return null;

  let text = null;
  if (!Array.isArray(categories) || categories.length === 0) {
    text = noCategoriesText;
  } else if (!Array.isArray(categoriesWithValues) || categoriesWithValues.length === 0) {
    text = noValuesText;
  }

  if (!text) return null;

  const warning = document.createElement("p");
  warning.classList.add("notification", "warning", className);
  warning.textContent = text;
  parent.appendChild(warning);
  return warning;
}
