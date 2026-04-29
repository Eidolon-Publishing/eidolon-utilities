export function createCriteriaCategorySelectionList(categories, {
  classBase,
  unnamedCategoryLabel,
  placeholderLabel
}) {
  const list = document.createElement("div");
  list.classList.add(`${classBase}__category-list`);

  for (const category of categories ?? []) {
    const row = document.createElement("label");
    row.classList.add(`${classBase}__category`);

    const name = document.createElement("span");
    name.classList.add(`${classBase}__category-name`);
    name.textContent = category.name?.trim?.() ? category.name.trim() : unnamedCategoryLabel;
    row.appendChild(name);

    const select = document.createElement("select");
    select.dataset.categoryId = category.id;
    select.classList.add(`${classBase}__category-select`);

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = placeholderLabel;
    select.appendChild(placeholder);

    for (const value of category.values ?? []) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.appendChild(option);
    }

    row.appendChild(select);
    list.appendChild(row);
  }

  return list;
}

export function readCriteriaCategorySelections(container) {
  const selection = {};
  container.querySelectorAll("select[data-category-id]").forEach((select) => {
    const categoryId = select.dataset.categoryId;
    const value = select.value?.trim?.();
    if (!categoryId || !value) return;
    selection[categoryId] = value;
  });
  return Object.keys(selection).length > 0 ? selection : null;
}

export function resetCriteriaCategorySelections(container) {
  container.querySelectorAll("select[data-category-id]").forEach((select) => {
    select.value = "";
  });
}

export function setCriteriaCategorySelections(container, categories) {
  const normalized = categories && typeof categories === "object" ? categories : {};
  container.querySelectorAll("select[data-category-id]").forEach((select) => {
    const categoryId = select.dataset.categoryId;
    if (!categoryId) return;
    const value = normalized[categoryId];
    select.value = typeof value === "string" ? value : "";
  });
}
