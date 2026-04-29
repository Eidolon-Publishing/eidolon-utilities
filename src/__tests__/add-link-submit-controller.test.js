import { describe, expect, it, vi } from "vitest";
import { submitSceneLink } from "../../scripts/scene-links/controllers/add-link-submit-controller.js";

function makeNotifications() {
  return {
    warn: vi.fn()
  };
}

describe("scene links add-link submit controller", () => {
  it("rejects missing required fields", async () => {
    const notifications = makeNotifications();

    await expect(submitSceneLink({
      targetId: "",
      label: "Label",
      notifications
    })).resolves.toEqual({
      success: false,
      reason: "missing-required"
    });

    expect(notifications.warn).toHaveBeenCalledWith("Target and label are required.");
  });

  it("rejects unknown target scenes", async () => {
    const notifications = makeNotifications();

    await expect(submitSceneLink({
      targetId: "missing",
      label: "Label",
      resolveTargetScene: () => null,
      notifications
    })).resolves.toEqual({
      success: false,
      reason: "target-not-found"
    });

    expect(notifications.warn).toHaveBeenCalledWith("Scene not found: missing");
  });

  it("adds a one-way scene link", async () => {
    const sourceScene = { id: "source" };
    const targetScene = { id: "target" };
    const addLink = vi.fn(() => Promise.resolve());
    const addBidirectional = vi.fn();

    await expect(submitSceneLink({
      sourceScene,
      targetId: " target ",
      label: " Link ",
      reverseLabel: " Reverse ",
      addReverse: false,
      resolveTargetScene: () => targetScene,
      addLink,
      addBidirectional
    })).resolves.toEqual({
      success: true,
      mode: "single",
      targetScene
    });

    expect(addLink).toHaveBeenCalledWith(sourceScene, {
      label: "Link",
      target: "target"
    });
    expect(addBidirectional).not.toHaveBeenCalled();
  });

  it("adds a bidirectional scene link when reverse label is present", async () => {
    const sourceScene = { id: "source" };
    const targetScene = { id: "target" };
    const addLink = vi.fn();
    const addBidirectional = vi.fn(() => Promise.resolve());

    await expect(submitSceneLink({
      sourceScene,
      targetId: "target",
      label: "Forward",
      reverseLabel: "Backward",
      addReverse: true,
      resolveTargetScene: () => targetScene,
      addLink,
      addBidirectional
    })).resolves.toEqual({
      success: true,
      mode: "bidirectional",
      targetScene
    });

    expect(addBidirectional).toHaveBeenCalledWith(sourceScene, targetScene, "Forward", "Backward");
    expect(addLink).not.toHaveBeenCalled();
  });

  it("falls back to a one-way link when reverse is checked without a reverse label", async () => {
    const sourceScene = { id: "source" };
    const targetScene = { id: "target" };
    const addLink = vi.fn(() => Promise.resolve());

    await expect(submitSceneLink({
      sourceScene,
      targetId: "target",
      label: "Forward",
      reverseLabel: "",
      addReverse: true,
      resolveTargetScene: () => targetScene,
      addLink
    })).resolves.toEqual({
      success: true,
      mode: "single",
      targetScene
    });

    expect(addLink).toHaveBeenCalledWith(sourceScene, {
      label: "Forward",
      target: "target"
    });
  });
});
