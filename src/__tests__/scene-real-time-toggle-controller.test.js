import { describe, expect, it, vi } from "vitest";
import {
  readSceneRealTimeFlag,
  toggleSceneRealTime
} from "../../scripts/time-triggers/controllers/scene-real-time-toggle-controller.js";
import {
  FLAG_TIME_TRIGGER_ALLOW_REAL_TIME,
  MODULE_ID
} from "../../scripts/time-triggers/core/constants.js";

const localizeFn = (_key, fallback) => fallback;

function makeNotifications() {
  return {
    error: vi.fn(),
    info: vi.fn()
  };
}

describe("scene real-time toggle controller", () => {
  it("reads the scene real-time flag", () => {
    const scene = {
      getFlag: vi.fn(() => true)
    };

    expect(readSceneRealTimeFlag(scene)).toBe(true);
    expect(scene.getFlag).toHaveBeenCalledWith(MODULE_ID, FLAG_TIME_TRIGGER_ALLOW_REAL_TIME);
  });

  it("returns false and logs when the scene flag cannot be read", () => {
    const error = new Error("bad flag");
    const debug = vi.fn();
    const scene = {
      id: "scene-a",
      getFlag: vi.fn(() => {
        throw error;
      })
    };

    expect(readSceneRealTimeFlag(scene, { debug })).toBe(false);
    expect(debug).toHaveBeenCalledWith("TimeTriggerWindow | Failed to read scene real-time flag", {
      sceneId: "scene-a",
      message: "bad flag"
    });
  });

  it("rejects toggles while Manage Time is disabled", async () => {
    const notifications = makeNotifications();
    const scene = { setFlag: vi.fn() };

    await expect(toggleSceneRealTime({
      scene,
      currentAllowsRealTime: false,
      manageTimeEnabled: false,
      notifications,
      localizeFn
    })).resolves.toEqual({
      sceneAllowsRealTime: false,
      shouldRender: false,
      success: false
    });

    expect(scene.setFlag).not.toHaveBeenCalled();
    expect(notifications.error).toHaveBeenCalledWith(
      "Enable Manage Time in module settings to allow automatic real-time flow."
    );
  });

  it("rejects toggles when the scene is unavailable", async () => {
    const notifications = makeNotifications();

    await expect(toggleSceneRealTime({
      scene: null,
      currentAllowsRealTime: true,
      manageTimeEnabled: true,
      notifications,
      localizeFn
    })).resolves.toEqual({
      sceneAllowsRealTime: true,
      shouldRender: false,
      success: false
    });

    expect(notifications.error).toHaveBeenCalledWith(
      "The active scene is unavailable. Try again after reloading the world."
    );
  });

  it("enables scene real-time flow", async () => {
    const notifications = makeNotifications();
    const scene = { setFlag: vi.fn(() => Promise.resolve()) };

    await expect(toggleSceneRealTime({
      scene,
      currentAllowsRealTime: false,
      manageTimeEnabled: true,
      notifications,
      localizeFn
    })).resolves.toEqual({
      sceneAllowsRealTime: true,
      shouldRender: true,
      success: true
    });

    expect(scene.setFlag).toHaveBeenCalledWith(MODULE_ID, FLAG_TIME_TRIGGER_ALLOW_REAL_TIME, true);
    expect(notifications.info).toHaveBeenCalledWith(
      "Automatic real-time flow enabled for this scene."
    );
  });

  it("disables scene real-time flow", async () => {
    const notifications = makeNotifications();
    const scene = { setFlag: vi.fn(() => Promise.resolve()) };

    await expect(toggleSceneRealTime({
      scene,
      currentAllowsRealTime: true,
      manageTimeEnabled: true,
      notifications,
      localizeFn
    })).resolves.toEqual({
      sceneAllowsRealTime: false,
      shouldRender: true,
      success: true
    });

    expect(scene.setFlag).toHaveBeenCalledWith(MODULE_ID, FLAG_TIME_TRIGGER_ALLOW_REAL_TIME, false);
    expect(notifications.info).toHaveBeenCalledWith(
      "Automatic real-time flow disabled for this scene."
    );
  });

  it("reports scene flag update failures", async () => {
    const notifications = makeNotifications();
    const error = new Error("failed");
    const logger = { error: vi.fn() };
    const scene = { setFlag: vi.fn(() => Promise.reject(error)) };

    await expect(toggleSceneRealTime({
      scene,
      currentAllowsRealTime: true,
      manageTimeEnabled: true,
      notifications,
      localizeFn,
      logger
    })).resolves.toEqual({
      sceneAllowsRealTime: true,
      shouldRender: true,
      success: false
    });

    expect(logger.error).toHaveBeenCalledWith(
      "eidolon-utilities | Failed to toggle scene real-time flow",
      error
    );
    expect(notifications.error).toHaveBeenCalledWith(
      "Failed to update the scene's real-time flow setting."
    );
  });
});
