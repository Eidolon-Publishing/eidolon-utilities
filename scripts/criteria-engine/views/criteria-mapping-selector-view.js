import {
  DEFAULT_MAPPING_SELECT_VALUE,
  formatCriteriaMappingOptionLabel
} from "../model/criteria-mapping-view-model.js";

export function populateCriteriaMappingSelector(
  select,
  state,
  categoryNameLookup,
  selectedValue,
  {
    baseSelectValue = DEFAULT_MAPPING_SELECT_VALUE,
    categoryOrder = [],
    mappings = null,
    placeholderLabel = "Select a mapping",
    baseLabel = "Base State",
    unnamedMappingLabel = "Unnamed Mapping",
    unnamedCategoryLabel = "Unnamed Category",
    preservePreviousSelection = false,
    isStaleMapping = null,
    stalePrefix = "\u26A0 "
  } = {}
) {
  if (!(select instanceof HTMLSelectElement)) return;

  const selection = typeof selectedValue === "string" ? selectedValue : "";
  const hasBase = Boolean(state?.base);
  const sourceMappings = Array.isArray(mappings)
    ? mappings.slice()
    : Array.isArray(state?.mappings)
    ? state.mappings.slice()
    : [];
  const previous = select.value;

  select.innerHTML = "";

  const placeholderOption = document.createElement("option");
  placeholderOption.value = "";
  placeholderOption.textContent = placeholderLabel;
  placeholderOption.disabled = hasBase;
  select.appendChild(placeholderOption);

  const defaultOption = document.createElement("option");
  defaultOption.value = baseSelectValue;
  defaultOption.textContent = baseLabel;
  defaultOption.disabled = !hasBase;
  select.appendChild(defaultOption);

  sourceMappings
    .slice()
    .sort((a, b) => {
      const labelA = formatMappingLabel(a, categoryNameLookup, categoryOrder, {
        unnamedMappingLabel,
        unnamedCategoryLabel
      });
      const labelB = formatMappingLabel(b, categoryNameLookup, categoryOrder, {
        unnamedMappingLabel,
        unnamedCategoryLabel
      });
      return labelA.localeCompare(labelB, globalThis.game?.i18n?.lang ?? undefined, {
        sensitivity: "base"
      });
    })
    .forEach((mapping) => {
      if (!mapping?.id) return;
      const option = document.createElement("option");
      option.value = mapping.id;
      const label = formatMappingLabel(mapping, categoryNameLookup, categoryOrder, {
        unnamedMappingLabel,
        unnamedCategoryLabel
      });
      if (typeof isStaleMapping === "function" && isStaleMapping(mapping)) {
        option.textContent = `${stalePrefix}${label}`;
        option.style.fontStyle = "italic";
        option.dataset.stale = "true";
      } else {
        option.textContent = label;
      }
      select.appendChild(option);
    });

  const validValues = new Set(
    Array.from(select.options)
      .filter((option) => !option.disabled)
      .map((option) => option.value)
  );

  const preferredPrevious = hasBase && previous === "" ? "" : previous;
  const desiredValue =
    selection ||
    (preservePreviousSelection && validValues.has(preferredPrevious) ? preferredPrevious : "");

  if (desiredValue && validValues.has(desiredValue)) {
    select.value = desiredValue;
  } else if (hasBase) {
    select.value = baseSelectValue;
  } else {
    select.value = "";
  }
}

function formatMappingLabel(mapping, categoryNameLookup, categoryOrder, labels) {
  return formatCriteriaMappingOptionLabel(mapping, categoryNameLookup, categoryOrder, labels);
}
