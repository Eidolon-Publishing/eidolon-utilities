import { expect, test } from "playwright/test";
import { seedCriteriaHarness } from "./helpers/seed-harness.mjs";
import { assertFoundrySession } from "./helpers/session-assertions.mjs";

test("Cinematic API plays a tracked scene cinematic and records seen state", async ({ page }) => {
  await assertFoundrySession(page, { role: "gm", isGM: true });
  const { sceneId, tileId } = await seedCriteriaHarness(page);

  const result = await page.evaluate(async ({ sceneId, tileId }) => {
    const moduleId = "eidolon-utilities";
    const scene = game.scenes?.get(sceneId) ?? null;
    const api = game.modules?.get(moduleId)?.api?.cinematic;
    if (!scene || !api) return { status: "missing-runtime" };

    const original = foundry.utils.deepClone(scene.getFlag(moduleId, "cinematic"));
    const cinematicName = "e2e-runtime";

    try {
      const selector = `id:${tileId}`;
      await scene.setFlag(moduleId, "cinematic", {
        version: 5,
        cinematics: {
          [cinematicName]: {
            tracking: true,
            setup: {
              [selector]: {
                alpha: 0.85
              }
            },
            landing: {
              [selector]: {
                alpha: 1
              }
            },
            entry: "main",
            segments: {
              main: {
                timeline: []
              }
            }
          }
        }
      });

      await api.reset(sceneId, cinematicName);
      const before = api.getSeenStatus(sceneId, cinematicName)
        .find((entry) => entry.userId === game.user.id)?.seen ?? null;

      await api.play(sceneId, cinematicName);
      const after = api.getSeenStatus(sceneId, cinematicName)
        .find((entry) => entry.userId === game.user.id)?.seen ?? null;

      await api.reset(sceneId, cinematicName);
      const afterReset = api.getSeenStatus(sceneId, cinematicName)
        .find((entry) => entry.userId === game.user.id)?.seen ?? null;

      return {
        status: "ok",
        has: api.has(sceneId, cinematicName),
        names: api.list(sceneId),
        before,
        after,
        afterReset
      };
    } finally {
      if (original === undefined) {
        await scene.unsetFlag(moduleId, "cinematic");
      } else {
        await scene.setFlag(moduleId, "cinematic", original);
      }
    }
  }, { sceneId, tileId });

  expect(result.status).toBe("ok");
  expect(result.has).toBe(true);
  expect(result.names).toContain("e2e-runtime");
  expect(result.before).toBe(false);
  expect(result.after).toBe(true);
  expect(result.afterReset).toBe(false);
});

test("Door links API applies and reverts linked wall restrictions", async ({ page }) => {
  await assertFoundrySession(page, { role: "gm", isGM: true });
  const { sceneId } = await seedCriteriaHarness(page);

  const result = await page.evaluate(async ({ sceneId }) => {
    const moduleId = "eidolon-utilities";
    const scene = game.scenes?.get(sceneId) ?? null;
    const api = game.modules?.get(moduleId)?.api?.doorLinks;
    if (!scene || !api) return { status: "missing-runtime" };

    const createdIds = [];

    try {
      const [linkedWall] = await scene.createEmbeddedDocuments("Wall", [{
        c: [800, 800, 1000, 800],
        light: 20,
        move: 20,
        sight: 20,
        sound: 20,
        flags: {
          [moduleId]: {
            "door-link-default": {
              light: 20,
              move: 20,
              sight: 20,
              sound: 20
            }
          }
        }
      }]);
      createdIds.push(linkedWall.id);

      const [doorWall] = await scene.createEmbeddedDocuments("Wall", [{
        c: [800, 700, 1000, 700],
        door: 1,
        ds: 0,
        light: 20,
        move: 20,
        sight: 20,
        sound: 20,
        flags: {
          [moduleId]: {
            "door-links": {
              passthru: [linkedWall.id]
            }
          }
        }
      }]);
      createdIds.push(doorWall.id);

      await api.triggerDoor(doorWall, 1);
      const opened = scene.walls.get(linkedWall.id)?.toObject();

      await api.triggerDoor(doorWall, 0);
      const closed = scene.walls.get(linkedWall.id)?.toObject();

      return {
        status: "ok",
        behaviorNames: Array.from(api.getAllBehaviors?.().keys?.() ?? []),
        opened: {
          light: opened?.light,
          move: opened?.move,
          sight: opened?.sight,
          sound: opened?.sound
        },
        closed: {
          light: closed?.light,
          move: closed?.move,
          sight: closed?.sight,
          sound: closed?.sound
        }
      };
    } finally {
      if (createdIds.length > 0) {
        await scene.deleteEmbeddedDocuments("Wall", createdIds);
      }
    }
  }, { sceneId });

  expect(result.status).toBe("ok");
  expect(result.behaviorNames).toContain("passthru");
  expect(result.opened).toEqual({ light: 20, move: 0, sight: 20, sound: 20 });
  expect(result.closed).toEqual({ light: 20, move: 20, sight: 20, sound: 20 });
});

