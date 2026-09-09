import { describe, expect, it } from "vitest";
import {
  applyReviewedAxes,
  assertReviewedWrite,
  buildAxisReview,
  createProposalFingerprint,
  normalizeReviewedAxes
} from "../../scripts/criteria-engine/conventions/bracket-index-review.js";

const LOST_CATACOMBS_FILES = [
  { name: "[Gloom, Standard, Standard].webp" },
  { name: "[Gloom, No Lights, Fog].webp" },
  { name: "[Warm, Standard, Fog].webp" }
];

describe("bracket index review", () => {
  it("requires a manual name for every positional bucket", () => {
    expect(() => normalizeReviewedAxes([
      { position: 0, key: "mood", label: "Mood" },
      { position: 1, key: "lights", label: "Lights" }
    ], 3)).toThrow("name all 3 bracket positions");

    expect(() => normalizeReviewedAxes([
      { position: 0, key: "mood", label: "Mood" },
      { position: 1, key: "lights", label: "Lights" },
      { position: 2, key: "lights", label: "Effect" }
    ], 3)).toThrow('key "lights" is duplicated');
  });

  it("keeps discovered values positional until reviewed axes are supplied", () => {
    const review = buildAxisReview(
      LOST_CATACOMBS_FILES,
      { 0: "mood", 1: "variant", 2: "effect" }
    );

    expect(review).toEqual([
      {
        position: 0,
        values: ["Gloom", "Warm"],
        suggestedKey: "mood",
        reviewedKey: null,
        reviewedLabel: null
      },
      {
        position: 1,
        values: ["No Lights", "Standard"],
        suggestedKey: "variant",
        reviewedKey: null,
        reviewedLabel: null
      },
      {
        position: 2,
        values: ["Fog", "Standard"],
        suggestedKey: "effect",
        reviewedKey: null,
        reviewedLabel: null
      }
    ]);
  });

  it("applies the operator-reviewed Lost Catacombs axes without changing global conventions", () => {
    const original = {
      tag: "Map",
      positionMap: { 0: "mood", 1: "variant", 2: "effect" },
      required: true,
      maxCount: 1
    };
    const conventions = new Map([["Map", original]]);
    const result = applyReviewedAxes({
      conventions,
      primaryTag: "Map",
      primaryConvention: original,
      tagCount: 3,
      reviewedAxes: [
        { position: 0, key: "mood", label: "Mood" },
        { position: 1, key: "lights", label: "Lights" },
        { position: 2, key: "effect", label: "Effect" }
      ]
    });

    expect(result.convention.positionMap).toEqual({ 0: "mood", 1: "lights", 2: "effect" });
    expect(result.labelsByKey).toEqual({ mood: "Mood", lights: "Lights", effect: "Effect" });
    expect(original.positionMap).toEqual({ 0: "mood", 1: "variant", 2: "effect" });
  });

  it("binds write approval to the exact reviewed proposal", async () => {
    const payload = {
      sceneId: "ynMGnpeMZLdy60gc",
      axes: [{ position: 1, reviewedKey: "lights", values: ["No Lights", "Standard"] }]
    };
    const fingerprint = await createProposalFingerprint(payload);

    expect(await createProposalFingerprint({ axes: payload.axes, sceneId: payload.sceneId })).toBe(fingerprint);
    expect(() => assertReviewedWrite({
      dryRun: false,
      reviewedAxes: [{ position: 1 }],
      proposalFingerprint: fingerprint,
      currentFingerprint: `${fingerprint}changed`,
      hasExplicitConventions: false
    })).toThrow("proposal changed after review");

    expect(() => assertReviewedWrite({
      dryRun: false,
      reviewedAxes: [{ position: 1 }],
      proposalFingerprint: fingerprint,
      currentFingerprint: fingerprint,
      hasExplicitConventions: false
    })).not.toThrow();
  });

  it("refuses an unreviewed write before flags can be persisted", () => {
    expect(() => assertReviewedWrite({
      dryRun: false,
      reviewedAxes: null,
      proposalFingerprint: null,
      currentFingerprint: "preview",
      hasExplicitConventions: false
    })).toThrow("require manually reviewed axes");
  });
});
