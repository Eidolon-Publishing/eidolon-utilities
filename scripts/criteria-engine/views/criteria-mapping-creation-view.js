import { createCriteriaCategorySelectionList } from "./criteria-category-selection-view.js";

export function createCriteriaMappingCreationSection(categories, {
  classBase,
  description,
  unnamedCategoryLabel,
  categoryPlaceholderLabel,
  saveLabel,
  cancelLabel,
  includeSectionDataset = false,
  saveAction = null,
  cancelAction = null
}) {
  const section = document.createElement("div");
  section.classList.add(`${classBase}__creation`);
  section.hidden = true;
  if (includeSectionDataset) {
    section.dataset.section = "creation";
  }

  const intro = document.createElement("p");
  intro.classList.add("notes");
  intro.textContent = description;
  section.appendChild(intro);

  const categoryList = createCriteriaCategorySelectionList(categories, {
    classBase,
    unnamedCategoryLabel,
    placeholderLabel: categoryPlaceholderLabel
  });
  section.appendChild(categoryList);

  const actions = document.createElement("div");
  actions.classList.add(`${classBase}__creation-actions`);
  section.appendChild(actions);

  const saveButton = document.createElement("button");
  saveButton.type = "button";
  if (saveAction) saveButton.dataset.action = saveAction;
  saveButton.classList.add(`${classBase}__button`, "primary");
  saveButton.textContent = saveLabel;
  actions.appendChild(saveButton);

  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  if (cancelAction) cancelButton.dataset.action = cancelAction;
  cancelButton.classList.add(`${classBase}__button`, "secondary");
  cancelButton.textContent = cancelLabel;
  actions.appendChild(cancelButton);

  return {
    section,
    intro,
    categoryList,
    saveButton,
    cancelButton
  };
}
