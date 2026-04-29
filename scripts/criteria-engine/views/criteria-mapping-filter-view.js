export function createCriteriaMappingFilterControls(categories, {
  classBase,
  headingLabel,
  unnamedCategoryLabel,
  anyLabel,
  clearLabel
}) {
  const details = document.createElement("details");
  details.classList.add(`${classBase}__filter-details`);

  const summary = document.createElement("summary");
  summary.classList.add(`${classBase}__filter-summary`);

  const summaryLabel = document.createElement("span");
  summaryLabel.classList.add(`${classBase}__filter-summary-label`);
  summaryLabel.textContent = headingLabel;
  summary.appendChild(summaryLabel);

  const meta = document.createElement("span");
  meta.classList.add(`${classBase}__filter-meta`);
  summary.appendChild(meta);

  details.appendChild(summary);

  const panel = document.createElement("div");
  panel.classList.add(`${classBase}__filter-panel`);

  const grid = document.createElement("div");
  grid.classList.add(`${classBase}__filter-grid`);

  for (const category of categories ?? []) {
    const filterLabel = document.createElement("label");
    filterLabel.classList.add(`${classBase}__filter`);

    const name = document.createElement("span");
    name.classList.add(`${classBase}__filter-name`);
    name.textContent = category.name?.trim?.() ? category.name.trim() : unnamedCategoryLabel;
    filterLabel.appendChild(name);

    const select = document.createElement("select");
    select.dataset.filterCategoryId = category.id;
    select.classList.add(`${classBase}__filter-select`);

    const anyOption = document.createElement("option");
    anyOption.value = "";
    anyOption.textContent = anyLabel;
    select.appendChild(anyOption);

    for (const value of category.values ?? []) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.appendChild(option);
    }

    filterLabel.appendChild(select);
    grid.appendChild(filterLabel);
  }

  panel.appendChild(grid);

  const actions = document.createElement("div");
  actions.classList.add(`${classBase}__filter-actions`);

  const clearButton = document.createElement("button");
  clearButton.type = "button";
  clearButton.dataset.action = "clear-mapping-filters";
  clearButton.classList.add(`${classBase}__button`, "secondary", "compact");
  clearButton.textContent = clearLabel;
  actions.appendChild(clearButton);

  panel.appendChild(actions);
  details.appendChild(panel);
  details.hidden = !Array.isArray(categories) || categories.length === 0;

  return {
    details,
    grid,
    meta,
    clearButton
  };
}

export function readCriteriaMappingFilterSelections(container) {
  const filters = {};
  if (!(container instanceof HTMLElement)) return filters;

  container.querySelectorAll("select[data-filter-category-id]").forEach((select) => {
    const categoryId = select.dataset.filterCategoryId;
    const value = select.value?.trim?.();
    if (!categoryId || !value) return;
    filters[categoryId] = value;
  });

  return filters;
}

export function resetCriteriaMappingFilterSelections(container) {
  if (!(container instanceof HTMLElement)) return;
  container.querySelectorAll("select[data-filter-category-id]").forEach((select) => {
    select.value = "";
  });
}

export function updateCriteriaMappingFilterMeta(
  element,
  { totalCount = 0, visibleCount = 0, hasFilters = false, activeFilterCount = 0 } = {},
  {
    allLabel,
    activeLabel
  }
) {
  if (!(element instanceof HTMLElement)) return;

  if (!hasFilters) {
    element.textContent = allLabel.replace("{count}", String(totalCount));
    return;
  }

  element.textContent = activeLabel
    .replace("{active}", String(activeFilterCount))
    .replace("{visible}", String(visibleCount))
    .replace("{total}", String(totalCount));
}
