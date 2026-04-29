import { describe, expect, it, vi } from "vitest";
import {
 addSelectedWallsToBehavior,
 highlightLinkedWalls,
 recaptureLinkedWallDefaults,
 selectLinkedWallPlaceables
} from "../../scripts/door-links/controllers/wall-link-actions-controller.js";

describe("door link wall actions controller", () => {
  it("adds eligible selected walls and captures their default state", async () => {
    const keep = { id: "wall-a" };
    const duplicate = { id: "wall-b" };
    const door = { id: "door-a" };
    const ensureDefaultState = vi.fn(() => Promise.resolve());

    await expect(addSelectedWallsToBehavior({
      controlled: [
        { document: keep },
        { document: duplicate },
        { document: door },
        { document: null },
        { document: { id: "wall-c" } }
      ],
      sourceDoorId: "door-a",
      currentLinks: {
        reflect: ["wall-b"]
      },
      ensureDefaultState
    })).resolves.toEqual({
      addedDocs: [keep, { id: "wall-c" }],
      addedCount: 2
    });

    expect(ensureDefaultState).toHaveBeenCalledWith(keep);
    expect(ensureDefaultState).toHaveBeenCalledWith({ id: "wall-c" });
    expect(ensureDefaultState).toHaveBeenCalledTimes(2);
  });

  it("deduplicates selected walls added in the same pass", async () => {
    const wall = { id: "wall-a" };
    const ensureDefaultState = vi.fn(() => Promise.resolve());

    await expect(addSelectedWallsToBehavior({
      controlled: [
        { document: wall },
        { document: wall }
      ],
      sourceDoorId: "door-a",
      currentLinks: {},
      ensureDefaultState
    })).resolves.toEqual({
      addedDocs: [wall],
      addedCount: 1
    });

    expect(ensureDefaultState).toHaveBeenCalledTimes(1);
  });

  it("recaptures defaults for linked walls that still exist", async () => {
    const wallA = { id: "wall-a" };
    const wallB = { id: "wall-b" };
    const walls = new Map([
      ["wall-a", wallA],
      ["wall-b", wallB]
    ]);
    const captureDefaultState = vi.fn(() => Promise.resolve());

    await expect(recaptureLinkedWallDefaults({
      links: {
        reflect: ["wall-a", "missing"],
        passthru: ["wall-b"]
      },
      getWall: (id) => walls.get(id),
      captureDefaultState
    })).resolves.toEqual({ count: 2 });

    expect(captureDefaultState).toHaveBeenCalledWith(wallA);
    expect(captureDefaultState).toHaveBeenCalledWith(wallB);
    expect(captureDefaultState).toHaveBeenCalledTimes(2);
  });

  it("selects linked wall placeables and releases previous selection", () => {
    const wallA = {
      object: {
        controlled: false,
        control: vi.fn()
      }
    };
    const wallB = {
      object: {
        controlled: false,
        control: vi.fn()
      }
    };
    const walls = new Map([
      ["wall-a", wallA],
      ["wall-b", wallB]
    ]);
    const canvasWalls = {
      activate: vi.fn(),
      releaseAll: vi.fn()
    };
    const notifications = { info: vi.fn() };

    expect(selectLinkedWallPlaceables({
      wallIds: ["wall-a", "missing", "wall-b"],
      getWall: (id) => walls.get(id),
      canvasWalls,
      notifications
    })).toEqual({
      selected: 2,
      deselected: false
    });

    expect(canvasWalls.activate).toHaveBeenCalled();
    expect(canvasWalls.releaseAll).toHaveBeenCalled();
    expect(wallA.object.control).toHaveBeenCalledWith({ releaseOthers: false });
    expect(wallB.object.control).toHaveBeenCalledWith({ releaseOthers: false });
    expect(notifications.info).toHaveBeenCalledWith("Selected 2 wall(s).");
  });

  it("deselects linked wall placeables when all are already controlled", () => {
    const wallA = {
      object: {
        controlled: true,
        release: vi.fn()
      }
    };
    const wallB = {
      object: {
        controlled: true,
        release: vi.fn()
      }
    };
    const walls = new Map([
      ["wall-a", wallA],
      ["wall-b", wallB]
    ]);

    expect(selectLinkedWallPlaceables({
      wallIds: ["wall-a", "wall-b"],
      getWall: (id) => walls.get(id),
      canvasWalls: { activate: vi.fn(), releaseAll: vi.fn() },
      notifications: { info: vi.fn() }
    })).toEqual({
      selected: 0,
      deselected: true
    });

    expect(wallA.object.release).toHaveBeenCalled();
    expect(wallB.object.release).toHaveBeenCalled();
  });

  it("reports when there are no linked walls to select", () => {
    const notifications = { info: vi.fn() };

    expect(selectLinkedWallPlaceables({
      wallIds: [],
      notifications
    })).toEqual({
      selected: 0,
      deselected: false
    });

    expect(notifications.info).toHaveBeenCalledWith("No walls to select.");
  });

  it("highlights linked wall placeables by behavior color", () => {
    const placeableA = { id: "placeable-a" };
    const placeableB = { id: "placeable-b" };
    const walls = new Map([
      ["wall-a", { object: placeableA }],
      ["wall-b", { object: placeableB }],
      ["missing", null]
    ]);
    const highlightWall = vi.fn();
    const behaviors = new Map([
      ["reflect", { highlightColor: 0x123456 }]
    ]);

    expect(highlightLinkedWalls({
      links: {
        reflect: ["wall-a"],
        passthru: ["wall-b", "missing"]
      },
      getWall: (id) => walls.get(id),
      behaviors,
      highlightWall,
      defaultColor: 0xabcdef
    })).toEqual({ highlighted: 2 });

    expect(highlightWall).toHaveBeenCalledWith(placeableA, { color: 0x123456 });
    expect(highlightWall).toHaveBeenCalledWith(placeableB, { color: 0xabcdef });
  });
});
