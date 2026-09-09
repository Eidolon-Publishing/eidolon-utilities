import { afterEach, describe, expect, it, vi } from "vitest";
import { teleportTokenToRegion } from "../../scripts/directional-teleport/controllers/token-teleport-controller.js";
import { resolveDestinationLevel } from "../../scripts/directional-teleport/model/destination-level.js";

afterEach(() => vi.unstubAllGlobals());

function fixture({ crossScene = false, regionLevels = ["upper"] } = {}) {
  vi.stubGlobal("game", { version: "14.367", user: { isGM: true, can: () => true } });
  const scene = { id: "origin", isView: true, levels: new Map([["ground", {}], ["upper", {}]]), view: vi.fn(), pullUsers: vi.fn() };
  scene.tokens = new Map();
  const target = crossScene ? { ...scene, id: "target" } : scene;
  const token = {
    id: "token", uuid: "Scene.origin.Token.token", parent: scene, level: "ground", elevation: 35,
    x: 10, y: 20, depth: 1, isOwner: true, update: vi.fn(), delete: vi.fn(),
  };
  scene.tokens.set(token.id, token);
  token.delete.mockImplementation(async () => { scene.tokens.delete(token.id); return token; });
  const moved = { ...token, parent: target, level: "upper", elevation: 20, x: 500, y: 600,
    testInsideRegion: () => true, getCenterPoint: () => ({ x: 550, y: 650 }) };
  const teleport = vi.fn(async () => moved);
  const region = { uuid: "Scene.target.Region.destination", parent: target, levels: new Set(regionLevels),
    elevation: { bottom: 20, top: 40, topInclusive: false }, teleportToken: teleport,
    clone: vi.fn(() => ({ teleportToken: teleport })) };
  region.spawnTokens = vi.fn(async () => [{ toObject: () => ({ ...moved }) }]);
  vi.stubGlobal("foundry", { documents: { TokenDocument: { implementation: { create: vi.fn(async () => moved) } } }, utils: { randomID: () => "replacement" } });
  const logger = { error: vi.fn(), event: vi.fn() };
  const canvas = { level: { id: "ground" }, animatePan: vi.fn() };
  const user = { id: "mover", isSelf: true };
  return { scene, target, token, moved, region, teleport, logger, canvas, user };
}

describe("native teleport transport", () => {
  it("delegates directional placement and elevation clamping to native core", async () => {
    const f = fixture();
    const legacy = vi.fn(() => { throw Error("Legacy placement must not run"); });
    const result = await teleportTokenToRegion(f.token, f.region, f.user, { ...f, getDestination: legacy });
    expect(f.region.clone).not.toHaveBeenCalled();
    expect(f.teleport).toHaveBeenCalledWith(f.token, {
      level: "upper", placement: "random", snap: true, avoidOccupied: false, pan: false,
    });
    expect(result).toEqual({ destinationToken: f.moved, destination: { x: 500, y: 600, elevation: 20, level: "upper" }, crossScene: false });
    expect(legacy).not.toHaveBeenCalled();
    expect(f.token.update).not.toHaveBeenCalled();
    expect(f.token.delete).not.toHaveBeenCalled();
    expect(f.scene.view).toHaveBeenCalledWith({ level: "upper", controlledTokens: ["token"] });
  });

  it("constrains only an ephemeral elevator landing plane and does not mutate authored data", async () => {
    const f = fixture();
    await teleportTokenToRegion(f.token, f.region, f.user, { ...f, elevationMode: "bottom", panToToken: true });
    expect(f.region.clone).toHaveBeenCalledWith({ elevation: { bottom: 20, top: 20, topInclusive: true } });
    expect(f.region.elevation).toEqual({ bottom: 20, top: 40, topInclusive: false });
    expect(f.token.elevation).toBe(35);
    expect(f.teleport).toHaveBeenCalledTimes(1);
    expect(f.canvas.animatePan).toHaveBeenCalledWith({ x: 550, y: 650 });
  });

  it.each([null, -Infinity])("lets core clamp an elevator without a finite bottom (%s)", async (bottom) => {
    const f = fixture(); f.region.elevation.bottom = bottom;
    await teleportTokenToRegion(f.token, f.region, f.user, { ...f, elevationMode: "bottom" });
    expect(f.region.clone).not.toHaveBeenCalled();
  });

  it("transfers across scenes and follows the returned token ID", async () => {
    const f = fixture({ crossScene: true }); f.moved.id = "replacement"; f.target.tokens.set("token", {});
    const result = await teleportTokenToRegion(f.token, f.region, f.user, f);
    expect(result.crossScene).toBe(true);
    expect(f.token.delete).toHaveBeenCalledTimes(1);
    expect(f.target.view).toHaveBeenCalledWith({ level: "upper", controlledTokens: ["replacement"] });
  });

  it("pulls only the requesting remote user to the destination Level through the GM executor", async () => {
    const f = fixture(); f.user = { id: "mover", isSelf: false, viewedScene: "origin", viewedLevel: "ground" };
    await teleportTokenToRegion(f.token, f.region, f.user, f);
    expect(f.target.pullUsers).toHaveBeenCalledWith([f.user], { level: "upper", controlledTokens: ["token"] });
    expect(f.scene.view).not.toHaveBeenCalled();
  });

  it.each(["other-scene", "other-level", "non-gm"])("does not pull an unrelated view or use a non-GM executor (%s)", async (kind) => {
    const f = fixture(); f.user = { id: "mover", isSelf: false, viewedScene: "origin", viewedLevel: "ground" };
    if (kind === "other-scene") f.user.viewedScene = "elsewhere";
    if (kind === "other-level") f.user.viewedLevel = "elsewhere";
    if (kind === "non-gm") f.executor = { isGM: false };
    await teleportTokenToRegion(f.token, f.region, f.user, f);
    expect(f.target.pullUsers).not.toHaveBeenCalled();
  });

  it("does not change the view when the local mover has switched away", async () => {
    const f = fixture(); f.canvas.level.id = "elsewhere";
    await teleportTokenToRegion(f.token, f.region, f.user, { ...f, panToToken: true });
    expect(f.scene.view).not.toHaveBeenCalled(); expect(f.canvas.animatePan).not.toHaveBeenCalled();
  });

  it("propagates native placement failure without legacy fallback or view changes", async () => {
    const f = fixture(); const error = Error("Region is empty"); f.teleport.mockRejectedValue(error);
    const legacy = vi.fn();
    await expect(teleportTokenToRegion(f.token, f.region, f.user, { ...f, getDestination: legacy })).rejects.toBe(error);
    expect(f.token.update).not.toHaveBeenCalled(); expect(f.token.delete).not.toHaveBeenCalled();
    expect(f.scene.view).not.toHaveBeenCalled(); expect(legacy).not.toHaveBeenCalled();
    expect(f.logger.error).toHaveBeenCalledWith("Native teleport failed.", error, expect.objectContaining({ originToken: f.token.uuid, destinationRegion: f.region.uuid, destinationLevel: "upper" }));
  });

  it("reports view failure as a completed teleport rather than inviting a duplicate move", async () => {
    const f = fixture(); f.scene.view.mockRejectedValue(Error("Canvas failed"));
    await expect(teleportTokenToRegion(f.token, f.region, f.user, f)).resolves.toMatchObject({ destinationToken: f.moved });
    expect(f.teleport).toHaveBeenCalledTimes(1);
    expect(f.logger.error).toHaveBeenCalledWith(expect.stringContaining("view"), expect.any(Error), expect.objectContaining({ teleportCompleted: true }));
  });

  it("rejects an unavailable native API rather than attempting legacy movement on v14", async () => {
    const f = fixture(); delete f.region.teleportToken;
    await expect(teleportTokenToRegion(f.token, f.region, f.user, f)).rejects.toThrow("Native Region teleportation is unavailable");
    expect(f.token.update).not.toHaveBeenCalled();
  });

  it("recognizes release generation without a version string", async () => {
    const f = fixture(); vi.stubGlobal("game", { release: { generation: 14 } });
    await teleportTokenToRegion(f.token, f.region, f.user, f);
    expect(f.teleport).toHaveBeenCalledTimes(1);
  });

  it.each(["12.331", "13.350"])("keeps %s on the existing transport even when Region.teleportToken exists", async (version) => {
    const f = fixture(); vi.stubGlobal("game", { version });
    f.region.object = {}; f.token.object = { animationContexts: new Map() };
    const destination = { x: 50, y: 60, elevation: 25 };
    await teleportTokenToRegion(f.token, f.region, f.user, { getDestination: () => destination });
    expect(f.token.update).toHaveBeenCalledWith(destination, { teleport: true, forced: true });
    expect(f.teleport).not.toHaveBeenCalled(); expect(f.region.clone).not.toHaveBeenCalled();
  });
});