test("Token occluder API reports live active canvas walls", async ({ page }) => {
  await assertFoundrySession(page, { role: "gm", isGM: true });
  const { sceneId } = await seedCriteriaHarness(page);

  const result = await page.evaluate(async ({ sceneId }) => {
    const moduleId = "eidolon-utilities";
    const scene = game.scenes?.get(sceneId) ?? null;
    const api = game.modules?.get(moduleId)?.api?.tokenOccluders;
    if (!scene || !api) return { status: "missing-runtime" };
    if (!canvas?.ready || canvas.scene?.id !== sceneId) return { status: "canvas-not-ready" };

    let wallId = null;

    try {
      const [wall] = await scene.createEmbeddedDocuments("Wall", [{
        c: [1200, 700, 1200, 1000],
        move: 20,
        sight: 20,
        light: 20,
        sound: 20,
        flags: {
          [moduleId]: {
            tokenOccluder: {
              enabled: true,
              gateByLinkedDoors: false
            }
          }
        }
      }]);
      wallId = wall.id;

      api.refresh();
      const enabledState = api.getDebugState();
      const wallObject = canvas.walls?.placeables?.find((entry) => entry.document?.id === wallId) ?? null;
      const intersection = api.inspectWallIntersection(
        wallObject,
        { x: 1000, y: 850 },
        { x: 1400, y: 850 }
      );

      await wall.update({
        [`flags.${moduleId}.tokenOccluder.enabled`]: false
      });
      api.refresh();
      const disabledState = api.getDebugState();

      return {
        status: "ok",
        wallId,
        activeWhenEnabled: enabledState.activeWallIds?.includes(wallId) ?? false,
        activeWhenDisabled: disabledState.activeWallIds?.includes(wallId) ?? false,
        intersection
      };
    } finally {
      if (wallId) {
        await scene.deleteEmbeddedDocuments("Wall", [wallId]);
      }
      api.refresh();
    }
  }, { sceneId });

  expect(result.status).toBe("ok");
  expect(result.activeWhenEnabled).toBe(true);
  expect(result.activeWhenDisabled).toBe(false);
  expect(result.intersection?.blocks).toBe(true);
});

test("Soft vision API applies the registered vision mode to a controlled token", async ({ page }) => {
  await assertFoundrySession(page, { role: "gm", isGM: true });
  const { sceneId } = await seedCriteriaHarness(page);

  const result = await page.evaluate(async ({ sceneId }) => {
    const moduleId = "eidolon-utilities";
    const scene = game.scenes?.get(sceneId) ?? null;
    const api = game.modules?.get(moduleId)?.api?.softVision;
    if (!scene || !api) return { status: "missing-runtime" };
    if (!canvas?.ready || canvas.scene?.id !== sceneId) return { status: "canvas-not-ready" };

    const visionModeId = api.VISION_MODE_ID;
    let tokenId = null;

    try {
      const [token] = await scene.createEmbeddedDocuments("Token", [{
        name: "E2E Soft Vision Token",
        x: 1400,
        y: 1200,
        width: 1,
        height: 1,
        disposition: 0,
        texture: {
          src: "icons/svg/mystery-man.svg"
        },
        sight: {
          enabled: true,
          range: 60,
          visionMode: "basic"
        }
      }]);
      tokenId = token.id;

      const tokenObject = canvas.tokens?.placeables?.find((entry) => entry.document?.id === tokenId) ?? token.object;
      canvas.tokens?.releaseAll?.();
      tokenObject?.control?.({ releaseOthers: true });

      await api.applyToControlled();
      const updated = scene.tokens.get(tokenId);
      const visionMode = foundry.utils.getProperty(updated, "sight.visionMode");

      return {
        status: "ok",
        visionModeId,
        registered: Boolean(CONFIG.Canvas.visionModes?.[visionModeId]),
        controlledIds: canvas.tokens?.controlled?.map((entry) => entry.document?.id) ?? [],
        visionMode
      };
    } finally {
      canvas.tokens?.releaseAll?.();
      if (tokenId) {
        await scene.deleteEmbeddedDocuments("Token", [tokenId]);
      }
    }
  }, { sceneId });

  expect(result.status).toBe("ok");
  expect(result.registered).toBe(true);
  expect(result.controlledIds).toHaveLength(1);
  expect(result.visionMode).toBe(result.visionModeId);
});
