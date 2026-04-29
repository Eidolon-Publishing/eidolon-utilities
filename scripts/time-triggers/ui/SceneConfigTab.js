import TriggerFormApplication from "./TriggerFormApplication.js";
import {
  MODULE_ID
} from "../core/constants.js";
import { buildActionSummaryParts, executeTriggerAction, getActionLabel } from "../core/actions.js";
import { getTimeTriggers } from "../core/storage.js";
import { debugGroup, debugGroupEnd, debugLog } from "../core/debug.js";
import { getSceneFromApplication, hasSceneDocument, localize } from "../core/utils.js";
import { formatTriggerTimeForDisplay } from "../core/time-format.js";
import { buildTimeTriggerSceneTabContext } from "../core/scene-config-tab-context.js";
import {
  deleteSceneTimeTrigger,
  fireSceneTimeTrigger
} from "../controllers/scene-trigger-actions-controller.js";
import { onTimeFormatSettingChange } from "../core/settings.js";
import { createSceneConfigTabFactory } from "../../common/ui/scene-config-tab-factory.js";
import { createApplicationFactory } from "../../common/ui/application-factories.js";
import { createLogger } from "../../common/observability/logger.js";

const triggerFormFactory = createApplicationFactory(TriggerFormApplication);
const TIME_TRIGGER_SCENE_TEMPLATE = `modules/${MODULE_ID}/templates/time-trigger-scene-tab.html`;
const logger = createLogger("time-triggers.scene-config-tab");

const timeTriggerSceneConfigFactory = createSceneConfigTabFactory({
  tabId: "time-triggers",
  tabLabel: () => localize("EIDOLON.TimeTrigger.Tab", "Time Triggers"),
  getScene: getSceneFromApplication,
  isApplicable: isRecognizedSceneConfig,
  renderContent: ({ app, scene, tab }) => renderTimeTriggerTab(app, tab, scene),
  logger: {
    log: debugLog,
    group: debugGroup,
    groupEnd: debugGroupEnd
  }
});

export function registerSceneConfigHook() {
  debugLog("Registering SceneConfig render hook");
  return timeTriggerSceneConfigFactory.register();
}

function renderTimeTriggerTab(app, tabElement, scene) {
  if (!(tabElement instanceof HTMLElement)) return;
  const activeScene = hasSceneDocument(scene) ? scene : getSceneFromApplication(app);

  void renderTimeTriggersTabContent(app, tabElement, activeScene);

  const unsubscribe = onTimeFormatSettingChange(() => {
    void renderTimeTriggersTabContent(app, tabElement, activeScene);
  });

  return () => {
    if (typeof unsubscribe === "function") {
      try {
        unsubscribe();
      } catch (error) {
        logger.error("Failed to dispose scene config time format subscription.", error);
      }
    }
  };
}

async function renderTimeTriggersTabContent(app, tabElement, sceneOverride) {
  const scene = sceneOverride ?? getSceneFromApplication(app);
  debugGroup("renderTimeTriggersTabContent", { sceneId: scene?.id ?? null });
  try {
    if (!hasSceneDocument(scene)) {
      const unavailableLabel = localize(
        "EIDOLON.TimeTrigger.Unavailable",
        "Time triggers are unavailable for this configuration sheet."
      );
      tabElement.innerHTML = `<p class="notes">${unavailableLabel}</p>`;
      debugLog("Scene lacks document for time triggers", { sceneId: scene?.id ?? null });
      return;
    }

    const triggers = getTimeTriggers(scene);
    debugLog("Rendering time trigger list", {
      sceneId: scene.id,
      triggerCount: triggers.length
    });

    const emptyLabel = localize(
      "EIDOLON.TimeTrigger.TriggerListEmpty",
      "No time triggers configured for this scene."
    );
    const context = buildTimeTriggerSceneTabContext({
      scene,
      triggers,
      formatTime: formatTriggerTimeForDisplay,
      getActionLabel,
      buildActionSummaryParts
    });

    const templateRenderer =
      foundry?.applications?.handlebars?.renderTemplate ??
      (typeof renderTemplate === "function" ? renderTemplate : globalThis?.renderTemplate);
    if (typeof templateRenderer !== "function") {
      logger.error("renderTemplate is unavailable; cannot render scene tab.");
      tabElement.innerHTML = `<p class="notes">${emptyLabel}</p>`;
      return;
    }

    let renderedTemplate = "";
    try {
      renderedTemplate = await templateRenderer(TIME_TRIGGER_SCENE_TEMPLATE, context);
    } catch (error) {
      logger.error("Failed to render time trigger scene tab template.", error, { sceneId: scene.id });
      tabElement.innerHTML = `<p class="notes">${emptyLabel}</p>`;
      return;
    }

    tabElement.innerHTML = renderedTemplate;

    bindTimeTriggerTabEvents(app, tabElement, scene);
  } finally {
    debugGroupEnd();
  }
}

