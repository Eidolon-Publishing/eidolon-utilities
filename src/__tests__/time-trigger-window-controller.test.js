import { describe, expect, it, vi } from "vitest";
import { createTimeTriggerWindowController } from "../../scripts/time-triggers/controllers/time-trigger-window-controller.js";
import { TIME_FORMAT_24_HOUR } from "../../scripts/time-triggers/core/constants.js";

function makeController(overrides = {}) {
  return createTimeTriggerWindowController({
    scene: { id: "scene-a" },
    showControls: true,
    getIsGM: () => true,
    getWorldTime: () => 3600,
    getTimeComponents: () => ({ hour: 1, minute: 0, second: undefined }),
    getTimeFormat: () => TIME_FORMAT_24_HOUR,
    render: vi.fn(),
    readSceneRealTime: () => false,
    localizeFn: (_key, fallback) => fallback,
    debug: vi.fn(),
    ...overrides
  });
}

describe("time trigger window controller", () => {
  it("keeps time editing state outside the application shell", async () => {
    const applyTargetSeconds = vi.fn(() => Promise.resolve(true));
    const render = vi.fn();
    const controller = makeController({ applyTargetSeconds, render });

    expect(controller.enterTimeEditMode()).toBe(true);
    expect(controller.getSnapshot()).toMatchObject({
      isEditingTime: true,
      editValue: "01:00"
    });

    await expect(controller.commitTimeInput("02:30")).resolves.toBe(true);

    expect(applyTargetSeconds).toHaveBeenCalledWith({
      targetSeconds: 9000,
      includeSeconds: false,
      worldTime: 3600,
      sceneId: "scene-a",
      advanceTime: expect.any(Function),
      timeFormat: TIME_FORMAT_24_HOUR
    });
    expect(controller.getSnapshot()).toMatchObject({
      isEditingTime: false,
      editValue: ""
    });
    expect(render).toHaveBeenCalledWith({ force: true });
  });

  it("suppresses blur commits after invalid editable time input", async () => {
    const notifications = { error: vi.fn() };
    const controller = makeController({ notifications });

    controller.enterTimeEditMode();
    await expect(controller.commitTimeInput("not-time")).resolves.toBe(false);

    expect(notifications.error).toHaveBeenCalled();
    expect(controller.getSnapshot()).toMatchObject({
      isEditingTime: true,
      editValue: "not-time",
      suppressBlurCommit: true
    });
  });

  it("does not advance world time for non-GM users", async () => {
    const notifications = { warn: vi.fn() };
    const advanceWorldTime = vi.fn();
    const controller = makeController({
      getIsGM: () => false,
      notifications,
      advanceWorldTime
    });

    await expect(controller.advanceTime(15)).resolves.toBe(false);

    expect(advanceWorldTime).not.toHaveBeenCalled();
    expect(notifications.warn).toHaveBeenCalledWith("Only the GM can adjust time.");
  });
});
