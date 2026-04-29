import { describe, expect, it, vi } from "vitest";
import { RealTimeAdvanceController } from "../../scripts/time-triggers/core/time-automation-realtime.js";

function makeController(overrides = {}) {
  return new RealTimeAdvanceController({
    isEnabled: () => true,
    isSceneAllowed: () => true,
    canControlTime: () => true,
    isCombatRunning: () => false,
    getPaused: () => false,
    debug: vi.fn(),
    logger: { warn: vi.fn(), error: vi.fn() },
    ...overrides
  });
}

async function flushMicrotasks() {
  await Promise.resolve();
  await Promise.resolve();
}

describe("real-time advance controller", () => {
  it("starts a ticker and advances by elapsed real seconds", async () => {
    const advanceTime = vi.fn(() => Promise.resolve());
    const interval = { callback: null };
    const controller = makeController({
      getTimestamp: vi.fn()
        .mockReturnValueOnce(1000)
        .mockReturnValueOnce(2500),
      advanceTime,
      setIntervalFn: vi.fn((callback) => {
        interval.callback = callback;
        return 42;
      }),
      clearIntervalFn: vi.fn()
    });

    controller.start();
    interval.callback();
    await flushMicrotasks();

    expect(controller.isRunning).toBe(true);
    expect(advanceTime).toHaveBeenCalledWith(1.5);
  });

  it("skips and clears queued time while paused or in combat", async () => {
    const advanceTime = vi.fn(() => Promise.resolve());
    const controller = makeController({
      getTimestamp: vi.fn()
        .mockReturnValueOnce(1000)
        .mockReturnValueOnce(3000),
      getPaused: () => true,
      advanceTime,
      setIntervalFn: vi.fn(() => 42),
      clearIntervalFn: vi.fn()
    });

    controller.start();
    controller.tick();
    await flushMicrotasks();

    expect(advanceTime).not.toHaveBeenCalled();
  });

  it("stops when automation gates close", () => {
    const clearIntervalFn = vi.fn();
    const controller = makeController({
      isEnabled: () => false,
      getTimestamp: vi.fn(() => 1000),
      setIntervalFn: vi.fn(() => 42),
      clearIntervalFn
    });

    controller.start();
    controller.tick();

    expect(controller.isRunning).toBe(false);
    expect(clearIntervalFn).toHaveBeenCalledWith(42);
  });

  it("warns when world time advancement is unavailable", async () => {
    const logger = { warn: vi.fn(), error: vi.fn() };
    const controller = makeController({
      getAdvanceTime: () => null,
      logger,
      moduleId: "eidolon-utilities"
    });

    controller.queue(3);
    await flushMicrotasks();

    expect(logger.warn).toHaveBeenCalledWith(
      "eidolon-utilities | game.time.advance is unavailable; cannot manage world time."
    );
  });
});
