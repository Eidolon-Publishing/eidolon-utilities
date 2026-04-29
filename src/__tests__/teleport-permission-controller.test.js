import { describe, expect, it, vi } from "vitest";
import { shouldTeleport } from "../../scripts/directional-teleport/controllers/teleport-permission-controller.js";

function user({ isSelf = false, active = true, isGM = false, role = 1, id = "user", canCreate = true, canDelete = true } = {}) {
  return {
    id,
    isSelf,
    active,
    isGM,
    role,
    can: vi.fn((permission) => {
      if (permission === "TOKEN_CREATE") return canCreate;
      if (permission === "TOKEN_DELETE") return canDelete;
      return false;
    })
  };
}

describe("directional teleport permission controller", () => {
  it("lets the triggering self user execute same-scene teleports", () => {
    const scene = { id: "scene-a" };
    const currentUser = user({ isSelf: true, canCreate: false, canDelete: false });

    expect(shouldTeleport({
      token: { parent: scene },
      destination: { parent: scene },
      user: currentUser,
      users: []
    })).toBe(true);
  });

  it("blocks same-scene execution for non-self triggering users", () => {
    const scene = { id: "scene-a" };

    expect(shouldTeleport({
      token: { parent: scene },
      destination: { parent: scene },
      user: user({ isSelf: false }),
      users: []
    })).toBe(false);
  });

  it("lets the self user execute cross-scene teleports when they can create and delete tokens", () => {
    expect(shouldTeleport({
      token: { parent: { id: "scene-a" } },
      destination: { parent: { id: "scene-b" } },
      user: user({ isSelf: true, canCreate: true, canDelete: true }),
      users: []
    })).toBe(true);
  });

  it("delegates cross-scene teleports to the highest-role eligible active GM", () => {
    const lowerSelfGm = user({ id: "a", isSelf: true, isGM: true, role: 3 });
    const higherOtherGm = user({ id: "b", isSelf: false, isGM: true, role: 4 });

    expect(shouldTeleport({
      token: { parent: { id: "scene-a" } },
      destination: { parent: { id: "scene-b" } },
      user: user({ isSelf: false, canCreate: false, canDelete: false }),
      users: [lowerSelfGm, higherOtherGm]
    })).toBe(false);
  });

  it("uses id ordering when eligible GMs share role", () => {
    const firstSelfGm = user({ id: "a", isSelf: true, isGM: true, role: 4 });
    const secondOtherGm = user({ id: "b", isSelf: false, isGM: true, role: 4 });

    expect(shouldTeleport({
      token: { parent: { id: "scene-a" } },
      destination: { parent: { id: "scene-b" } },
      user: user({ isSelf: false, canCreate: false, canDelete: false }),
      users: [secondOtherGm, firstSelfGm]
    })).toBe(true);
  });

  it("blocks when no eligible GM can execute the teleport", () => {
    expect(shouldTeleport({
      token: { parent: { id: "scene-a" } },
      destination: { parent: { id: "scene-b" } },
      user: user({ isSelf: false, canCreate: false, canDelete: false }),
      users: [
        user({ isGM: true, active: false }),
        user({ isGM: true, active: true, canCreate: true, canDelete: false })
      ]
    })).toBe(false);
  });
});
