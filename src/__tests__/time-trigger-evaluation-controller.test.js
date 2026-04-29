import { beforeEach, describe, expect, it, vi } from "vitest";
import { FLAG_TIME_TRIGGER_ACTIVE, MODULE_ID } from "../../scripts/time-triggers/core/constants.js";
import { evaluateSceneTimeTriggers } from "../../scripts/time-triggers/controllers/time-trigger-evaluation-controller.js";
import {
  getTimeTriggerHistory,
  getTimeTriggers,
  updateTimeTriggerHistory
} from "../../scripts/time-triggers/core/storage.js";
import { executeTriggerAction } from "../../scripts/time-triggers/core/actions.js";

vi.mock("../../scripts/time-triggers/core/storage.js", () => ({
  getTimeTriggers: vi.fn(),
  getTimeTriggerHistory: vi.fn(),
  updateTimeTriggerHistory: vi.fn(async () => {})
}));

vi.mock("../../scripts/time-triggers/core/actions.js", () => ({
  executeTriggerAction: vi.fn(async () => {})
}));

beforeEach(() => {
  vi.clearAllMocks();
  globalThis.game = { user: { isGM: true } };
  globalThis.ui = { notifications: { warn: vi.fn(), error: vi.fn() } };
});

function createScene({ active = true } = {}) {
  return {
    id: "scene-a",
    getFlag: vi.fn((moduleId, key) => {
      if (moduleId === MODULE_ID && key === FLAG_TIME_TRIGGER_ACTIVE) return active;
      return null;
    })
  };
}

describe("time trigger evaluation controller", () => {
  it("executes due triggers in chronological order and persists fired history", async () => {
    const scene = createScene();
    const triggerA = { id: "a", time: "00:00:30", action: "noop" };
    const triggerB = { id: "b", time: "00:01:30", action: "noop" };
    const history = {};
    getTimeTriggers.mockReturnValue([triggerB, triggerA]);
    getTimeTriggerHistory.mockReturnValue(history);

    await evaluateSceneTimeTriggers(scene, 0, 120);

    expect(executeTriggerAction).toHaveBeenNthCalledWith(1, scene, triggerA);
    expect(executeTriggerAction).toHaveBeenNthCalledWith(2, scene, triggerB);
    expect(updateTimeTriggerHistory).toHaveBeenCalledWith(scene, {
      a: 30,
      b: 90
    });
  });

  it("prunes stale history and clears rewind-enabled triggers when world time rewinds", async () => {
    const scene = createScene();
    const history = {
      replay: 90,
      locked: 80,
      stale: 10
    };
    getTimeTriggers.mockReturnValue([
      { id: "replay", time: "00:01:30", allowReplayOnRewind: true },
      { id: "locked", time: "00:01:20", allowReplayOnRewind: false }
    ]);
    getTimeTriggerHistory.mockReturnValue(history);

    await evaluateSceneTimeTriggers(scene, 100, 50);

    expect(executeTriggerAction).not.toHaveBeenCalled();
    expect(updateTimeTriggerHistory).toHaveBeenCalledWith(scene, {
      locked: 80
    });
  });
});