function bindTimeTriggerTabEvents(app, tabElement, sceneOverride) {
  const scene = sceneOverride ?? getSceneFromApplication(app);
  if (!hasSceneDocument(scene)) return;

  const addButton = tabElement.querySelector('[data-action="add-trigger"]');
  if (addButton) {
    addButton.addEventListener("click", () => {
      debugLog("Add trigger button clicked", { sceneId: scene.id });
      openTriggerForm(app, { scene });
    });
  }

  tabElement.querySelectorAll('[data-action="edit-trigger"]').forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      if (!Number.isInteger(index)) return;
      const triggers = getTimeTriggers(scene);
      const trigger = triggers[index];
      if (!trigger) return;
      debugLog("Edit trigger button clicked", { sceneId: scene.id, triggerId: trigger.id, index });
      openTriggerForm(app, { trigger, triggerIndex: index, scene });
    });
  });

  tabElement.querySelectorAll('[data-action="delete-trigger"]').forEach((button) => {
    button.addEventListener("click", async () => {
      const index = Number(button.dataset.index);
      const result = await deleteSceneTimeTrigger({ scene, index });
      if (result.changed) {
        await renderTimeTriggersTabContent(app, tabElement, scene);
      }
    });
  });

  tabElement.querySelectorAll('[data-action="fire-trigger"]').forEach((button) => {
    button.addEventListener("click", async () => {
      const index = Number(button.dataset.index);
      await fireSceneTimeTrigger({
        scene,
        index,
        isGM: game.user?.isGM ?? false,
        executeAction: executeTriggerAction
      });
    });
  });
}

function openTriggerForm(app, options = {}) {
  const providedScene = options.scene ?? null;
  const scene =
    providedScene && hasSceneDocument(providedScene)
      ? providedScene
      : getSceneFromApplication(app);
  if (!hasSceneDocument(scene)) {
    logger.warn("Unable to open trigger form because no scene document is available.");
    return;
  }
  debugLog("Opening trigger form", {
    sceneId: scene.id,
    triggerId: options.trigger?.id ?? null,
    index: Number.isInteger(options.triggerIndex) ? Number(options.triggerIndex) : null
  });
  const formBuilder = triggerFormFactory;
  const form = formBuilder({
    scene,
    trigger: options.trigger ?? null,
    triggerIndex: options.triggerIndex ?? null,
    onSave: () => {
      const tab = app.element?.[0]?.querySelector('.tab[data-tab="time-triggers"]');
      if (tab) {
        void renderTimeTriggersTabContent(app, tab, scene);
      }
    }
  });
  form.render({ force: true });
}

function isRecognizedSceneConfig(app, scene) {
  if (!app) return false;

  const SceneConfigClass = foundry?.applications?.sheets?.SceneConfig ?? globalThis?.SceneConfig;
  if (SceneConfigClass && app instanceof SceneConfigClass) return true;

  const constructorName = app?.constructor?.name;
  if (typeof constructorName === "string" && constructorName.includes("SceneConfig")) return true;

  if (scene) {
    const SceneClass = globalThis?.Scene;
    if (SceneClass && scene instanceof SceneClass) return true;
    if (scene?.documentName === "Scene" || scene?.documentName === "scenes") return true;
    if (scene?.collection === "scenes") return true;
  }

  const baseApplication = app?.options?.baseApplication ?? app?.options?.id;
  if (typeof baseApplication === "string" && baseApplication.includes("SceneConfig")) return true;

  return false;
}
