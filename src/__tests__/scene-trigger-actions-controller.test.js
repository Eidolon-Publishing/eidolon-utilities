import { describe, expect, it, vi } from "vitest";
import {
  deleteSceneTimeTrigger,
  fireSceneTimeTrigger
} from "../../scripts/time-triggers/controllers/scene-trigger-actions-controller.js";

const localizeFn = (_key, fallback) => fallback;

function makeNotifications() {
  return {
    error: vi.fn(),
    info: vi.fn(),
    warn: vi.fn()
  };
}

describe("scene trigger actions controller", () => {
  it("deletes an indexed trigger and persists the remaining list", async () => {
    const scene = { id: "scene-a" };
    const triggers = [
      { id: "one" },
      { id: "two" }
    ];
    const setTriggers = vi.fn(() => Promise.resolve());
    const debug = vi.fn();

    await expect(deleteSceneTimeTrigger({
      scene,
      index: 0,
      getTriggers: () => triggers,
      setTriggers,
      debug,
      localizeFn
    })).resolves.toEqual({
      success: true,
      changed: true,
      trigger: { id: "one" },
      triggers: [{ id: "two" }]
    });

    expect(setTriggers).toHaveBeenCalledWith(scene, [{ id: "two" }]);
    expect(debug).toHaveBeenCalledWith("Deleting trigger", {
      sceneId: "scene-a",
      index: 0,
      triggerId: "one"
    });
  });

  it("reports delete failures without marking the tab changed", async () => {
    const error = new Error("delete failed");
    const notifications = makeNotifications();
    const logger = { error: vi.fn() };

    await expect(deleteSceneTimeTrigger({
      scene: { id: "scene-a" },
      index: 0,
      getTriggers: () => [{ id: "one" }],
      setTriggers: vi.fn(() => Promise.reject(error)),
      notifications,
      localizeFn,
      logger,
      debug: vi.fn()
    })).resolves.toEqual({
      success: false,
      changed: false,
      triggers: [],
      error
    });

    expect(logger.error).toHaveBeenCalledWith("eidolon-utilities | Failed to delete time trigger", error);
    expect(notifications.error).toHaveBeenCalledWith("Failed to remove the selected time trigger.");
  });

  it("fires an indexed trigger for GMs", async () => {
    const scene = { id: "scene-a" };
    const trigger = { id: "trigger-a" };
    const executeAction = vi.fn(() => Promise.resolve());
    const notifications = makeNotifications();

    await expect(fireSceneTimeTrigger({
      scene,
      index: 0,
      isGM: true,
      getTriggers: () => [trigger],
      executeAction,
      notifications,
      localizeFn,
      debug: vi.fn()
    })).resolves.toEqual({
      success: true,
      trigger
    });

    expect(executeAction).toHaveBeenCalledWith(scene, trigger);
    expect(notifications.info).toHaveBeenCalledWith("Triggered the selected time trigger.");
  });

  it("blocks manual firing for non-GM users", async () => {
    const trigger = { id: "trigger-a" };
    const executeAction = vi.fn();
    const notifications = makeNotifications();

    await expect(fireSceneTimeTrigger({
      scene: { id: "scene-a" },
      index: 0,
      isGM: false,
      getTriggers: () => [trigger],
      executeAction,
      notifications,
      localizeFn
    })).resolves.toEqual({
      success: false,
      trigger
    });

    expect(executeAction).not.toHaveBeenCalled();
    expect(notifications.warn).toHaveBeenCalledWith("Only the GM can adjust time.");
  });

  it("reports manual fire failures", async () => {
    const error = new Error("fire failed");
    const trigger = { id: "trigger-a" };
    const logger = { error: vi.fn() };
    const debug = vi.fn();
    const notifications = makeNotifications();

    await expect(fireSceneTimeTrigger({
      scene: { id: "scene-a" },
      index: 0,
      isGM: true,
      getTriggers: () => [trigger],
      executeAction: vi.fn(() => Promise.reject(error)),
      notifications,
      localizeFn,
      logger,
      debug
    })).resolves.toEqual({
      success: false,
      trigger,
      error
    });

    expect(logger.error).toHaveBeenCalledWith(
      "eidolon-utilities | Failed to execute time trigger manually",
      error
    );
    expect(notifications.error).toHaveBeenCalledWith("Failed to execute the selected time trigger.");
    expect(debug).toHaveBeenCalledWith("Manual trigger execution failed", {
      sceneId: "scene-a",
      triggerId: "trigger-a",
      index: 0,
      message: "fire failed"
    });
  });
});
