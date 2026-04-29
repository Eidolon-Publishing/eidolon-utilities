export function invokeSceneConfigTabCleanup(app, symbol, log) {
  if (!app) return;
  const stack = app?.[symbol];
  if (!Array.isArray(stack)) return;

  while (stack.length > 0) {
    const cleanup = stack.pop();
    if (typeof cleanup !== "function") continue;
    try {
      cleanup();
    } catch (error) {
      log("Cleanup failed", { message: error?.message ?? String(error) });
    }
  }
}

export function createSceneConfigTabVisibilityController({ tab, tabButton }) {
  const ensureTabVisible = () => {
    const isActive =
      tabButton.classList?.contains("active") || tab.classList.contains("active");
    if (!isActive) return;

    tabButton.classList?.add("active");
    tab.classList.add("active");
    tab.removeAttribute("hidden");
    tab.removeAttribute("aria-hidden");
    if (tab.style.display === "none") {
      tab.style.display = "";
    }
  };

  return {
    ensureTabVisible,
    scheduleEnsureTabVisible: () => {
      ensureTabVisible();
      requestAnimationFrame(ensureTabVisible);
    }
  };
}

export function renderSceneConfigTabContent({
  app,
  scene,
  tab,
  tabButton,
  cleanupSymbol,
  config,
  visibility
}) {
  const { renderContent, onAfterRender, log } = config;

  invokeSceneConfigTabCleanup(app, cleanupSymbol, log);

  const context = {
    app,
    scene,
    tab,
    tabButton,
    ensureTabVisible: visibility.ensureTabVisible,
    scheduleEnsureTabVisible: visibility.scheduleEnsureTabVisible
  };
  const cleanup = renderContent(context);

  if (typeof cleanup === "function") {
    registerSceneConfigTabCleanup(app, cleanupSymbol, cleanup);
  }

  onAfterRender?.(context);
}

function registerSceneConfigTabCleanup(app, symbol, cleanup) {
  if (!app || typeof cleanup !== "function") return;
  const existing = app?.[symbol];
  if (!Array.isArray(existing)) {
    app[symbol] = [];
  }
  app[symbol].push(cleanup);
}
