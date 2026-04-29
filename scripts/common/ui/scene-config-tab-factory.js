import { asHTMLElement } from "./foundry-compat.js";
import { patchV13SceneConfigTabs } from "./scene-config-v13-patcher.js";
import {
  invokeSceneConfigTabCleanup,
  renderSceneConfigTab
} from "./scene-config-tab-renderer.js";
import { createLogger } from "../observability/logger.js";

export { findFooterElement } from "./scene-config-tab-renderer.js";

/**
 * Create a SceneConfig tab factory that manages DOM injection and visibility hooks.
 * @param {object} options
 * @param {string} options.tabId Unique identifier for the tab.
 * @param {string|Function} [options.tabLabel] Label or callback returning label markup.
 * @param {(app: Application) => Scene|null} options.getScene Resolves the scene for the config.
 * @param {(app: Application, scene: Scene|null) => boolean} [options.isApplicable] Optional guard.
 * @param {(context: object) => (void|Function)} options.renderContent Renders the tab and returns optional cleanup.
 * @param {object} [options.logger] Optional logger with `log`, `group`, and `groupEnd` functions.
 * @param {Function} [options.onButtonCreate] Invoked when the tab button is created.
 * @param {Function} [options.onTabCreate] Invoked when the tab container is created.
 * @param {Function} [options.onAfterRender] Invoked after render completes.
 * @param {string} [options.debugNamespace="SceneConfigTab"] Label used in log output.
 * @param {string} [options.moduleId="eidolon-utilities"] Module ID for template paths.
 */
export function createSceneConfigTabFactory(options = {}) {
  const config = normalizeSceneConfigTabOptions(options);
  const {
    tabId,
    moduleId,
    tabIcon,
    renderLabel,
    resolveScene,
    canApply,
    cleanupSymbol,
    log,
    group,
    groupEnd
  } = config;

  function handleRender(app, html) {
    const scene = resolveScene(app);
    if (!canApply(app, scene)) {
      log("Skipped render", {
        tabId,
        reason: "inapplicable",
        constructor: app?.constructor?.name ?? null
      });
      return;
    }

    group("render", {
      tabId,
      sceneId: scene?.id ?? null,
      constructor: app?.constructor?.name ?? null
    });

    try {
      const root = asHTMLElement(html) ?? asHTMLElement(app.element);
      if (!root) {
        log("Missing root element", { tabId });
        return;
      }
      renderSceneConfigTab({ app, root, scene, cleanupSymbol, config });
    } finally {
      groupEnd();
    }
  }

  function handleClose(app) {
    invokeSceneConfigTabCleanup(app, cleanupSymbol, log);
  }

  function register() {
    Hooks.once("init", () => {
      patchV13SceneConfigTabs({
        tabId,
        tabIcon,
        moduleId,
        renderLabel,
        log
      });
    });
    Hooks.on("renderSceneConfig", handleRender);
    Hooks.on("closeSceneConfig", handleClose);
    return () => unregister();
  }

  function unregister() {
    Hooks.off("renderSceneConfig", handleRender);
    Hooks.off("closeSceneConfig", handleClose);
  }

  return { register, unregister };
}

function normalizeSceneConfigTabOptions(options = {}) {
  const {
    tabId,
    tabLabel,
    getScene,
    isApplicable,
    renderContent,
    debugNamespace = "SceneConfigTab",
    onButtonCreate,
    onTabCreate,
    onAfterRender,
    logger = {},
    moduleId = "eidolon-utilities",
    tabIcon = "fa-solid fa-puzzle-piece"
  } = options ?? {};

  if (!tabId) {
    throw new Error("createSceneConfigTabFactory requires a tabId.");
  }
  if (typeof renderContent !== "function") {
    throw new TypeError("createSceneConfigTabFactory requires a renderContent callback.");
  }

  return {
    tabId,
    tabIcon,
    moduleId,
    renderContent,
    onButtonCreate,
    onTabCreate,
    onAfterRender,
    cleanupSymbol: Symbol(`EIDOLON_SCENE_CONFIG_TAB_CLEANUP_${tabId}`),
    resolveScene: typeof getScene === "function" ? getScene : () => null,
    canApply: typeof isApplicable === "function" ? isApplicable : () => true,
    renderLabel:
      typeof tabLabel === "function"
        ? tabLabel
        : () => (typeof tabLabel === "string" ? tabLabel : tabId),
    ...normalizeSceneConfigLogger({ logger, debugNamespace })
  };
}

function normalizeSceneConfigLogger({ logger, debugNamespace }) {
  const fallbackLogger = createLogger(debugNamespace);
  const fallbackDebug = fallbackLogger.debug.bind(fallbackLogger);
  return {
    log:
      typeof logger.log === "function"
        ? logger.log.bind(logger)
        : typeof logger.debug === "function"
          ? logger.debug.bind(logger)
          : fallbackDebug,
    group:
      typeof logger.group === "function"
        ? logger.group.bind(logger)
        : typeof logger.debug === "function"
          ? logger.debug.bind(logger)
          : fallbackDebug,
    groupEnd:
      typeof logger.groupEnd === "function"
        ? logger.groupEnd.bind(logger)
        : () => {}
  };
}
