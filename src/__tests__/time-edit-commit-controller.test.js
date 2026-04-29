import { describe, expect, it, vi } from "vitest";
import { applyTargetTimeSeconds } from "../../scripts/time-triggers/controllers/time-edit-commit-controller.js";
import { TIME_FORMAT_24_HOUR } from "../../scripts/time-triggers/core/constants.js";

const localizeFn = (key, fallback) => fallback;

function makeNotifications() {
  return {
    error: vi.fn(),
    info: vi.fn()
  };
}

describe("time edit commit controller", () => {
  it("rejects unavailable world time", async () => {
    const notifications = makeNotifications();

    await expect(applyTargetTimeSeconds({
      targetSeconds: 3600,
      worldTime: null,
      notifications,
      localizeFn
    })).resolves.toBe(false);

    expect(notifications.error).toHaveBeenCalledWith("The world time is unavailable, so it can't be updated.");
  });

  it("rejects target seconds outside the current day", async () => {
    const notifications = makeNotifications();

    await expect(applyTargetTimeSeconds({
      targetSeconds: 24 * 60 * 60,
      worldTime: 0,
      notifications,
      localizeFn
    })).resolves.toBe(false);

    expect(notifications.error).toHaveBeenCalledWith("Enter a time within the current day.");
  });

  it("returns success without advancing when target already equals world time", async () => {
    const notifications = makeNotifications();
    const advanceTime = vi.fn();

    await expect(applyTargetTimeSeconds({
      targetSeconds: 3600,
      worldTime: 3600,
      advanceTime,
      notifications,
      localizeFn
    })).resolves.toBe(true);

    expect(advanceTime).not.toHaveBeenCalled();
    expect(notifications.info).not.toHaveBeenCalled();
  });

  it("advances by the current-day diff and reports formatted success", async () => {
    const notifications = makeNotifications();
    const advanceTime = vi.fn(() => Promise.resolve());
    const debug = vi.fn();

    await expect(applyTargetTimeSeconds({
      targetSeconds: 14 * 3600 + 30 * 60 + 5,
      includeSeconds: true,
      worldTime: 13 * 3600,
      sceneId: "scene-a",
      advanceTime,
      notifications,
      timeFormat: TIME_FORMAT_24_HOUR,
      localizeFn,
      debug
    })).resolves.toBe(true);

    expect(advanceTime).toHaveBeenCalledWith(5405);
    expect(debug).toHaveBeenCalledWith("Updating world time directly", {
      sceneId: "scene-a",
      targetCanonical: "14:30:05",
      diff: 5405
    });
    expect(notifications.info).toHaveBeenCalledWith("World time updated. 14:30:05");
  });

  it("reports advance failures", async () => {
    const notifications = makeNotifications();
    const error = new Error("boom");
    const logger = { error: vi.fn() };

    await expect(applyTargetTimeSeconds({
      targetSeconds: 3600,
      worldTime: 0,
      advanceTime: vi.fn(() => Promise.reject(error)),
      notifications,
      localizeFn,
      logger,
      debug: vi.fn()
    })).resolves.toBe(false);

    expect(logger.error).toHaveBeenCalledWith("eidolon-utilities | Failed to set world time", error);
    expect(notifications.error).toHaveBeenCalledWith("Failed to update the world time.");
  });
});
