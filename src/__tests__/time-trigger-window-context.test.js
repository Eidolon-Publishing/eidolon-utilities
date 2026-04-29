import { beforeEach, describe, expect, it } from "vitest";
import {
  buildTimeTriggerWindowContext,
  formatFallbackTime
} from "../../scripts/time-triggers/core/time-trigger-window-context.js";
import {
  TIME_FORMAT_12_HOUR,
  TIME_FORMAT_24_HOUR
} from "../../scripts/time-triggers/core/constants.js";

const localizeFn = (key, fallback) => ({
  "EIDOLON.TimeTrigger.EditTimePlaceholder24": "HH:MM",
  "EIDOLON.TimeTrigger.EditTimePlaceholder12": "HH:MM AM/PM",
  "EIDOLON.TimeTrigger.EditTimeHint": "Double-click hint",
  "EIDOLON.TimeTrigger.EditTimeLabel": "New time label",
  "EIDOLON.TimeTrigger.SceneRealTimeEnable": "Enable scene real time",
  "EIDOLON.TimeTrigger.SceneRealTimeDisable": "Disable scene real time",
  "EIDOLON.TimeTrigger.SceneRealTimeManageDisabled": "Manage disabled"
}[key] ?? fallback);

describe("time trigger window context", () => {
  beforeEach(() => {
    globalThis.game = {
      i18n: {
        has: () => false,
        localize: (key) => key
      }
    };
  });

  it("formats fallback world time within the current day", () => {
    expect(formatFallbackTime(25 * 60 * 60 + 65, TIME_FORMAT_24_HOUR)).toBe("01:01:05");
    expect(formatFallbackTime(-60, TIME_FORMAT_24_HOUR)).toBe("23:59:00");
    expect(formatFallbackTime(null, TIME_FORMAT_24_HOUR)).toBe("");
  });

  it("builds a GM control context with component time and real-time enabled", () => {
    const context = buildTimeTriggerWindowContext({
      components: { hour: 14, minute: 5, second: 9 },
      worldTime: 0,
      timeFormat: TIME_FORMAT_24_HOUR,
      showControls: true,
      manageTimeEnabled: true,
      sceneAllowsRealTime: true,
      isGM: true,
      isEditingTime: true,
      editValue: "14:05",
      localizeFn
    });

    expect(context).toMatchObject({
      formattedTime: "14:05:09",
      manageTimeEnabled: true,
      sceneAllowsRealTime: true,
      realTimeButtonLabel: "Disable scene real time",
      isGM: true,
      showControls: true,
      editHint: "Double-click hint",
      editLabel: "New time label",
      editPlaceholder: "HH:MM",
      timeFormat: TIME_FORMAT_24_HOUR,
      is24Hour: true,
      isEditingTime: true,
      editValue: "14:05"
    });
    expect(context.deltas.map((delta) => delta.label)).toEqual(["-30", "-15", "-5", "+5", "+15", "+30"]);
  });

  it("hides edit labels for player contexts and uses manage-disabled real-time label", () => {
    const context = buildTimeTriggerWindowContext({
      components: {},
      worldTime: 15 * 60 * 60,
      timeFormat: TIME_FORMAT_12_HOUR,
      showControls: false,
      manageTimeEnabled: false,
      sceneAllowsRealTime: true,
      isGM: false,
      isEditingTime: true,
      editValue: "ignored",
      localizeFn
    });

    expect(context.formattedTime).toBe("3:00:00 PM");
    expect(context.realTimeButtonLabel).toBe("Manage disabled");
    expect(context.editHint).toBe("");
    expect(context.editLabel).toBe("");
    expect(context.editPlaceholder).toBe("HH:MM AM/PM");
    expect(context.editValue).toBe("ignored");
  });
});
