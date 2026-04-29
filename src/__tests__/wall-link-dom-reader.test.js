import { describe, expect, it } from "vitest";
import { readLinksFromDOM } from "../../scripts/door-links/ui/wall-link-dom-reader.js";

describe("wall link DOM reader", () => {
  it("reads behavior wall ids from section entries", () => {
    const sections = [
      fakeSection("open", ["wall-a", "wall-b"]),
      fakeSection("close", []),
      fakeSection("lock", ["wall-c"])
    ];
    const container = {
      querySelectorAll: (selector) => selector === ".dl-behavior-section" ? sections : []
    };

    expect(readLinksFromDOM(container)).toEqual({
      open: ["wall-a", "wall-b"],
      lock: ["wall-c"]
    });
  });

  it("returns an empty object without a container", () => {
    expect(readLinksFromDOM(null)).toEqual({});
  });
});

function fakeSection(behavior, wallIds) {
  return {
    dataset: { behavior },
    querySelectorAll: (selector) => {
      if (selector !== ".dl-wall-entry") return [];
      return wallIds.map((wallId) => ({ dataset: { wallId } }));
    }
  };
}
