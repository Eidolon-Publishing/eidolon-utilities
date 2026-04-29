import { describe, expect, it } from "vitest";
import {
  ALL_DIRECTIONS,
  DIRECTION_ICONS,
  DIRECTION_ICONS_FROM,
  DIRECTION_LABELS,
  detectDirection,
  findEnterSegment,
  findExitSegment,
  matchesDirection,
  parseDirectionSet
} from "../../scripts/directional-teleport/model/direction-matching.js";

const SEGMENT_TYPES = {
  ENTER: "enter",
  EXIT: "exit"
};

describe("directional teleport direction matching", () => {
  it("exports stable direction metadata for the config UI", () => {
    expect(ALL_DIRECTIONS).toEqual(["left", "right", "up", "down"]);
    expect(DIRECTION_LABELS.right).toBe("Right");
    expect(DIRECTION_ICONS.left).toBe("fa-arrow-left");
    expect(DIRECTION_ICONS_FROM.left).toBe("fa-arrow-right");
  });

  it("detects the dominant movement direction", () => {
    expect(detectDirection({ x: 0, y: 0 }, { x: 10, y: 3 })).toBe("right");
    expect(detectDirection({ x: 0, y: 0 }, { x: -10, y: 3 })).toBe("left");
    expect(detectDirection({ x: 0, y: 0 }, { x: 2, y: 10 })).toBe("down");
    expect(detectDirection({ x: 0, y: 0 }, { x: 2, y: -10 })).toBe("up");
    expect(detectDirection({ x: 0, y: 0 }, { x: 5, y: 5 })).toBe("right");
  });

  it("finds first enter and last exit segments", () => {
    const segments = [
      { type: "move", id: "move-a" },
      { type: SEGMENT_TYPES.ENTER, id: "enter-a" },
      { type: SEGMENT_TYPES.ENTER, id: "enter-b" },
      { type: SEGMENT_TYPES.EXIT, id: "exit-a" },
      { type: SEGMENT_TYPES.EXIT, id: "exit-b" }
    ];

    expect(findEnterSegment(segments, SEGMENT_TYPES)).toEqual({ type: "enter", id: "enter-a" });
    expect(findExitSegment(segments, SEGMENT_TYPES)).toEqual({ type: "exit", id: "exit-b" });
  });

  it("treats empty or invalid direction sets as any direction", () => {
    const segments = [
      { type: SEGMENT_TYPES.EXIT, from: { x: 0, y: 0 }, to: { x: 10, y: 0 } }
    ];

    expect(matchesDirection(segments, "", "exit", SEGMENT_TYPES)).toBe(true);
    expect(matchesDirection(segments, "sideways", "exit", SEGMENT_TYPES)).toBe(true);
    expect([...parseDirectionSet("left,sideways,down")]).toEqual(["left", "down"]);
  });

  it("matches exit direction toward the selected side", () => {
    const segments = [
      { type: SEGMENT_TYPES.EXIT, from: { x: 0, y: 0 }, to: { x: 10, y: 0 } }
    ];

    expect(matchesDirection(segments, "right", "exit", SEGMENT_TYPES)).toBe(true);
    expect(matchesDirection(segments, "left", "exit", SEGMENT_TYPES)).toBe(false);
  });

  it("matches enter direction from the opposite side of movement", () => {
    const segments = [
      { type: SEGMENT_TYPES.ENTER, from: { x: 10, y: 0 }, to: { x: 0, y: 0 } }
    ];

    expect(matchesDirection(segments, "right", "enter", SEGMENT_TYPES)).toBe(true);
    expect(matchesDirection(segments, "left", "enter", SEGMENT_TYPES)).toBe(false);
  });

  it("does not match when the relevant movement segment is missing", () => {
    expect(matchesDirection([], "right", "enter", SEGMENT_TYPES)).toBe(false);
    expect(matchesDirection([{ type: SEGMENT_TYPES.ENTER }], "right", "exit", SEGMENT_TYPES)).toBe(false);
  });
});
