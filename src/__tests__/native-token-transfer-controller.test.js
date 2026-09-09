import { describe, expect, it, vi } from "vitest";
import { transferTokenNative } from "../../scripts/directional-teleport/controllers/native-token-transfer-controller.js";
import { shouldTeleport } from "../../scripts/directional-teleport/controllers/teleport-permission-controller.js";

class Collection extends Map { [Symbol.iterator]() { return this.values(); } }
function fixture() {
  const source = { id: "source", tokens: new Collection() };
  const target = { id: "target", tokens: new Collection([["token", { id: "token" }]]) };
  const token = { id: "token", uuid: "Scene.source.Token.token", parent: source, isOwner: true };
  source.tokens.set(token.id, token);
  token.delete = vi.fn(async () => { source.tokens.delete(token.id); return token; });
  const placed = { _id: "token", actorId: "actor", x: 500, y: 600, elevation: 20, level: "upper", flags: { custom: true } };
  const region = { parent: target, spawnTokens: vi.fn(async () => [{ toObject: () => structuredClone(placed) }]) };
  const combat = { id: "combat", scene: source, combatants: new Collection([
    ["match", { id: "match", sceneId: "source", tokenId: "token" }],
    ["other", { id: "other", sceneId: "elsewhere", tokenId: "token" }],
    ["implicit-scene", { id: "implicit-scene", sceneId: null, tokenId: "token" }],
  ]) };
  combat.updateEmbeddedDocuments = vi.fn(async (_type, updates) => {
    for (const update of updates) Object.assign(combat.combatants.get(update._id), update);
    return updates.map(update => combat.combatants.get(update._id));
  });
  const executor = { isGM: true, can: () => true };
  const created = { id: "replacement", uuid: "Scene.target.Token.replacement", parent: target, level: "upper", testInsideRegion: () => true };
  created.delete = vi.fn(async () => { target.tokens.delete(created.id); return created; });
  const create = vi.fn(async () => { target.tokens.set(created.id, created); return created; });
  return { token, region, combat, placed, created, options: { executor, combats: [combat], TokenDocumentImplementation: { create }, randomID: () => "replacement" } };
}

