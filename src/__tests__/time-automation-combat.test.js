import { describe, expect, it } from "vitest";
import {
  hydrateRoundTracking,
  isCombatRunning,
  resolveCombatRoundChange
} from "../../scripts/time-triggers/core/time-automation-combat.js";

describe("time automation combat helpers", () => {
  it("detects started active combats from collection or fallback combat", () => {
    const activeCombat = { id: "combat-a", active: true, started: true, round: 2 };
    expect(isCombatRunning({ combats: { contents: [activeCombat] } })).toBe(true);
    expect(isCombatRunning({ combat: { id: "combat-b", active: true, round: 1 } })).toBe(true);
    expect(isCombatRunning({ combats: { contents: [{ id: "combat-c", active: false, round: 3 }] } })).toBe(false);
  });

  it("hydrates and resolves completed combat rounds from a processed baseline", () => {
    const processedRounds = new Map();
    hydrateRoundTracking(processedRounds, {
      combats: {
        contents: [
          { id: "combat-a", round: 2 },
          { id: "combat-b", round: 0 }
        ]
      }
    });

    expect(Array.from(processedRounds.entries())).toEqual([
      ["combat-a", 2],
      ["combat-b", 1]
    ]);

    expect(
      resolveCombatRoundChange({
        combat: { id: "combat-a", round: 4 },
        processedRounds,
        secondsPerRound: 6
      })
    ).toEqual({
      effectiveRound: 4,
      completedRounds: 2,
      delta: 12
    });
  });
});
