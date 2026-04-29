import { describe, expect, it } from "vitest";
import {
  analyzeRuleConflicts,
  buildTree,
  collapseFolderBranch,
  exportTileCriteria,
  getRuleSummariesForFile
} from "../../scripts/criteria-engine/model/tile-criteria-editor-state.js";

describe("tile criteria editor tree state", () => {
  it("builds collapsible folder trees from file entries", () => {
    const tree = buildTree([
      { index: 0, path: "maps/city/day.webp", label: "day.webp" },
      { index: 1, path: "maps/city/night.webp", label: "night.webp" },
      { index: 2, path: "", label: "Loose File" }
    ]);

    expect(tree.files.map((file) => file.name)).toEqual(["Loose File"]);
    expect([...tree.folders.keys()]).toEqual(["maps"]);

    const collapsed = collapseFolderBranch("maps", tree.folders.get("maps"));
    expect(collapsed.label).toBe("maps/city");
    expect(collapsed.node.files.map((file) => file.name)).toEqual(["day.webp", "night.webp"]);
  });

  it("summarizes rules with labels and wildcard fallback", () => {
    const state = {
      criteriaLabels: new Map([["mood", "Mood"]]),
      rulesByFile: new Map([
        [
          0,
          [
            { id: 1, criteria: { mood: "Night", weather: "" } },
            { id: 2, criteria: {} }
          ]
        ]
      ])
    };

    expect(getRuleSummariesForFile(state, 0)).toEqual(["Mood: Night", "*"]);
  });
});

describe("tile criteria editor draft state", () => {
  it("exports sanitized variants and a stable default target", () => {
    const state = {
      files: [
        { name: "maps/day.webp" },
        { name: "maps/night.webp" }
      ],
      defaultIndex: 0,
      rulesByFile: new Map([
        [
          1,
          [
            {
              id: 7,
              criteria: { mood: " Night ", blank: "", bad: 12 }
            }
          ]
        ]
      ])
    };

    expect(exportTileCriteria(state)).toMatchObject({
      strategy: "select-one",
      defaultTarget: { path: "maps/day.webp", occurrence: 0, indexHint: 0 },
      variants: [
        {
          criteria: { mood: "Night" },
          target: { path: "maps/night.webp", occurrence: 0, indexHint: 1 }
        }
      ]
    });
  });

  it("maps conflict reports back to editor file indexes", () => {
    const state = {
      files: [
        { name: "maps/day.webp" },
        { name: "maps/night.webp" }
      ],
      defaultIndex: 0,
      rulesByFile: new Map([
        [0, [{ id: 1, criteria: { mood: "Night" } }]],
        [1, [{ id: 2, criteria: { mood: "Night" } }]]
      ])
    };

    const report = analyzeRuleConflicts(state);

    expect(report.errorFileIndexes).toEqual([0, 1]);
    expect(report.errors[0]).toMatchObject({
      leftFileIndex: 0,
      rightFileIndex: 1
    });
  });
});
