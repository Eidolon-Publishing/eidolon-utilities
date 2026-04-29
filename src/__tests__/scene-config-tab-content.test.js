import { describe, expect, it, vi } from "vitest";
import {
  invokeSceneConfigTabCleanup,
  renderSceneConfigTabContent
} from "../../scripts/common/ui/scene-config-tab-content.js";

describe("scene config tab content renderer", () => {
  it("runs registered cleanups and reports cleanup failures", () => {
    const symbol = Symbol("cleanup");
    const cleanup = vi.fn();
    const log = vi.fn();
    const app = {
      [symbol]: [
        cleanup,
        () => {
          throw new Error("boom");
        }
      ]
    };

    invokeSceneConfigTabCleanup(app, symbol, log);

    expect(cleanup).toHaveBeenCalledOnce();
    expect(log).toHaveBeenCalledWith("Cleanup failed", { message: "boom" });
    expect(app[symbol]).toEqual([]);
  });

  it("renders content context and registers returned cleanup", () => {
    const symbol = Symbol("cleanup");
    const cleanup = vi.fn();
    const renderContent = vi.fn(() => cleanup);
    const onAfterRender = vi.fn();
    const visibility = {
      ensureTabVisible: vi.fn(),
      scheduleEnsureTabVisible: vi.fn()
    };
    const app = {};
    const scene = { id: "scene-a" };
    const tab = {};
    const tabButton = {};

    renderSceneConfigTabContent({
      app,
      scene,
      tab,
      tabButton,
      cleanupSymbol: symbol,
      config: {
        renderContent,
        onAfterRender,
        log: vi.fn()
      },
      visibility
    });

    const context = renderContent.mock.calls[0][0];
    expect(context).toMatchObject({ app, scene, tab, tabButton });
    expect(context.ensureTabVisible).toBe(visibility.ensureTabVisible);
    expect(app[symbol]).toEqual([cleanup]);
    expect(onAfterRender).toHaveBeenCalledWith(context);
  });
});