describe("native cross-scene transfer", () => {
  it("confirms creation and matching combat references before deleting the origin", async () => {
    const f = fixture();
    await expect(transferTokenNative(f.token, f.region, { level: "upper" }, f.options)).resolves.toBe(f.created);
    expect(f.region.spawnTokens).toHaveBeenCalledWith([f.token], { level: "upper", create: false });
    expect(f.options.TokenDocumentImplementation.create).toHaveBeenCalledWith({ ...f.placed, _id: "replacement" }, { parent: f.region.parent, keepId: true });
    expect(f.combat.updateEmbeddedDocuments).toHaveBeenCalledWith("Combatant", [
      { _id: "match", sceneId: "target", tokenId: "replacement" },
      { _id: "implicit-scene", sceneId: "target", tokenId: "replacement" },
    ]);
    expect(f.token.delete).toHaveBeenCalledWith({ replacements: { token: f.created.uuid } });
    expect(f.combat.updateEmbeddedDocuments.mock.invocationCallOrder[0]).toBeLessThan(f.token.delete.mock.invocationCallOrder[0]);
    expect(f.combat.combatants.get("other").sceneId).toBe("elsewhere");
  });
  it.each(["owner", "create", "delete", "combat"])("rejects missing %s permission before placement or writes", async (kind) => {
    const f = fixture();
    if (kind === "owner") f.token.isOwner = false;
    if (kind === "create") f.options.executor.can = p => p !== "TOKEN_CREATE";
    if (kind === "delete") f.options.executor.can = p => p !== "TOKEN_DELETE";
    if (kind === "combat") f.options.executor.isGM = false;
    await expect(transferTokenNative(f.token, f.region, { level: "upper" }, f.options)).rejects.toThrow();
    expect(f.region.spawnTokens).not.toHaveBeenCalled(); expect(f.options.TokenDocumentImplementation.create).not.toHaveBeenCalled();
  });
  it("leaves the origin unchanged when creation is cancelled", async () => {
    const f = fixture(); f.options.TokenDocumentImplementation.create.mockResolvedValue(null);
    await expect(transferTokenNative(f.token, f.region, { level: "upper" }, f.options)).rejects.toThrow("creation was cancelled");
    expect(f.combat.updateEmbeddedDocuments).not.toHaveBeenCalled(); expect(f.token.delete).not.toHaveBeenCalled();
  });
  it("removes the staged destination when a combat update is vetoed", async () => {
    const f = fixture(); f.combat.updateEmbeddedDocuments.mockResolvedValue([]);
    await expect(transferTokenNative(f.token, f.region, { level: "upper" }, f.options)).rejects.toThrow("origin and combat references restored");
    expect(f.token.delete).not.toHaveBeenCalled(); expect(f.token.parent.tokens.has("token")).toBe(true);
    expect(f.region.parent.tokens.size).toBe(1); expect(f.created.delete).toHaveBeenCalledTimes(1);
  });
  it("restores accepted references after a partial combat update", async () => {
    const f = fixture(); f.combat.updateEmbeddedDocuments.mockImplementationOnce(async (_type, updates) => {
      Object.assign(f.combat.combatants.get("match"), updates[0]); return [f.combat.combatants.get("match")];
    });
    await expect(transferTokenNative(f.token, f.region, { level: "upper" }, f.options)).rejects.toThrow("restored");
    expect(f.combat.combatants.get("match").sceneId).toBe("source");
    expect(f.combat.combatants.get("implicit-scene").sceneId).toBeNull();
    expect(f.created.delete).toHaveBeenCalledTimes(1); expect(f.token.delete).not.toHaveBeenCalled();
  });
  it("restores references and removes the staged destination if origin deletion is vetoed", async () => {
    const f = fixture(); f.token.delete.mockResolvedValue(null);
    await expect(transferTokenNative(f.token, f.region, { level: "upper" }, f.options)).rejects.toThrow("restored");
    expect(f.combat.combatants.get("match").sceneId).toBe("source");
    expect(f.created.delete).toHaveBeenCalledTimes(1);
  });
  it("retains both copies when combat rollback itself is vetoed", async () => {
    const f = fixture(); f.token.delete.mockResolvedValue(null);
    f.combat.updateEmbeddedDocuments.mockImplementationOnce(async (_type, updates) => { for (const u of updates) Object.assign(f.combat.combatants.get(u._id),u); return updates; }).mockResolvedValue([]);
    await expect(transferTokenNative(f.token, f.region, { level: "upper" }, f.options)).rejects.toThrow("recovery could not finish");
    expect(f.created.delete).not.toHaveBeenCalled(); expect(f.region.parent.tokens.has("replacement")).toBe(true);
  });
  it("retains the destination when the origin deletion outcome is unknown", async () => {
    const f = fixture(); f.token.delete.mockRejectedValue(Error("connection lost"));
    await expect(transferTokenNative(f.token, f.region, { level: "upper" }, f.options)).rejects.toThrow("Could not confirm origin deletion");
    expect(f.created.delete).not.toHaveBeenCalled(); expect(f.combat.combatants.get("match").tokenId).toBe("replacement");
  });
  it("routes a v14 combat transfer to an eligible GM even when the mover can create tokens", () => {
    const prior = globalThis.game; globalThis.game = { version: "14.367" };
    try {
      const f = fixture();
      const mover = { id: "player", isSelf: true, isGM: false, can: () => true };
      const gm = { id: "gm", isSelf: false, isGM: true, active: true, role: 4, can: () => true };
      expect(shouldTeleport({ token: f.token, destination: f.region, user: mover, users: [gm], combats: [f.combat] })).toBe(false);
      mover.isSelf = false; gm.isSelf = true;
      expect(shouldTeleport({ token: f.token, destination: f.region, user: mover, users: [gm], combats: [f.combat] })).toBe(true);
    } finally { globalThis.game = prior; }
  });
});

describe("native transfer creation outcomes", () => {
  it("identifies an unconfirmed creation without deleting the origin", async () => {
    const f = fixture(); f.options.TokenDocumentImplementation.create.mockRejectedValue(Error("connection lost"));
    await expect(transferTokenNative(f.token, f.region, { level: "upper" }, f.options)).rejects.toThrow("Scene.target.Token.replacement");
    expect(f.token.delete).not.toHaveBeenCalled(); expect(f.combat.updateEmbeddedDocuments).not.toHaveBeenCalled();
  });
  it("recovers if a creation hook changes the requested Level", async () => {
    const f = fixture(); f.created.level = "wrong";
    await expect(transferTokenNative(f.token, f.region, { level: "upper" }, f.options)).rejects.toThrow("restored");
    expect(f.token.delete).not.toHaveBeenCalled(); expect(f.created.delete).toHaveBeenCalledTimes(1);
  });
});
