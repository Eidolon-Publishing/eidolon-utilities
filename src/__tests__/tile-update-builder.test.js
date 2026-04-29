import { describe, expect, it } from "vitest";
import { buildTileCriteriaUpdate } from "../../scripts/criteria-engine/core/tile-update-builder.js";
import { MODULE_ID } from "../../scripts/criteria-engine/core/constants.js";

describe("tile update builder", () => {
  it("builds only needed MATT selection, file index, and texture updates", () => {
    const files = [
      { name: "maps/day.webp", selected: true },
      { name: "maps/night.webp", selected: false }
    ];
    const tile = fakeTile({
      files,
      fileIndex: 0,
      textureSrc: "maps/day.webp",
      criteria: {
        defaultTarget: { indexHint: 0 },
        variants: [
          {
            criteria: { mood: "Night" },
            target: { indexHint: 1 }
          }
        ]
      }
    });
    const metrics = createMetrics();

    expect(buildTileCriteriaUpdate(tile, { mood: "Night" }, metrics)).toEqual({
      _id: "tile-1",
      "flags.monks-active-tiles.files": [
        { name: "maps/day.webp", selected: false },
        { name: "maps/night.webp", selected: true }
      ],
      "flags.monks-active-tiles.fileindex": 1,
      texture: { src: "maps/night.webp" }
    });
    expect(metrics.skipped).toEqual(createMetrics().skipped);
  });

  it("records unchanged and missing-data skip metrics", () => {
    const unchanged = fakeTile({
      files: [{ name: "maps/day.webp", selected: true }],
      fileIndex: 0,
      textureSrc: "maps/day.webp",
      criteria: {
        defaultTarget: { indexHint: 0 },
        variants: [{ criteria: {}, target: { indexHint: 0 } }]
      }
    });
    const unchangedMetrics = createMetrics();

    expect(buildTileCriteriaUpdate(unchanged, {}, unchangedMetrics)).toBeNull();
    expect(unchangedMetrics.skipped.unchanged).toBe(1);

    const missingFilesMetrics = createMetrics();
    expect(buildTileCriteriaUpdate(fakeTile({ criteria: { variants: [] }, files: [] }), {}, missingFilesMetrics)).toBeNull();
    expect(missingFilesMetrics.skipped.noFiles).toBe(1);
  });
});

function fakeTile({ files = [], fileIndex = 0, textureSrc = "", criteria = null } = {}) {
  return {
    id: "tile-1",
    _id: "tile-1",
    texture: { src: textureSrc },
    _source: { texture: { src: textureSrc } },
    getFlag: (scope, key) => {
      if (scope === MODULE_ID && key === "tileCriteria") return criteria;
      if (scope === MODULE_ID && key === "tileFileIndex") return null;
      if (scope === "monks-active-tiles" && key === "files") return files;
      if (scope === "monks-active-tiles" && key === "fileindex") return fileIndex;
      return null;
    }
  };
}

function createMetrics() {
  return {
    skipped: {
      unaffected: 0,
      noCriteria: 0,
      noFiles: 0,
      noMatch: 0,
      unchanged: 0
    }
  };
}
