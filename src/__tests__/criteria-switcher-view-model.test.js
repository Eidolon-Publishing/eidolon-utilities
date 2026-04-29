import { describe, expect, it } from "vitest";
import {
  buildCriteriaSwitcherContext,
  formatCriteriaSwitcherStateSummary
} from "../../scripts/criteria-engine/ui/criteria-switcher-view-model.js";

const localizeFn = (key, fallback) => ({
  "EIDOLON.CriteriaSwitcher.NoScene": "No scene",
  "EIDOLON.CriteriaSwitcher.Subtitle": "Subtitle",
  "EIDOLON.CriteriaSwitcher.Empty": "Empty",
  "EIDOLON.CriteriaSwitcher.Reset": "Reset",
  "EIDOLON.CriteriaSwitcher.Close": "Close",
  "EIDOLON.CriteriaSwitcher.Applying": "Applying",
  "EIDOLON.CriteriaSwitcher.Ready": "Ready"
}[key] ?? fallback);

describe("criteria switcher view model", () => {
  it("builds an empty no-scene context", () => {
    expect(buildCriteriaSwitcherContext({
      scene: null,
      criteria: [],
      state: {},
      localizeFn
    })).toMatchObject({
      hasScene: false,
      hasCriteria: false,
      sceneName: "No scene",
      stateSummary: "-",
      labels: {
        subtitle: "Subtitle",
        empty: "Empty",
        reset: "Reset",
        close: "Close",
        applying: "Applying",
        ready: "Ready"
      },
      criteria: []
    });
  });

  it("marks selected criterion values and summarizes current state", () => {
    const criteria = [
      { key: "weather", label: "Weather", values: ["sun", "rain"], default: "sun" },
      { key: "mood", label: "", values: ["calm", "tense"], default: "calm" }
    ];

    const context = buildCriteriaSwitcherContext({
      scene: { name: "Courtyard" },
      criteria,
      state: { weather: "rain" },
      localizeFn
    });

    expect(context.hasScene).toBe(true);
    expect(context.hasCriteria).toBe(true);
    expect(context.sceneName).toBe("Courtyard");
    expect(context.stateSummary).toBe("[rain | calm]");
    expect(context.criteria[0]).toMatchObject({
      key: "weather",
      label: "Weather",
      defaultValue: "sun",
      values: [
        { value: "sun", selected: false },
        { value: "rain", selected: true }
      ]
    });
    expect(context.criteria[1].label).toBe("mood");
  });

  it("formats an empty summary when no criteria are configured", () => {
    expect(formatCriteriaSwitcherStateSummary([], { weather: "rain" })).toBe("-");
  });
});
