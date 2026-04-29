import { describe, expect, it } from "vitest";
import {
  classifyWall,
  collectLinkedWallIds,
  formatWallCoords,
  pruneDoorLinks,
  shortWallId
} from "../../scripts/door-links/model/wall-link-view-model.js";

describe("door link wall view model", () => {
  it("formats wall coordinates and short ids", () => {
    expect(formatWallCoords({ c: [10, 20, 30, 40] })).toBe("(10,20) → (30,40)");
    expect(formatWallCoords({})).toBe("(0,0) → (0,0)");
    expect(shortWallId("abcdefghi")).toBe("abcdefgh…");
    expect(shortWallId("abc")).toBe("abc");
  });

  it("collects linked wall ids across behaviors", () => {
    expect([...collectLinkedWallIds({
      reflect: ["a", "b"],
      passthru: ["b", "c"]
    })]).toEqual(["a", "b", "c"]);
  });

  it("classifies wall restriction types", () => {
    expect(classifyWall({ sight: 0 })).toEqual({
      label: "Invisible Wall",
      cssClass: "dl-pill--invisible"
    });
    expect(classifyWall({ sight: 10 })).toEqual({
      label: "Terrain Wall",
      cssClass: "dl-pill--terrain"
    });
    expect(classifyWall({ sight: 30 })).toEqual({
      label: "Window",
      cssClass: "dl-pill--window"
    });
    expect(classifyWall({ move: 0, door: 0 })).toEqual({
      label: "Ethereal Wall",
      cssClass: "dl-pill--ethereal"
    });
    expect(classifyWall({ door: 1, ds: 2 })).toEqual({
      label: "Locked Door",
      cssClass: "dl-pill--door-locked"
    });
    expect(classifyWall({ door: 1, ds: 1 })).toEqual({
      label: "Open Door",
      cssClass: "dl-pill--door-open"
    });
    expect(classifyWall({ door: 2, ds: 0 })).toEqual({
      label: "Secret Door",
      cssClass: "dl-pill--secret"
    });
    expect(classifyWall({})).toEqual({
      label: "Basic Wall",
      cssClass: "dl-pill--wall"
    });
  });

  it("prunes stale wall ids and removes empty behavior groups", () => {
    const result = pruneDoorLinks({
      reflect: ["a", "missing"],
      passthru: ["missing"],
      keep: ["b"]
    }, (id) => id === "a" || id === "b");

    expect(result).toEqual({
      links: {
        reflect: ["a"],
        keep: ["b"]
      },
      pruned: true
    });
  });

  it("leaves valid link maps unchanged", () => {
    const result = pruneDoorLinks({
      reflect: ["a"],
      keep: ["b"]
    }, () => true);

    expect(result).toEqual({
      links: {
        reflect: ["a"],
        keep: ["b"]
      },
      pruned: false
    });
  });
});
