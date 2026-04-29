import { describe, expect, it, vi } from "vitest";
import { createSettingChangeChannel } from "../../scripts/time-triggers/core/setting-change-channel.js";

describe("setting change channel", () => {
  it("normalizes cached values and replays the current value to new subscribers", () => {
    const channel = createSettingChangeChannel({
      defaultValue: "off",
      normalize: (value) => value === "on"
    });
    const first = vi.fn();
    const second = vi.fn();

    const unsubscribeFirst = channel.subscribe(first);
    channel.notify("on");
    channel.subscribe(second);
    unsubscribeFirst();
    channel.notify("off");

    expect(first.mock.calls.map(([value]) => value)).toEqual([false, true]);
    expect(second.mock.calls.map(([value]) => value)).toEqual([true, false]);
    expect(channel.value).toBe(false);
  });

  it("isolates handler failures and keeps notifying remaining subscribers", () => {
    const onError = vi.fn();
    const channel = createSettingChangeChannel({
      defaultValue: 1,
      normalize: Number,
      errorMessage: "handler failed",
      onError
    });
    const failing = vi.fn(() => {
      throw new Error("boom");
    });
    const next = vi.fn();

    channel.subscribe(failing);
    channel.subscribe(next);
    channel.notify("2");

    expect(onError).toHaveBeenCalledTimes(2);
    expect(onError.mock.calls[0][0]).toBe("handler failed");
    expect(next.mock.calls.map(([value]) => value)).toEqual([1, 2]);
  });

  it("returns a noop unsubscribe for non-function subscribers", () => {
    const channel = createSettingChangeChannel({ defaultValue: false });
    const unsubscribe = channel.subscribe(null);

    expect(() => unsubscribe()).not.toThrow();
  });
});
