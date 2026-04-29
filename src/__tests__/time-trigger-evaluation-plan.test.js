import { describe, expect, it, vi } from "vitest";
import { SECONDS_PER_DAY } from "../../scripts/time-triggers/core/constants.js";
import { createTimeTriggerEvaluationPlan } from "../../scripts/time-triggers/core/time-trigger-evaluation-plan.js";

describe("time trigger evaluation plan", () => {
  it("queues due triggers in chronological order without mutating source history", () => {
    const triggerA = { id: "a", time: "00:00:30" };
    const triggerB = { id: "b", time: "00:01:30" };
    const history = { b: 10 };

    const plan = createTimeTriggerEvaluationPlan({
      triggers: [triggerB, triggerA],
      history,
      previousWorldTime: 0,
      currentWorldTime: 120
    });

    expect(plan.mode).toBe("forward");
    expect(plan.history).toEqual({ b: 10 });
    expect(history).toEqual({ b: 10 });
    expect(plan.triggersToFire).toEqual([
      { trigger: triggerA, absoluteTime: 30 },
      { trigger: triggerB, absoluteTime: 90 }
    ]);
  });

  it("skips trigger occurrences already recorded in history", () => {
    const trigger = { id: "bell", time: "00:00:30" };

    const plan = createTimeTriggerEvaluationPlan({
      triggers: [trigger],
      history: { bell: 30 },
      previousWorldTime: 0,
      currentWorldTime: 60
    });

    expect(plan.triggersToFire).toEqual([]);
    expect(plan.diagnostics).toContainEqual({
      type: "already-fired",
      triggerId: "bell",
      lastFired: 30,
      absoluteTime: 30
    });
  });

  it("queues trigger occurrences across day boundaries", () => {
    const trigger = { id: "midnight", time: "00:00:05" };

    const plan = createTimeTriggerEvaluationPlan({
      triggers: [trigger],
      history: {},
      previousWorldTime: SECONDS_PER_DAY - 5,
      currentWorldTime: SECONDS_PER_DAY + 10
    });

    expect(plan.triggersToFire).toEqual([
      { trigger, absoluteTime: SECONDS_PER_DAY + 5 }
    ]);
  });

  it("returns invalid trigger diagnostics without queueing malformed triggers", () => {
    const valid = { id: "valid", time: "00:00:10" };
    const invalid = { id: "invalid", time: "not-time" };

    const plan = createTimeTriggerEvaluationPlan({
      triggers: [invalid, valid],
      history: {},
      previousWorldTime: 0,
      currentWorldTime: 30
    });

    expect(plan.invalidTriggers).toEqual([invalid]);
    expect(plan.triggersToFire).toEqual([{ trigger: valid, absoluteTime: 10 }]);
    expect(plan.diagnostics).toContainEqual({
      type: "invalid-trigger-time",
      triggerId: "invalid",
      time: "not-time"
    });
  });

  it("prunes deleted trigger history", () => {
    const plan = createTimeTriggerEvaluationPlan({
      triggers: [{ id: "live", time: "00:00:10" }],
      history: { live: 10, stale: 20 },
      previousWorldTime: 0,
      currentWorldTime: 5
    });

    expect(plan.history).toEqual({ live: 10 });
    expect(plan.historyChanged).toBe(true);
    expect(plan.diagnostics).toContainEqual({
      type: "history-pruned",
      triggerId: "stale"
    });
  });

  it("clears rewind-enabled history entries only when rewound before last fire", () => {
    const plan = createTimeTriggerEvaluationPlan({
      triggers: [
        { id: "clear", time: "00:01:30", allowReplayOnRewind: true },
        { id: "keep", time: "00:01:20", allowReplayOnRewind: true },
        { id: "locked", time: "00:01:10", allowReplayOnRewind: false }
      ],
      history: {
        clear: 90,
        keep: 40,
        locked: 70
      },
      previousWorldTime: 100,
      currentWorldTime: 50
    });

    expect(plan.mode).toBe("rewind");
    expect(plan.triggersToFire).toEqual([]);
    expect(plan.history).toEqual({
      keep: 40,
      locked: 70
    });
    expect(plan.historyChanged).toBe(true);
    expect(plan.diagnostics).toContainEqual({
      type: "rewind-history-cleared",
      triggerId: "clear",
      lastFired: 90,
      currentWorldTime: 50
    });
    expect(plan.diagnostics).toContainEqual({
      type: "rewind-history-preserved",
      triggerId: "keep",
      lastFired: 40,
      currentWorldTime: 50
    });
  });

  it("can use an injected trigger-time parser", () => {
    const parseTriggerTime = vi.fn(() => 42);
    const trigger = { id: "custom", time: "dawn" };

    const plan = createTimeTriggerEvaluationPlan({
      triggers: [trigger],
      history: {},
      previousWorldTime: 0,
      currentWorldTime: 60,
      parseTriggerTime
    });

    expect(parseTriggerTime).toHaveBeenCalledWith("dawn");
    expect(plan.triggersToFire).toEqual([{ trigger, absoluteTime: 42 }]);
  });
});
