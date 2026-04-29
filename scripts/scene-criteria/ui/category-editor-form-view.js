import { escapeHtml, localize } from "../../time-triggers/core/utils.js";
import { readCriterionValuesFromForm } from "../model/category-editor-state.js";

export function bindCategoryEditorForm(form, {
  keyIsCustom,
  onSubmit,
  onAddValue,
  onLabelInput,
  onKeyInput,
  onResetAutoKey,
  onRemoveValue,
  onValuesChanged,
  onCancel
}) {
  form.addEventListener("submit", onSubmit);
  form.querySelector('[data-action="add-value"]')?.addEventListener("click", onAddValue);
  form.querySelector('input[name="criterionLabel"]')?.addEventListener("input", onLabelInput);
  form.querySelector('input[name="criterionKey"]')?.addEventListener("input", onKeyInput);
  form
    .querySelector('[data-action="reset-auto-key"]')
    ?.addEventListener("click", onResetAutoKey);
  form.querySelectorAll('[data-action="remove-value"]').forEach((button) => {
    button.addEventListener("click", onRemoveValue);
  });
  form.querySelectorAll('input[name="criterionValues"]').forEach((input) => {
    input.addEventListener("input", onValuesChanged);
  });
  form.querySelector('[data-action="cancel"]')?.addEventListener("click", onCancel);

  syncAutoKeyButton(form, keyIsCustom);
  syncDefaultOptions(form);
}

export function appendCriterionValueRow(form, { onRemoveValue, onValuesChanged }) {
  const list = form.querySelector(".scene-criterion-editor__values");
  if (!(list instanceof HTMLElement)) return;

  list.querySelector(".scene-criterion-editor__empty")?.remove();

  const row = document.createElement("div");
  row.classList.add("scene-criterion-editor__value");
  const placeholder = escapeHtml(localize("EIDOLON.SceneCriteria.ValuePlaceholder", "Allowed value"));
  const removeLabel = escapeHtml(localize("EIDOLON.SceneCriteria.RemoveValue", "Remove Value"));
  row.innerHTML = `
      <input type="text" name="criterionValues" value="" placeholder="${placeholder}" class="form-control">
      <button type="button" class="icon" data-action="remove-value" aria-label="${removeLabel}" title="${removeLabel}">
        <i class="fa-solid fa-trash"></i>
      </button>
    `;
  list.appendChild(row);
  row.querySelector('[data-action="remove-value"]')?.addEventListener("click", onRemoveValue);
  row.querySelector('input[name="criterionValues"]')?.addEventListener("input", onValuesChanged);
  syncDefaultOptions(form);
  row.querySelector('input[name="criterionValues"]')?.focus();
}

export function ensureCriterionValueEmptyState(form) {
  const list = form.querySelector(".scene-criterion-editor__values");
  if (!(list instanceof HTMLElement)) return;
  if (list.querySelector(".scene-criterion-editor__value")) return;

  const message = document.createElement("p");
  message.classList.add("notes", "scene-criterion-editor__empty");
  message.textContent = localize(
    "EIDOLON.SceneCriteria.ValueListEmpty",
    "No values have been added to this criterion."
  );
  list.appendChild(message);
}

export function syncAutoKeyButton(form, keyIsCustom) {
  const button = form.querySelector('[data-action="reset-auto-key"]');
  if (!(button instanceof HTMLButtonElement)) return;
  button.disabled = !keyIsCustom;
}

export function syncDefaultOptions(form) {
  const select = form.querySelector('select[name="criterionDefault"]');
  if (!(select instanceof HTMLSelectElement)) return;

  const current = select.value?.trim?.() ?? "";
  const values = readCriterionValuesFromForm(form);
  const emptyLabel =
    select.dataset.emptyLabel ||
    localize("EIDOLON.SceneCriteria.ValueListEmpty", "No values have been added to this criterion.");

  select.innerHTML = "";

  if (!values.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = emptyLabel;
    option.selected = true;
    select.appendChild(option);
    return;
  }

  const selected = values.includes(current) ? current : values[0];
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    option.selected = value === selected;
    select.appendChild(option);
  }
}
