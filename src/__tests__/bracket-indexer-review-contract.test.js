import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  indexScene,
  registerDefaultConventions
} from "../../scripts/criteria-engine/conventions/bracket-indexer.js";

const reviewedAxes = [
  { position: 0, key: "mood", label: "Mood" },
  { position: 1, key: "lights", label: "Lights" },
  { position: 2, key: "effect", label: "Effect" }
];

function createHarness() {
  const files = [
    { name: "[Gloom, Standard, Standard].webp" },
    { name: "[Gloom, No Lights, Fog].webp" }
  ];
  const tile = {
    id: "map-tile",
    getFlag: vi.fn((namespace, key) => namespace === "monks-active-tiles" && key === "files" ? files : null),
    setFlag: vi.fn().mockResolvedValue(undefined),
    unsetFlag: vi.fn().mockResolvedValue(undefined)
  };
  const scene = {
    id: "ynMGnpeMZLdy60gc",
    name: "Lost Catacombs",
    tiles: [tile],
    getFlag: vi.fn().mockReturnValue(null),
    setFlag: vi.fn().mockResolvedValue(undefined),
    update: vi.fn().mockResolvedValue(undefined),
    getEmbeddedCollection: vi.fn().mockReturnValue([tile])
  };
  globalThis.Tagger = {
    getByTag: vi.fn((tag) => tag === "Map" ? [tile] : []),
    getTags: vi.fn().mockReturnValue(["Map"])
  };
  return { scene, tile };
}

beforeEach(() => {
  globalThis.foundry = {
    utils: {
      duplicate: (value) => structuredClone(value),
      randomID: () => crypto.randomUUID()
    }
  };
  registerDefaultConventions();
});

describe("bracket indexer review contract", () => {
  it("defaults to a positional preview and performs no writes", async () => {
    const { scene, tile } = createHarness();
    const result = await indexScene(scene, { force: true });

    expect(result.review.status).toBe("preview");
    expect(result.review.requiresManualAxes).toBe(true);
    expect(result.review.axes[1]).toEqual({
      position: 1,
      values: ["No Lights", "Standard"],
      suggestedKey: "variant",
      reviewedKey: null,
      reviewedLabel: null
    });
    expect(tile.setFlag).not.toHaveBeenCalled();
    expect(scene.update).not.toHaveBeenCalled();
    expect(scene.setFlag).not.toHaveBeenCalled();
  });

  it("rejects an unreviewed write before persisting any flags", async () => {
    const { scene, tile } = createHarness();

    await expect(indexScene(scene, { dryRun: false, force: true }))
      .rejects.toThrow("require manually reviewed axes");
    expect(tile.setFlag).not.toHaveBeenCalled();
    expect(scene.update).not.toHaveBeenCalled();
    expect(scene.setFlag).not.toHaveBeenCalled();
  });

  it("applies only the exact manually reviewed preview", async () => {
    const { scene, tile } = createHarness();
    const preview = await indexScene(scene, { dryRun: true, force: true, reviewedAxes });

    const applied = await indexScene(scene, {
      dryRun: false,
      force: true,
      reviewedAxes,
      proposalFingerprint: preview.review.proposalFingerprint
    });

    expect(applied.review.status).toBe("applied");
    expect(applied.criteria.map((criterion) => criterion.key)).toEqual(["mood", "lights", "effect"]);
    expect(tile.setFlag).toHaveBeenCalledTimes(1);
    expect(scene.update).toHaveBeenCalledTimes(1);
    expect(scene.setFlag).toHaveBeenCalledTimes(1);
  });
});
