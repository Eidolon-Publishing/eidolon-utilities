import { isAppV2 } from "./foundry-compat.js";
import { setSceneConfigButtonContent } from "./scene-config-tab-button-view.js";
import {
  createSceneConfigTabVisibilityController,
  renderSceneConfigTabContent
} from "./scene-config-tab-content.js";
import {
  bindSceneConfigV1TabActivation,
  ensureSceneConfigV1Button,
  ensureSceneConfigV1Panel,
  resolveSceneConfigV1Mount,
  syncSceneConfigV1InitialState
} from "./scene-config-v1-tab-renderer.js";

export { findFooterElement } from "./scene-config-footer.js";
export { invokeSceneConfigTabCleanup } from "./scene-config-tab-content.js";

export function renderSceneConfigTab({ app, root, scene, cleanupSymbol, config }) {
  if (isAppV2(app)) {
    renderSceneConfigTabV2({ app, root, scene, cleanupSymbol, config });
  } else {
    renderSceneConfigTabV1({ app, root, scene, cleanupSymbol, config });
  }
}

function renderSceneConfigTabV1({ app, root, scene, cleanupSymbol, config }) {
  const {
    tabId,
    tabIcon,
    renderLabel,
    renderContent,
    onButtonCreate,
    onTabCreate,
    onAfterRender,
    log
  } = config;
  const mount = resolveSceneConfigV1Mount(app, root);
  const { nav, body, groupName } = mount;

  if (!nav || !body) {
    log("Missing navigation elements", {
      tabId,
      hasNav: Boolean(nav),
      hasBody: Boolean(body)
    });
    return;
  }

  const tabButton = ensureSceneConfigV1Button({
    app,
    nav,
    scene,
    tabId,
    tabIcon,
    groupName,
    label: renderLabel({ app, scene }) ?? tabId,
    onButtonCreate,
    log,
    isV2: isAppV2(app)
  });
  const { tab, isNewTab } = ensureSceneConfigV1Panel({
    app,
    body,
    scene,
    tabId,
    groupName,
    onTabCreate,
    log
  });

  syncSceneConfigV1InitialState({ app, nav, body, tabId, tabButton, tab });
  const visibility = createSceneConfigTabVisibilityController({ tab, tabButton });
  bindSceneConfigV1TabActivation({ app, nav, tabId, tabButton, groupName, visibility });

  renderSceneConfigTabContent({
    app,
    scene,
    tab,
    tabButton,
    cleanupSymbol,
    config,
    visibility
  });

  if (isNewTab) app.setPosition?.({ height: "auto" });
}

function renderSceneConfigTabV2({ app, root, scene, cleanupSymbol, config }) {
  const { tabId, renderLabel, tabIcon, log } = config;
  const tab = root.querySelector(`.tab[data-tab="${tabId}"]`);
  const tabButton = root.querySelector(`nav [data-tab="${tabId}"]`);

  if (!tab || !tabButton) {
    log("v2 mount not found, falling back to v1 injection", { tabId });
    renderSceneConfigTabV1({ app, root, scene, cleanupSymbol, config });
    return;
  }

  setSceneConfigButtonContent(tabButton, renderLabel({ app, scene }) ?? tabId, {
    tabIcon,
    v2: true
  });

  const visibility = createSceneConfigTabVisibilityController({ tab, tabButton });
  renderSceneConfigTabContent({
    app,
    scene,
    tab,
    tabButton,
    cleanupSymbol,
    config,
    visibility
  });
}
