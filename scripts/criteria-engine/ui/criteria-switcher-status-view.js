import { localize } from "../../time-triggers/core/utils.js";

export function updateCriteriaSwitcherStatus(root, {
  mode,
  detail = "",
  summary = "",
  localizeFn = localize
}) {
  if (!(root instanceof HTMLElement)) return;

  const node = root.querySelector("[data-role='status']");
  if (!(node instanceof HTMLElement)) return;

  node.dataset.mode = mode;

  switch (mode) {
    case "applying":
      node.textContent = localizeFn("EIDOLON.CriteriaSwitcher.Applying", "Applying changes...");
      break;
    case "error":
      node.textContent = `${localizeFn("EIDOLON.CriteriaSwitcher.Error", "Error")}: ${detail}`;
      break;
    case "ready":
    default:
      node.textContent = `${localizeFn("EIDOLON.CriteriaSwitcher.Ready", "Ready")}: ${summary}`;
      break;
  }
}
