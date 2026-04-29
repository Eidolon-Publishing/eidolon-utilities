import { describe, expect, it } from "vitest";
import { buildChangedPayload } from "../../scripts/criteria-engine/core/placeable-change-payload.js";

describe("placeable change payload", () => {
  it("returns null when resolved values match the current source", () => {
    expect(buildChangedPayload(
      { hidden: true, config: { color: "#fff", alpha: 0.5 } },
      { _id: "light-1", hidden: true, config: { color: "#fff", alpha: 0.5 } }
    )).toBeNull();
  });

  it("keeps only changed top-level and nested keys", () => {
    expect(buildChangedPayload(
      { hidden: false, config: { color: "#fff", alpha: 0.5, dim: 10 } },
      { _id: "light-1", hidden: true, config: { color: "#fff", alpha: 0.75 } }
    )).toEqual({
      _id: "light-1",
      hidden: true,
      config: {
        alpha: 0.75
      }
    });
  });
});
