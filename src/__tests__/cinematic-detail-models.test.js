import { describe, expect, it } from "vitest";
import {
  getEntryAtPath,
  getTimelineIndexFromPath,
  parseEntryPath
} from "../../scripts/cinematic/ui/detail-path-model.js";
import { countUniqueTargets } from "../../scripts/cinematic/ui/cinematic-target-count-model.js";

describe("cinematic detail path model", () => {
  it("parses setup, timeline, and parallel branch paths", () => {
    expect(parseEntryPath("setup")).toEqual({ type: "setup" });
    expect(parseEntryPath("landing")).toEqual({ type: "landing" });
    expect(parseEntryPath("timeline.2")).toEqual({ type: "timeline", index: 2 });
    expect(parseEntryPath("timeline.0.parallel.branches.1.3")).toEqual({
      type: "branch",
      index: 0,
      branchIndex: 1,
      branchEntryIndex: 3
    });
    expect(parseEntryPath("bad.path")).toBeNull();
  });

  it("resolves entries and timeline indexes from paths", () => {
    const branchEntry = { tweens: [] };
    const state = {
      setup: { "#a": {} },
      landing: { "#b": {} },
      timeline: [
        { parallel: { branches: [[{}], [branchEntry]] } },
        { delay: 100 }
      ]
    };

    expect(getEntryAtPath("setup", state)).toBe(state.setup);
    expect(getEntryAtPath("timeline.1", state)).toBe(state.timeline[1]);
    expect(getEntryAtPath("timeline.0.parallel.branches.1.0", state)).toBe(branchEntry);
    expect(getTimelineIndexFromPath("timeline.1")).toBe(1);
    expect(getTimelineIndexFromPath("timeline.0.parallel.branches.1.0")).toBeNull();
  });
});

describe("cinematic target count model", () => {
  it("counts unique selectors across v4 segments, gates, hooks, branches, and tweens", () => {
    const state = {
      activeCinematicName: "intro",
      data: {
        cinematics: {
          intro: {
            segments: {
              main: {
                setup: { "#setup": {} },
                landing: { "#landing": {} },
                gate: { target: "#gate" },
                timeline: [
                  {
                    tweens: [{ target: "#tile" }],
                    before: { "#before": {} },
                    after: { "#after": {} }
                  },
                  {
                    parallel: {
                      branches: [
                        [{ tweens: [{ target: "#tile" }, { target: "#branch" }] }]
                      ]
                    }
                  }
                ]
              }
            }
          }
        }
      }
    };

    expect(countUniqueTargets(state)).toBe(7);
  });
});
