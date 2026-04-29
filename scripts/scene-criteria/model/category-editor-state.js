import {
  createSceneCriterion,
  sanitizeCriterion
} from "../core/storage.js";
import { localize } from "../../time-triggers/core/utils.js";

export function createCategoryEditorState(criterion) {
  const sanitized =
    sanitizeCriterion(criterion, 0, new Set()) ??
    createSceneCriterion(localize("EIDOLON.SceneCriteria.DefaultCategoryName", "New Criterion"));

  return {
    id: sanitized.id,
    key: sanitized.key,
    label: sanitized.label ?? "",
    values: Array.isArray(sanitized.values) ? [...sanitized.values] : [],
    default: sanitized.default
  };
}

export function buildCategoryEditorContext({ state, isNew, keyIsCustom }) {
  const values = Array.isArray(state?.values) ? state.values : [];
  return {
    isNew,
    key: state?.key ?? "",
    label: state?.label ?? "",
    defaultValue: state?.default ?? "",
    values: values.map((value, index) => ({
      index,
      value,
      selected: value === state?.default
    })),
    hasValues: values.length > 0,
    labels: buildCategoryEditorLabels(isNew),
    keyIsCustom
  };
}

export function readCategoryEditorStateFromForm(form, currentState) {
  const formData = new FormData(form);
  const label = String(formData.get("criterionLabel") ?? "").trim();
  const key = String(formData.get("criterionKey") ?? "").trim();
  const values = readCriterionValuesFromForm(form);
  const defaultSelection = String(formData.get("criterionDefault") ?? "").trim();
  const fallbackDefault = defaultSelection || values[0] || "Standard";

  return sanitizeCriterion(
    {
      id: currentState.id,
      key,
      label,
      values,
      default: fallbackDefault,
      order: Number(currentState.order ?? 0)
    },
    0,
    new Set()
  );
}

export function readCriterionValuesFromForm(form) {
  return Array.from(form.querySelectorAll('[name="criterionValues"]'))
    .map((input) => (input instanceof HTMLInputElement ? input.value.trim() : ""))
    .filter((value, index, list) => value && list.indexOf(value) === index);
}

export function slugifyCriterionKey(value) {
  const slug = String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || "criterion";
}

export function isCustomCriterionKey(state) {
  return state?.key !== slugifyCriterionKey(state?.label);
}

function buildCategoryEditorLabels(isNew) {
  return {
    label: localize("EIDOLON.SceneCriteria.CategoryNameLabel", "Criterion Label"),
    key: localize("EIDOLON.SceneCriteria.CriteriaKey", "Key"),
    values: localize("EIDOLON.SceneCriteria.ValuesLabel", "Allowed Values"),
    default: localize("EIDOLON.SceneCriteria.DefaultValue", "Default Value"),
    empty: localize(
      "EIDOLON.SceneCriteria.ValueListEmpty",
      "No values have been added to this criterion."
    ),
    addValue: localize("EIDOLON.SceneCriteria.AddValue", "Add Value"),
    removeValue: localize("EIDOLON.SceneCriteria.RemoveValue", "Remove Value"),
    valuePlaceholder: localize("EIDOLON.SceneCriteria.ValuePlaceholder", "Allowed value"),
    resetAutoKey: localize("EIDOLON.SceneCriteria.ResetAutoKey", "Reset to Auto"),
    save: isNew
      ? localize("EIDOLON.SceneCriteria.CreateCategory", "Add Criterion")
      : localize("EIDOLON.SceneCriteria.SaveCategory", "Save Criterion"),
    cancel: localize("EIDOLON.SceneCriteria.CancelEdit", "Cancel")
  };
}
