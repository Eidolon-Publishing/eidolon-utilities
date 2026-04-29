import { expect, test } from "playwright/test";
import { seedCriteriaHarness } from "./helpers/seed-harness.mjs";
import { assertFoundrySession } from "./helpers/session-assertions.mjs";

test("Picker API resolves and highlights a live canvas placeable", async ({ page }) => {
  await assertFoundrySession(page, { role: "gm", isGM: true });
  const { sceneId, tileId } = await seedCriteriaHarness(page);

  const result = await page.evaluate(({ sceneId, tileId }) => {
    const moduleId = "eidolon-utilities";
    const api = game.modules?.get(moduleId)?.api?.picker;
    if (!api) return { status: "missing-api" };
    if (!canvas?.ready || canvas.scene?.id !== sceneId) return { status: "canvas-not-ready" };

    api.highlight?.clearAll?.();

    const scene = game.scenes?.get(sceneId) ?? canvas.scene;
    const selector = api.buildSelector?.({ type: "id", value: tileId });
    const resolved = api.resolveSelector?.(selector, scene);
    const entry = resolved?.placeables?.[0] ?? null;
    const placeable = entry?.placeable ?? null;
    const debugLayer = canvas.controls?.debug ?? null;
    const initialDebugChildren = debugLayer?.children?.length ?? 0;
    const initialPlaceableChildren = placeable?.children?.length ?? 0;

    const added = api.highlight?.add?.(placeable, {
      mode: "selected",
      color: 0x33ccff,
      alpha: 0.35,
      pulse: false
    });
    const hasAfterAdd = api.highlight?.has?.(placeable);
    const debugChildrenAfterAdd = debugLayer?.children?.length ?? 0;
    const placeableChildrenAfterAdd = placeable?.children?.length ?? 0;

    api.highlight?.remove?.(placeable);
    const hasAfterRemove = api.highlight?.has?.(placeable);
    const debugChildrenAfterRemove = debugLayer?.children?.length ?? 0;
    const placeableChildrenAfterRemove = placeable?.children?.length ?? 0;

    return {
      status: "ok",
      selector,
      resolvedKind: resolved?.kind ?? null,
      documentIds: resolved?.documents?.map((doc) => doc.id) ?? [],
      placeableId: placeable?.document?.id ?? null,
      added: Boolean(added),
      hasAfterAdd: Boolean(hasAfterAdd),
      hasAfterRemove: Boolean(hasAfterRemove),
      debugChildrenDelta: debugChildrenAfterAdd - initialDebugChildren,
      debugChildrenRestored: debugChildrenAfterRemove === initialDebugChildren,
      placeableChildrenDelta: placeableChildrenAfterAdd - initialPlaceableChildren,
      placeableChildrenRestored: placeableChildrenAfterRemove === initialPlaceableChildren
    };
  }, { sceneId, tileId });

  expect(result.status).toBe("ok");
  expect(result.selector).toBe(`id:${tileId}`);
  expect(result.resolvedKind).toBe("placeable");
  expect(result.documentIds).toEqual([tileId]);
  expect(result.placeableId).toBe(tileId);
  expect(result.added).toBe(true);
  expect(result.hasAfterAdd).toBe(true);
  expect(result.hasAfterRemove).toBe(false);
  expect(result.debugChildrenDelta).toBe(1);
  expect(result.debugChildrenRestored).toBe(true);
  expect(result.placeableChildrenDelta).toBe(1);
  expect(result.placeableChildrenRestored).toBe(true);
});
