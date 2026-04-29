import { describe, expect, it } from "vitest";
import { updateTriggerActionSections } from "../../scripts/time-triggers/ui/trigger-form-action-controller.js";

describe("trigger form action controller", () => {
  it("shows the selected action section and hides the others", () => {
    const sections = [
      { dataset: { actionConfig: "play-sound" }, style: { display: "initial" } },
      { dataset: { actionConfig: "macro" }, style: { display: "initial" } }
    ];
    const form = {
      querySelectorAll: (selector) => (selector === "[data-action-config]" ? sections : [])
    };

    updateTriggerActionSections("macro", form);

    expect(sections[0].style.display).toBe("none");
    expect(sections[1].style.display).toBe("");
  });
});
