import { isAppV2 } from "./foundry-compat.js";

const V13_PATCHED_SYMBOL = Symbol.for("eidolon.sceneConfig.v13PatchedTabs");

export function patchV13SceneConfigTabs({
  tabId,
  tabIcon,
  moduleId,
  renderLabel,
  log = () => {}
}) {
  const SceneConfigClass =
    globalThis.foundry?.applications?.sheets?.SceneConfig ?? globalThis.CONFIG?.Scene?.sheetClass;
  if (!SceneConfigClass) return;
  if (!isAppV2({ changeTab: SceneConfigClass.prototype?.changeTab })) return;

  const patchedSet = SceneConfigClass[V13_PATCHED_SYMBOL] ?? new Set();
  if (patchedSet.has(tabId)) return;
  patchedSet.add(tabId);
  SceneConfigClass[V13_PATCHED_SYMBOL] = patchedSet;

  const sheetGroup = SceneConfigClass.TABS?.sheet;
  if (sheetGroup && Array.isArray(sheetGroup.tabs)) {
    if (!sheetGroup.tabs.some((tab) => tab.id === tabId)) {
      const initialLabel = renderLabel({ app: null, scene: null }) ?? tabId;
      sheetGroup.tabs.push({
        id: tabId,
        icon: tabIcon,
        label: initialLabel
      });
    }
  }

  if (SceneConfigClass.PARTS && !SceneConfigClass.PARTS[tabId]) {
    SceneConfigClass.PARTS[tabId] = {
      template: `modules/${moduleId}/templates/scene-config-tab-mount.hbs`,
      scrollable: [`.tab[data-tab="${tabId}"]`]
    };
  }

  log("Patched v13 SceneConfig TABS/PARTS", { tabId });
}
