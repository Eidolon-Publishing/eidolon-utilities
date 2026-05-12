import { describe, expect, it, vi } from "vitest";
import { teleportTokenToRegion } from "../../scripts/directional-teleport/controllers/token-teleport-controller.js";

describe("directional teleport token controller", () => {
  it("updates the origin token for same-scene teleports", async () => {
    const scene = { id: "scene-a" };
    const destination = { x: 10, y: 20, elevation: 3 };
    const originToken = {
      id: "token-a",
      parent: scene,
      object: { animationContexts: new Map() },
      update: vi.fn(() => Promise.resolve())
    };
    const destinationRegion = {
      parent: scene,
      object: { id: "region-object" }
    };

    await expect(teleportTokenToRegion(originToken, destinationRegion, { isSelf: true }, {
      getDestination: vi.fn(() => destination)
    })).resolves.toEqual({
      destinationToken: originToken,
      destination,
      crossScene: false
    });

    expect(originToken.update).toHaveBeenCalledWith(destination, {
      teleport: true,
      forced: true
    });
  });

  it("optionally pans to the destination token without changing zoom", async () => {
    const scene = { id: "scene-a", grid: { size: 100 } };
    const destination = { x: 200, y: 300, elevation: 3 };
    const canvas = { animatePan: vi.fn(() => Promise.resolve()) };
    const originToken = {
      id: "token-a",
      parent: scene,
      width: 1,
      height: 1,
      object: { animationContexts: new Map() },
      update: vi.fn(() => Promise.resolve())
    };
    const destinationRegion = {
      parent: scene,
      object: { id: "region-object" }
    };

    await teleportTokenToRegion(originToken, destinationRegion, { isSelf: true }, {
      getDestination: vi.fn(() => destination),
      panToToken: true,
      canvas
    });

    expect(canvas.animatePan).toHaveBeenCalledWith({
      x: 250,
      y: 350
    });
  });

  it("creates a destination token, updates combatants, deletes origin, and views destination scene", async () => {
    const originScene = { id: "scene-a", isView: true };
    const destinationScene = {
      id: "scene-b",
      tokens: { has: vi.fn(() => false) },
      view: vi.fn(() => Promise.resolve())
    };
    const destination = { x: 10, y: 20, elevation: 3 };
    const originToken = {
      id: "token-a",
      parent: originScene,
      object: { animationContexts: new Map() },
      toObject: vi.fn(() => ({ _id: "token-a", name: "Token" })),
      delete: vi.fn(() => Promise.resolve())
    };
    const draftObject = {
      animationContexts: new Map(),
      destroy: vi.fn()
    };
    const draftToken = {
      id: null,
      object: draftObject,
      updateSource: vi.fn(),
      toObject: vi.fn(() => ({}))
    };
    const createdToken = { id: "token-a-created" };
    const TokenDocumentImplementation = {
      fromSource: vi.fn(() => draftToken),
      create: vi.fn(() => Promise.resolve(createdToken))
    };
    const combat = {
      combatants: [
        { id: "combatant-a", sceneId: "scene-a", tokenId: "token-a" },
        { id: "combatant-b", sceneId: "scene-a", tokenId: "other" }
      ],
      updateEmbeddedDocuments: vi.fn(() => Promise.resolve())
    };

    await expect(teleportTokenToRegion(originToken, { parent: destinationScene, object: {} }, { isSelf: true }, {
      getDestination: vi.fn(() => destination),
      TokenDocumentImplementation,
      combats: [combat]
    })).resolves.toEqual({
      destinationToken: createdToken,
      destination,
      crossScene: true
    });

    expect(TokenDocumentImplementation.fromSource).toHaveBeenCalledWith(
      { name: "Token" },
      { parent: destinationScene }
    );
    expect(draftToken.updateSource).toHaveBeenCalledWith(destination);
    expect(TokenDocumentImplementation.create).toHaveBeenCalledWith(draftToken, {
      parent: destinationScene,
      keepId: true
    });
    expect(combat.updateEmbeddedDocuments).toHaveBeenCalledWith("Combatant", [
      {
        _id: "combatant-a",
        sceneId: "scene-b",
        tokenId: "token-a-created"
      }
    ]);
    expect(originToken.delete).toHaveBeenCalled();
    expect(destinationScene.view).toHaveBeenCalled();
    expect(draftObject.destroy).toHaveBeenCalledWith({ children: true });
  });

  it("pulls a remote user to the destination scene when they were viewing the origin scene", async () => {
    const originScene = { id: "scene-a", isView: false };
    const destinationScene = {
      id: "scene-b",
      tokens: { has: () => true }
    };
    const originToken = {
      id: "token-a",
      parent: originScene,
      object: { animationContexts: new Map() },
      toObject: () => ({ _id: "token-a" }),
      delete: vi.fn(() => Promise.resolve())
    };
    const draftToken = {
      id: null,
      object: { animationContexts: new Map(), destroy: vi.fn() },
      updateSource: vi.fn(),
      toObject: vi.fn(() => ({ _id: "token-a" }))
    };
    const socket = { emit: vi.fn(() => Promise.resolve()) };

    await teleportTokenToRegion(originToken, { parent: destinationScene, object: {} }, {
      id: "user-a",
      isSelf: false,
      viewedScene: "scene-a"
    }, {
      getDestination: () => ({ x: 0, y: 0, elevation: 0 }),
      TokenDocumentImplementation: {
        fromSource: () => draftToken,
        create: () => Promise.resolve({ id: "token-a" })
      },
      combats: [],
      socket
    });

    expect(socket.emit).toHaveBeenCalledWith("pullToScene", "scene-b", "user-a");
  });
});
