import {
  FLAG_TIME_TRIGGER_ACTIVE,
  FLAG_TIME_TRIGGER_HIDE_WINDOW,
  FLAG_TIME_TRIGGER_SHOW_PLAYER_WINDOW,
  MODULE_ID
} from "../core/constants.js";
import { debugGroup, debugGroupEnd, debugLog } from "../core/debug.js";
import { getActiveScene } from "../core/utils.js";
import TimeTriggerWindow from "../ui/TimeTriggerWindow.js";
import { createApplicationFactory } from "../../common/ui/application-factories.js";
import { evaluateSceneTimeTriggers } from "./time-trigger-evaluation-controller.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("time-triggers.manager");

export class TimeTriggerManager {
  #timeTriggerWindow = null;
  #lastEvaluatedWorldTime = null;
  #windowFactory;

  constructor({ windowFactory } = {}) {
    const baseFactory = createApplicationFactory(TimeTriggerWindow);
    const fallbackFactory = (scene, options = {}) =>
      baseFactory({ scene, ...(options ?? {}) });

    if (typeof windowFactory === "function") {
      if (windowFactory.__eidolonFactorySignature === "options") {
        this.#windowFactory = (scene, options = {}) =>
          windowFactory({ scene, ...(options ?? {}) });
      } else {
        this.#windowFactory = windowFactory;
      }
    } else {
      this.#windowFactory = fallbackFactory;
    }
  }

  onReady() {
    const worldTime =
      typeof game.time?.worldTime === "number" && Number.isFinite(game.time.worldTime)
        ? game.time.worldTime
        : null;
    debugLog("TimeTriggerManager#onReady", { worldTime });
    if (worldTime !== null) {
      this.#lastEvaluatedWorldTime = worldTime;
    }
  }

  onCanvasReady(canvas) {
    const scene = canvas?.scene ?? getActiveScene();
    debugLog("TimeTriggerManager#onCanvasReady", { sceneId: scene?.id ?? null });
    this.refreshTimeTriggerWindow(scene);
    void this.handleTimeTriggerEvaluation(scene);
  }

  onUpdateScene(scene) {
    const activeScene = getActiveScene();
    debugLog("TimeTriggerManager#onUpdateScene", {
      sceneId: scene?.id ?? null,
      activeSceneId: activeScene?.id ?? null
    });
    if (!activeScene || scene.id !== activeScene.id) return;
    this.refreshTimeTriggerWindow(scene);
    void this.handleTimeTriggerEvaluation(scene);
  }

  onUpdateWorldTime(worldTime, diff) {
    debugLog("TimeTriggerManager#onUpdateWorldTime", {
      worldTime,
      diff,
      hasWindow: Boolean(this.#timeTriggerWindow)
    });
    if (this.#timeTriggerWindow) {
      this.#timeTriggerWindow.render();
    }

    const activeScene = getActiveScene();
    const previous = this.#resolvePreviousWorldTime(worldTime, diff);
    void this.handleTimeTriggerEvaluation(activeScene, worldTime, previous);
  }

  refreshTimeTriggerWindow(scene) {
    if (!scene) return;
    const isGM = Boolean(game.user?.isGM);
    const isActive = Boolean(scene.getFlag(MODULE_ID, FLAG_TIME_TRIGGER_ACTIVE));
    const hideWindow = Boolean(scene.getFlag(MODULE_ID, FLAG_TIME_TRIGGER_HIDE_WINDOW));
    const showPlayerWindow = Boolean(
      scene.getFlag(MODULE_ID, FLAG_TIME_TRIGGER_SHOW_PLAYER_WINDOW)
    );
    debugLog("TimeTriggerManager#refreshTimeTriggerWindow", {
      sceneId: scene.id,
      isGM,
      isActive,
      hideWindow,
      showPlayerWindow
    });

    const shouldDisplayWindow = isActive && !hideWindow && (isGM || showPlayerWindow);

    if (!shouldDisplayWindow) {
      if (this.#timeTriggerWindow) {
        debugLog("Closing time trigger window", { reason: "not-visible" });
        this.#timeTriggerWindow.close({ force: true });
        this.#timeTriggerWindow = null;
      }
      return;
    }

    const showControls = Boolean(isGM);

    if (this.#timeTriggerWindow && this.#timeTriggerWindow.scene?.id === scene.id) {
      debugLog("Refreshing existing time trigger window", { sceneId: scene.id });
      this.#timeTriggerWindow.showControls = showControls;
      this.#timeTriggerWindow.render();
      return;
    }

    if (this.#timeTriggerWindow) {
      debugLog("Closing existing window before creating new instance", {
        previousSceneId: this.#timeTriggerWindow.scene?.id ?? null
      });
      this.#timeTriggerWindow.close({ force: true });
    }

    this.#timeTriggerWindow = this.#windowFactory(scene, { showControls });
    debugLog("Rendering new time trigger window", { sceneId: scene.id });
    this.#timeTriggerWindow.render({ force: true });
  }

  async handleTimeTriggerEvaluation(scene, currentWorldTime, previousWorldTimeOverride) {
    const activeScene = scene ?? getActiveScene();
    if (!activeScene) {
      debugLog("handleTimeTriggerEvaluation skipped", {
        reason: "no-active-scene",
        providedSceneId: scene?.id ?? null,
        currentWorldTime
      });
      if (typeof currentWorldTime === "number" && Number.isFinite(currentWorldTime)) {
        this.#lastEvaluatedWorldTime = currentWorldTime;
      }
      return;
    }

    const current =
      typeof currentWorldTime === "number" && Number.isFinite(currentWorldTime)
        ? currentWorldTime
        : typeof game.time?.worldTime === "number"
        ? game.time.worldTime
        : null;

    if (current === null) return;

    const previousOverride =
      typeof previousWorldTimeOverride === "number" && Number.isFinite(previousWorldTimeOverride)
        ? previousWorldTimeOverride
        : null;

    const previous =
      previousOverride !== null
        ? previousOverride
        : typeof this.#lastEvaluatedWorldTime === "number" && Number.isFinite(this.#lastEvaluatedWorldTime)
        ? this.#lastEvaluatedWorldTime
        : current;

    debugGroup("handleTimeTriggerEvaluation", {
      sceneId: activeScene.id,
      previousWorldTime: previous,
      currentWorldTime: current,
      overrideProvided: previousOverride !== null
    });
    try {
      await evaluateSceneTimeTriggers(activeScene, previous, current);
    } catch (error) {
      logger.error("Unexpected error while evaluating time triggers.", error, {
        sceneId: activeScene.id
      });
      debugLog("handleTimeTriggerEvaluation error", { message: error?.message ?? String(error) });
    } finally {
      this.#lastEvaluatedWorldTime = current;
      debugGroupEnd();
    }
  }

  #resolvePreviousWorldTime(worldTime, diff) {
    if (typeof this.#lastEvaluatedWorldTime === "number" && Number.isFinite(this.#lastEvaluatedWorldTime)) {
      debugLog("Resolved previous world time from cache", {
        previousWorldTime: this.#lastEvaluatedWorldTime
      });
      return this.#lastEvaluatedWorldTime;
    }

    if (
      typeof worldTime === "number" &&
      Number.isFinite(worldTime) &&
      typeof diff === "number" &&
      Number.isFinite(diff)
    ) {
      debugLog("Resolved previous world time using diff", {
        worldTime,
        diff,
        resolved: worldTime - diff
      });
      return worldTime - diff;
    }

    return typeof worldTime === "number" && Number.isFinite(worldTime) ? worldTime : null;
  }
}
