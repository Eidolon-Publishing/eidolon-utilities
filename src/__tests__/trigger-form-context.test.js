import { describe, expect, it, vi } from "vitest";
import { buildTriggerFormContext } from "../../scripts/time-triggers/core/trigger-form-context.js";
import {
  ACTION_PLAY_SOUND,
  TIME_FORMAT_12_HOUR,
  TIME_FORMAT_24_HOUR
} from "../../scripts/time-triggers/core/constants.js";

const localizeFn = (_key, fallback) => fallback;

describe("trigger form context", () => {
  it("builds the default play-sound form context", () => {
    const buildActionSection = vi.fn((trigger) => `<section>${trigger.action}</section>`);

    const context = buildTriggerFormContext({
      trigger: null,
      actions: [
        { id: ACTION_PLAY_SOUND, label: "Play Sound" },
        { id: "macro", label: () => "Run Macro" }
      ],
      buildActionSection,
      getTimeValues: () => ({
        format: TIME_FORMAT_12_HOUR,
        canonical: "",
        hour: "",
        minute: "",
        period: "AM"
      }),
      getPeriods: () => [
        { value: "AM", label: "AM" },
        { value: "PM", label: "PM" }
      ],
      localizeFn
    });

    expect(context.timeFormat).toBe(TIME_FORMAT_12_HOUR);
    expect(context.is12HourFormat).toBe(true);
    expect(context.timePeriodOptions).toEqual([
      { value: "AM", label: "AM", selected: true },
      { value: "PM", label: "PM", selected: false }
    ]);
    expect(context.actions).toEqual([
      { id: ACTION_PLAY_SOUND, label: "Play Sound", selected: true },
      { id: "macro", label: "Run Macro", selected: false }
    ]);
    expect(context.actionSections).toEqual([
      { id: ACTION_PLAY_SOUND, visible: true, content: `<section>${ACTION_PLAY_SOUND}</section>` },
      { id: "macro", visible: false, content: "<section>macro</section>" }
    ]);
    expect(context.allowReplayOnRewind).toBe(false);
    expect(context.labels.save).toBe("Save Trigger");
  });

  it("selects the trigger action and suppresses empty action sections", () => {
    const context = buildTriggerFormContext({
      trigger: {
        id: "trigger-a",
        time: "18:30",
        action: "macro",
        allowReplayOnRewind: true,
        data: { macroId: "abc" }
      },
      actions: [
        { id: ACTION_PLAY_SOUND, label: "Play Sound" },
        { id: "macro", label: "Run Macro" },
        { id: "empty", label: "Empty" }
      ],
      buildActionSection: (trigger) => (trigger.action === "empty" ? "" : `<section>${trigger.action}</section>`),
      getTimeValues: () => ({
        format: TIME_FORMAT_24_HOUR,
        canonical: "18:30",
        hour: "18",
        minute: "30"
      }),
      localizeFn
    });

    expect(context.timeValue).toBe("18:30");
    expect(context.timeHourValue).toBe("18");
    expect(context.timeMinuteValue).toBe("30");
    expect(context.timePeriodValue).toBe("");
    expect(context.is24HourFormat).toBe(true);
    expect(context.timePeriodOptions).toEqual([]);
    expect(context.actions).toEqual([
      { id: ACTION_PLAY_SOUND, label: "Play Sound", selected: false },
      { id: "macro", label: "Run Macro", selected: true },
      { id: "empty", label: "Empty", selected: false }
    ]);
    expect(context.actionSections).toEqual([
      { id: ACTION_PLAY_SOUND, visible: false, content: `<section>${ACTION_PLAY_SOUND}</section>` },
      { id: "macro", visible: true, content: "<section>macro</section>" }
    ]);
    expect(context.allowReplayOnRewind).toBe(true);
  });
});
