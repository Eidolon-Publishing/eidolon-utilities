import { describe, expect, it } from "vitest";
import {
  buildFileIndex,
  parseFileTags
} from "../../scripts/criteria-engine/conventions/bracket-tag-parser.js";

describe("bracket tag parser", () => {
  it("parses decoded and URI-encoded bracket tags", () => {
    expect(parseFileTags("maps/[Night, B, Rain].webp")).toEqual(["Night", "B", "Rain"]);
    expect(parseFileTags("maps/%5BDay%2C%20A%2C%20Standard%5D.webp")).toEqual([
      "Day",
      "A",
      "Standard"
    ]);
  });

  it("builds sparse file criteria and routes overridden values to target keys", () => {
    const index = buildFileIndex(
      [
        { name: "[Night, A, No Lights].webp" },
        { name: "[Standard, B, Rain].webp" }
      ],
      { 0: "mood", 1: "variant", 2: "effect" },
      "Standard",
      { 2: { "No Lights": "nolights" } }
    );

    expect(index).toEqual([
      { mood: "Night", variant: "A", nolights: "No Lights" },
      { variant: "B", effect: "Rain" }
    ]);
  });
});
