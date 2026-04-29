import { expect, test } from "playwright/test";
import { assertFoundrySession } from "./helpers/session-assertions.mjs";

test("Module registers expected public API surfaces", async ({ page }) => {
  await assertFoundrySession(page, { role: "gm", isGM: true });

  const result = await page.evaluate(() => {
    const mod = game.modules?.get("eidolon-utilities");
    const api = mod?.api ?? null;
    if (!mod) return { status: "missing-module" };
    if (!api) return { status: "missing-api" };

    const checks = {
      criteriaApplyState: typeof api.criteria?.applyState === "function",
      criteriaSwitcher: typeof api.criteria?.openCriteriaSwitcher === "function",
      tweenTimeline: typeof api.tween?.Timeline === "function",
      cinematicPlay: typeof api.cinematic?.play === "function",
      canvasPopupClass: typeof api.canvasPopup?.CanvasPopup === "function",
      pickerOpen: typeof api.picker?.open === "function",
      pickerHighlight: typeof api.picker?.highlight?.add === "function",
      tileInteractionRefresh: typeof api.tileInteractions?.refresh === "function",
      tokenOccluderEvaluate: typeof api.tokenOccluders?.evaluateToken === "function",
      doorLinkRegistration: typeof api.doorLinks?.registerBehavior === "function",
      doorLinkTrigger: typeof api.doorLinks?.triggerDoor === "function",
      softVisionApply: typeof api.softVision?.applyToControlled === "function"
    };

    return {
      status: "ok",
      active: Boolean(mod.active),
      missing: Object.entries(checks)
        .filter(([, ok]) => !ok)
        .map(([key]) => key)
    };
  });

  expect(result.status).toBe("ok");
  expect(result.active).toBe(true);
  expect(result.missing).toEqual([]);
});
