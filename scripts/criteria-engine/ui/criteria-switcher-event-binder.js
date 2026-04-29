export function bindCriteriaSwitcherEvents(root, {
  onCriteriaChange,
  onResetDefaults,
  onClose
}) {
  if (!(root instanceof HTMLElement)) return;

  root.querySelectorAll("[data-criteria-key]").forEach((selectElement) => {
    selectElement.addEventListener("change", (event) => {
      const select = event.currentTarget;
      if (!(select instanceof HTMLSelectElement)) return;

      const key = select.dataset.criteriaKey;
      if (!key) return;

      onCriteriaChange?.(key, select.value);
    });
  });

  root.querySelector("[data-action='reset-defaults']")?.addEventListener("click", () => {
    onResetDefaults?.();
  });

  root.querySelector("[data-action='close-switcher']")?.addEventListener("click", () => {
    onClose?.();
  });
}
