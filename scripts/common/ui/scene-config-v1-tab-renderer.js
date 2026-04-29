import { setActiveTab } from "./foundry-compat.js";
import { findFooterElement } from "./scene-config-footer.js";
import { setSceneConfigButtonContent } from "./scene-config-tab-button-view.js";

export function resolveSceneConfigV1Mount(app, root) {
  const navSelectors = [
    "nav.sheet-tabs[data-group]",
    "nav.tabs[data-group]",
    "nav.sheet-tabs",
    "nav.tabs"
  ];
  const nav = navSelectors
    .map((selector) => root.querySelector(selector))
    .find((element) => element instanceof HTMLElement);

  const bodyCandidates = [
    root.querySelector(".tab[data-tab]")?.parentElement,
    root.querySelector(".sheet-body"),
    nav?.parentElement?.querySelector?.(":scope > .sheet-body"),
    nav?.parentElement
  ];
  const body = bodyCandidates.find((candidate) => candidate instanceof HTMLElement);
  const groupName =
    nav?.dataset?.group ??
    nav?.querySelector?.("a[data-group]")?.dataset?.group ??
    nav?.querySelector?.("[data-group]")?.dataset?.group ??
    body?.querySelector?.(".tab[data-group]")?.dataset?.group ??
    app._tabs?.[0]?._group ??
    null;

  return { nav, body, groupName };
}

export function ensureSceneConfigV1Button({
  app,
  nav,
  scene,
  tabId,
  tabIcon,
  groupName,
  label,
  onButtonCreate,
  log,
  isV2
}) {
  let tabButton = nav.querySelector(`[data-tab="${tabId}"]`);
  if (!tabButton) {
    tabButton = document.createElement("a");
    tabButton.dataset.action = "tab";
    if (groupName) tabButton.dataset.group = groupName;
    tabButton.dataset.tab = tabId;
    const referenceTab = nav.querySelector("a[data-tab]");
    if (referenceTab?.classList?.contains("item")) {
      tabButton.classList.add("item");
    }
    nav.appendChild(tabButton);
    onButtonCreate?.({ app, button: tabButton, nav, scene });
    log("Created tab button", { tabId, group: groupName });
  }

  setSceneConfigButtonContent(tabButton, label, {
    tabIcon,
    v2: isV2
  });
  return tabButton;
}

export function ensureSceneConfigV1Panel({
  app,
  body,
  scene,
  tabId,
  groupName,
  onTabCreate,
  log
}) {
  let tab = body.querySelector(`.tab[data-tab="${tabId}"]`);
  let isNewTab = false;
  if (!tab) {
    isNewTab = true;
    tab = document.createElement("div");
    tab.classList.add("tab");
    tab.dataset.tab = tabId;
    if (groupName) tab.dataset.group = groupName;
    const footer = findFooterElement(body);
    body.insertBefore(tab, footer ?? null);
    onTabCreate?.({ app, tab, body, scene });
    log("Created tab container", { tabId, group: groupName });
  }
  return { tab, isNewTab };
}

export function syncSceneConfigV1InitialState({ app, nav, body, tabId, tabButton, tab }) {
  const isActiveInitial =
    app._eidolonActiveTab === tabId ||
    tabButton.classList?.contains("active") ||
    tab.classList.contains("active");

  if (isActiveInitial) {
    nav.querySelectorAll("[data-tab].active").forEach((button) => {
      if (button !== tabButton) button.classList.remove("active");
    });
    body.querySelectorAll(".tab[data-tab].active").forEach((panel) => {
      if (panel !== tab) {
        panel.classList.remove("active");
        panel.setAttribute("hidden", "true");
      }
    });
    tabButton.classList.add("active");
    tab.classList.add("active");
    tab.removeAttribute("hidden");
    return;
  }

  tabButton.classList.remove("active");
  tab.classList.remove("active");
  tab.setAttribute("hidden", "true");
}

export function bindSceneConfigV1TabActivation({ app, nav, tabId, tabButton, groupName, visibility }) {
  if (!tabButton.dataset.eidolonEnsureSceneTabVisibility) {
    tabButton.addEventListener("click", () => {
      app._eidolonActiveTab = tabId;
      setActiveTab(app, tabId, groupName);
      requestAnimationFrame(visibility.ensureTabVisible);
    });
    tabButton.dataset.eidolonEnsureSceneTabVisibility = "true";
  }

  const navWatchAttr = `data-eidolon-nav-watched-${tabId}`;
  if (!nav.hasAttribute(navWatchAttr)) {
    nav.addEventListener("click", (event) => {
      const clicked = event.target.closest("[data-tab]");
      if (clicked && clicked.dataset.tab !== tabId) {
        delete app._eidolonActiveTab;
      }
    });
    nav.setAttribute(navWatchAttr, "true");
  }
}
