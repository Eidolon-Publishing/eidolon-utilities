import { describe, expect, it, vi } from "vitest";
import { handleDirectionalTeleportEvent } from "../../scripts/directional-teleport/controllers/teleport-event-controller.js";

class RegionDocumentMock {}

function makeEvent() {
  return {
    data: {
      token: {
        object: null
      }
    },
    user: {
      isSelf: true
    }
  };
}

describe("directional teleport event controller", () => {
  it("reports missing destination regions", async () => {
    const logger = { error: vi.fn() };

    await expect(handleDirectionalTeleportEvent({
      behavior: { destination: "Scene.a.Region.missing" },
      event: makeEvent(),
      fromUuidSyncFn: () => null,
      RegionDocumentClass: RegionDocumentMock,
      shouldTeleport: vi.fn(),
      confirmDialog: vi.fn(),
      teleportToken: vi.fn(),
      logger,
      logPrefix: "[test]"
    })).resolves.toEqual({
      teleported: false,
      reason: "missing-destination"
    });

    expect(logger.error).toHaveBeenCalledWith("[test] Scene.a.Region.missing does not exist");
  });

  it("stops when this client should not execute the teleport", async () => {
    const destination = new RegionDocumentMock();
    const teleportToken = vi.fn();

    await expect(handleDirectionalTeleportEvent({
      behavior: { destination: "Scene.a.Region.b" },
      event: makeEvent(),
      fromUuidSyncFn: () => destination,
      RegionDocumentClass: RegionDocumentMock,
      shouldTeleport: () => false,
      confirmDialog: vi.fn(),
      teleportToken
    })).resolves.toEqual({
      teleported: false,
      reason: "permission"
    });

    expect(teleportToken).not.toHaveBeenCalled();
  });

  it("waits for active movement animation before teleporting", async () => {
    const destination = new RegionDocumentMock();
    const token = { object: { animationName: "move-token" } };
    const event = { data: { token }, user: { isSelf: false } };
    const animationPromise = Promise.resolve();
    const teleportToken = vi.fn(() => Promise.resolve());

    await expect(handleDirectionalTeleportEvent({
      behavior: { destination: "Scene.a.Region.b", choice: true },
      event,
      fromUuidSyncFn: () => destination,
      RegionDocumentClass: RegionDocumentMock,
      canvasAnimation: {
        getAnimation: vi.fn(() => ({ promise: animationPromise }))
      },
      shouldTeleport: () => true,
      confirmDialog: vi.fn(),
      teleportToken
    })).resolves.toEqual({
      teleported: true,
      reason: "teleported"
    });

    expect(teleportToken).toHaveBeenCalledWith(token, destination, event.user);
  });

  it("uses confirmation for self users when configured", async () => {
    const destination = new RegionDocumentMock();
    const event = makeEvent();
    const teleportToken = vi.fn();

    await expect(handleDirectionalTeleportEvent({
      behavior: { destination: "Scene.a.Region.b", choice: true },
      event,
      fromUuidSyncFn: () => destination,
      RegionDocumentClass: RegionDocumentMock,
      shouldTeleport: () => true,
      confirmDialog: vi.fn(() => Promise.resolve(false)),
      teleportToken
    })).resolves.toEqual({
      teleported: false,
      reason: "cancelled"
    });

    expect(teleportToken).not.toHaveBeenCalled();
  });

  it("teleports after confirmation succeeds", async () => {
    const destination = new RegionDocumentMock();
    const event = makeEvent();
    const teleportToken = vi.fn(() => Promise.resolve());

    await expect(handleDirectionalTeleportEvent({
      behavior: { destination: "Scene.a.Region.b", choice: true },
      event,
      fromUuidSyncFn: () => destination,
      RegionDocumentClass: RegionDocumentMock,
      shouldTeleport: () => true,
      confirmDialog: vi.fn(() => Promise.resolve(true)),
      teleportToken
    })).resolves.toEqual({
      teleported: true,
      reason: "teleported"
    });

    expect(teleportToken).toHaveBeenCalledWith(event.data.token, destination, event.user);
  });
});
