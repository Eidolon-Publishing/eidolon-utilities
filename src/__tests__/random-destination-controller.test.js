import { describe, expect, it, vi } from "vitest";
import { getRandomDestination } from "../../scripts/directional-teleport/controllers/random-destination-controller.js";

function makeGridlessRegion({ testPoint = () => true } = {}) {
  return {
    document: {
      uuid: "Scene.scene-a.Region.region-a",
      parent: {
        grid: { isGridless: true }
      }
    },
    polygons: [{}],
    bottom: 0,
    top: 10,
    polygonTree: { testPoint },
    triangulation: {
      vertices: [0, 0, 10, 0, 0, 10],
      indices: [0, 1, 2]
    }
  };
}

function makeToken({ elevation = 5, inside = () => true } = {}) {
  return {
    document: {
      uuid: "Scene.scene-a.Token.token-a",
      elevation
    },
    getCenterPoint: vi.fn((position) => position ?? { x: 0, y: 0 }),
    testInsideRegion: vi.fn(inside)
  };
}

function sequenceRandom(values) {
  let index = 0;
  return () => values[index++] ?? values[values.length - 1] ?? 0;
}

describe("directional teleport random destination controller", () => {
  it("samples a valid gridless triangulation position", () => {
    const region = makeGridlessRegion();
    const token = makeToken({ elevation: 5 });

    expect(getRandomDestination(region, token, {
      random: sequenceRandom([0.2, 0.25, 0.25])
    })).toEqual({
      x: 4,
      y: 1,
      elevation: 5
    });

    expect(region.polygonTree.testPoint).toBeTruthy();
    expect(token.testInsideRegion).toHaveBeenCalledWith(region, {
      x: 4,
      y: 1,
      elevation: 5
    });
  });

  it("clamps token elevation to the destination region bounds", () => {
    const region = makeGridlessRegion();
    const token = makeToken({ elevation: 99 });

    expect(getRandomDestination(region, token, {
      random: sequenceRandom([0.2, 0.25, 0.25])
    }).elevation).toBe(10);
  });

  it("supports caller-specific destination elevation policy", () => {
    const region = makeGridlessRegion();
    const token = makeToken({ elevation: 99 });

    expect(getRandomDestination(region, token, {
      random: sequenceRandom([0.2, 0.25, 0.25]),
      resolveElevation: (destinationRegion) => destinationRegion.bottom
    }).elevation).toBe(0);
  });

  it("preserves token elevation when destination region has no elevation bounds", () => {
    const region = makeGridlessRegion();
    region.bottom = null;
    region.top = null;
    const token = makeToken({ elevation: 15 });

    expect(getRandomDestination(region, token, {
      random: sequenceRandom([0.2, 0.25, 0.25])
    }).elevation).toBe(15);
  });

  it("throws when the destination region is empty", () => {
    const region = makeGridlessRegion();
    region.polygons = [];

    expect(() => getRandomDestination(region, makeToken())).toThrow(
      "Scene.scene-a.Region.region-a is empty"
    );
  });

  it("throws when sampled positions cannot fit the token", () => {
    const region = makeGridlessRegion();
    const token = makeToken({ inside: () => false });

    expect(() => getRandomDestination(region, token, {
      random: sequenceRandom([0.2, 0.25, 0.25])
    })).toThrow("Scene.scene-a.Region.region-a cannot accommodate Scene.scene-a.Token.token-a");
  });
});