describe("native destination Level selection", () => {
  it("uses the Region's unique Level rather than guessing from elevation", () => {
    const f = fixture(); expect(resolveDestinationLevel(f.token, f.region)).toBe("upper");
  });
  it.each([["ground", "upper"], []])("retains current Level when a same-scene destination spans it (%j)", (...levels) => {
    const f = fixture({ regionLevels: levels }); expect(resolveDestinationLevel(f.token, f.region)).toBe("ground");
  });
  it("rejects ambiguous cross-scene destinations before invoking core", async () => {
    const f = fixture({ crossScene: true, regionLevels: [] });
    await expect(teleportTokenToRegion(f.token, f.region, f.user, f)).rejects.toThrow("Assign the destination Region to one Level");
    expect(f.teleport).not.toHaveBeenCalled();
  });
  it("uses the only scene Level for an all-Levels destination", () => {
    const f = fixture({ crossScene: true, regionLevels: [] }); f.target.levels = new Map([["only", {}]]);
    expect(resolveDestinationLevel(f.token, f.region)).toBe("only");
  });
  it("rejects a missing authored Level", () => {
    const f = fixture({ regionLevels: ["missing"] });
    expect(() => resolveDestinationLevel(f.token, f.region)).toThrow("missing destination Level");
  });
});

describe("native teleport completion and duplicate events", () => {
  it("coalesces concurrent requests for one token and releases the lock after completion", async () => {
    const f = fixture(); let release;
    f.teleport.mockImplementationOnce(() => new Promise(resolve => { release = resolve; }));
    const first = teleportTokenToRegion(f.token, f.region, f.user, f);
    const second = teleportTokenToRegion(f.token, f.region, f.user, f);
    await Promise.resolve(); release(f.moved);
    expect(await first).toEqual(await second); expect(f.teleport).toHaveBeenCalledTimes(1);
    await teleportTokenToRegion(f.token, f.region, f.user, f);
    expect(f.teleport).toHaveBeenCalledTimes(2);
  });
  it("does not report an unperformed native Level change as success", async () => {
    const f = fixture(); f.moved.level = "ground";
    await expect(teleportTokenToRegion(f.token, f.region, f.user, f)).rejects.toThrow("did not establish");
    expect(f.scene.view).not.toHaveBeenCalled();
  });
});
