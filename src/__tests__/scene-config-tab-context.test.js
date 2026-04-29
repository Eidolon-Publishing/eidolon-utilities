import { describe, expect, it, vi } from "vitest";
import { buildTimeTriggerSceneTabContext } from "../../scripts/time-triggers/core/scene-config-tab-context.js";
import {
  FLAG_TIME_TRIGGER_ACTIVE,
  FLAG_TIME_TRIGGER_HIDE_WINDOW,
  FLAG_TIME_TRIGGER_SHOW_PLAYER_WINDOW,
  MODULE_ID
} from "../../scripts/time-triggers/core/constants.js";

const localizeFn = (_key, fallback) => fallback;

describe("time trigger scene config tab context", () => {
  it("builds flags, states, labels, and trigger summaries", () => {
    const flags = new Map([
      [FLAG_TIME_TRIGGER_ACTIVE, true],
      [FLAG_TIME_TRIGGER_HIDE_WINDOW, false],
      [FLAG_TIME_TRIGGER_SHOW_PLAYER_WINDOW, true]
    ]);
    const scene = {
      getFlag: vi.fn((_scope, key) => flags.get(key))
    };
    const trigger = {
      time: "18:30",
      action: "play-sound",
      data: { path: "sound.ogg" }
    };

    const context = buildTimeTriggerSceneTabContext({
      scene,
      triggers: [trigger],
      formatTime: (time) => `formatted ${time}`,
      getActionLabel: (action) => `Action ${action}`,
      buildActionSummaryParts: (item) => [`Sound: ${item.data.path}`],
      localizeFn
    });

    expect(scene.getFlag).toHaveBeenCalledWith(MODULE_ID, FLAG_TIME_TRIGGER_ACTIVE);
    expect(scene.getFlag).toHaveBeenCalledWith(MODULE_ID, FLAG_TIME_TRIGGER_HIDE_WINDOW);
    expect(scene.getFlag).toHaveBeenCalledWith(MODULE_ID, FLAG_TIME_TRIGGER_SHOW_PLAYER_WINDOW);
    expect(context.flags).toEqual({
      active: `flags.${MODULE_ID}.${FLAG_TIME_TRIGGER_ACTIVE}`,
      hideWindow: `flags.${MODULE_ID}.${FLAG_TIME_TRIGGER_HIDE_WINDOW}`,
      showPlayerWindow: `flags.${MODULE_ID}.${FLAG_TIME_TRIGGER_SHOW_PLAYER_WINDOW}`
    });
    expect(context.states).toEqual({
      isActive: true,
      hideWindow: false,
      showPlayerWindow: true
    });
    expect(context.labels.add).toBe("Add Trigger");
    expect(context.hints.showPlayerWindow).toBe(
      "Let non-GM players see the floating time window (without time controls)."
    );
    expect(context.triggers).toEqual([
      {
        index: 0,
        summaryParts: [
          "At formatted 18:30",
          "Do Action play-sound",
          "Sound: sound.ogg"
        ],
        tooltips: {
          triggerNow: "Trigger Now",
          edit: "Edit",
          delete: "Remove"
        }
      }
    ]);
    expect(context.hasTriggers).toBe(true);
  });

  it("uses missing time text and reports empty trigger lists", () => {
    const emptyContext = buildTimeTriggerSceneTabContext({
      scene: null,
      triggers: [],
      localizeFn
    });

    expect(emptyContext.states).toEqual({
      isActive: false,
      hideWindow: false,
      showPlayerWindow: false
    });
    expect(emptyContext.triggers).toEqual([]);
    expect(emptyContext.hasTriggers).toBe(false);

    const missingTimeContext = buildTimeTriggerSceneTabContext({
      scene: null,
      triggers: [{ time: "", action: "custom" }],
      getActionLabel: (action) => action,
      localizeFn
    });

    expect(missingTimeContext.triggers[0].summaryParts).toEqual([
      "At (No time set)",
      "Do custom"
    ]);
  });
});
