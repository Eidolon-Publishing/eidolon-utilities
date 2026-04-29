import { localize } from "../../time-triggers/core/utils.js";

export function buildCriteriaSwitcherContext({
  scene,
  criteria,
  state,
  localizeFn = localize
}) {
  const hasScene = Boolean(scene);
  const hasCriteria = hasScene && criteria.length > 0;

  return {
    hasScene,
    hasCriteria,
    sceneName: scene?.name ?? localizeFn("EIDOLON.CriteriaSwitcher.NoScene", "No active scene"),
    labels: {
      subtitle: localizeFn(
        "EIDOLON.CriteriaSwitcher.Subtitle",
        "Switch criteria live and immediately apply all mapped updates."
      ),
      empty: localizeFn(
        "EIDOLON.CriteriaSwitcher.Empty",
        "No criteria found for this scene. Configure criteria first."
      ),
      reset: localizeFn("EIDOLON.CriteriaSwitcher.Reset", "Reset Defaults"),
      close: localizeFn("EIDOLON.CriteriaSwitcher.Close", "Close"),
      applying: localizeFn("EIDOLON.CriteriaSwitcher.Applying", "Applying changes..."),
      ready: localizeFn("EIDOLON.CriteriaSwitcher.Ready", "Ready")
    },
    criteria: criteria.map((criterion) => ({
      key: criterion.key,
      label: criterion.label || criterion.key,
      values: criterion.values.map((value) => ({
        value,
        selected: state?.[criterion.key] === value
      })),
      defaultValue: criterion.default
    })),
    stateSummary: formatCriteriaSwitcherStateSummary(criteria, state)
  };
}

export function formatCriteriaSwitcherStateSummary(criteria, state) {
  if (!criteria.length) return "-";
  return `[${criteria.map((criterion) => state?.[criterion.key] ?? criterion.default).join(" | ")}]`;
}
