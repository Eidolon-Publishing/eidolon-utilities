import { describe, expect, it, vi } from "vitest";
import { persistTriggerFormData } from "../../scripts/time-triggers/controllers/trigger-form-persistence-controller.js";
import { ACTION_PLAY_SOUND } from "../../scripts/time-triggers/core/constants.js";

const localizeFn = (_key, fallback) => fallback;

function makeNotifications() {
  return {
    error: vi.fn()
  };
}

describe("trigger form persistence controller", () => {
  it("creates a new trigger and appends it to scene storage", async () => {
    const scene = { id: "scene-a" };
    const existingTriggers = [];
    const setTriggers = vi.fn(() => Promise.resolve());
    const applyActionData = vi.fn((trigger, formData) => {
      trigger.data.path = formData.playSoundPath;
    });
    const onSave = vi.fn();

    await expect(persistTriggerFormData({
      scene,
      formData: {
        time: "13:45",
        action: ACTION_PLAY_SOUND,
        allowReplayOnRewind: true,
        playSoundPath: "sound.ogg"
      },
      getTriggers: () => existingTriggers,
      setTriggers,
      generateId: () => "trigger-a",
      applyActionData,
      onSave,
      debug: vi.fn(),
      localizeFn
    })).resolves.toEqual({
      trigger: {
        id: "trigger-a",
        time: "13:45",
        action: ACTION_PLAY_SOUND,
        allowReplayOnRewind: true,
        data: { path: "sound.ogg" }
      },
      triggers: [
        {
          id: "trigger-a",
          time: "13:45",
          action: ACTION_PLAY_SOUND,
          allowReplayOnRewind: true,
          data: { path: "sound.ogg" }
        }
      ]
    });

    expect(applyActionData).toHaveBeenCalledWith(existingTriggers[0], expect.objectContaining({
      playSoundPath: "sound.ogg"
    }));
    expect(setTriggers).toHaveBeenCalledWith(scene, existingTriggers);
    expect(onSave).toHaveBeenCalledWith(existingTriggers);
  });

  it("updates the indexed trigger when it exists", async () => {
    const existingTriggers = [
      { id: "one", time: "01:00", action: ACTION_PLAY_SOUND, data: {} },
      { id: "two", time: "02:00", action: ACTION_PLAY_SOUND, data: {} }
    ];
    const setTriggers = vi.fn(() => Promise.resolve());

    const result = await persistTriggerFormData({
      scene: { id: "scene-a" },
      existingTrigger: existingTriggers[1],
      triggerIndex: 1,
      formData: {
        time: "03:00",
        action: "custom"
      },
      getTriggers: () => existingTriggers,
      setTriggers,
      generateId: () => "unused",
      applyActionData: vi.fn(),
      debug: vi.fn(),
      localizeFn
    });

    expect(result.trigger).toEqual({
      id: "two",
      time: "03:00",
      action: "custom",
      allowReplayOnRewind: false,
      data: {}
    });
    expect(existingTriggers).toEqual([
      { id: "one", time: "01:00", action: ACTION_PLAY_SOUND, data: {} },
      result.trigger
    ]);
    expect(setTriggers).toHaveBeenCalledWith({ id: "scene-a" }, existingTriggers);
  });

  it("reports and rethrows storage failures", async () => {
    const error = new Error("save failed");
    const logger = { error: vi.fn() };
    const notifications = makeNotifications();

    await expect(persistTriggerFormData({
      scene: { id: "scene-a" },
      formData: {},
      getTriggers: () => [],
      setTriggers: vi.fn(() => Promise.reject(error)),
      generateId: () => "trigger-a",
      notifications,
      localizeFn,
      logger,
      debug: vi.fn()
    })).rejects.toBe(error);

    expect(logger.error).toHaveBeenCalledWith("eidolon-utilities | Failed to save time trigger", error);
    expect(notifications.error).toHaveBeenCalledWith("Failed to save the scene's time triggers.");
  });

  it("isolates onSave callback failures after storage succeeds", async () => {
    const error = new Error("callback failed");
    const logger = { error: vi.fn() };
    const debug = vi.fn();

    await expect(persistTriggerFormData({
      scene: { id: "scene-a" },
      formData: {},
      getTriggers: () => [],
      setTriggers: vi.fn(() => Promise.resolve()),
      generateId: () => "trigger-a",
      onSave: vi.fn(() => {
        throw error;
      }),
      localizeFn,
      logger,
      debug
    })).resolves.toEqual({
      trigger: {
        id: "trigger-a",
        time: "",
        action: ACTION_PLAY_SOUND,
        allowReplayOnRewind: false,
        data: {}
      },
      triggers: [
        {
          id: "trigger-a",
          time: "",
          action: ACTION_PLAY_SOUND,
          allowReplayOnRewind: false,
          data: {}
        }
      ]
    });

    expect(logger.error).toHaveBeenCalledWith(
      "eidolon-utilities | Trigger onSave callback failed",
      error
    );
    expect(debug).toHaveBeenCalledWith("Trigger onSave callback failed", {
      sceneId: "scene-a",
      message: "callback failed"
    });
  });
});
