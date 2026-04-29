import {
  FLAG_TIME_TRIGGER_ALLOW_REAL_TIME,
  MODULE_ID
} from "../core/constants.js";
import { debugLog } from "../core/debug.js";
import { localize } from "../core/utils.js";

export function readSceneRealTimeFlag(scene, { debug = debugLog } = {}) {
  if (!scene || typeof scene.getFlag !== "function") return false;
  try {
    return Boolean(scene.getFlag(MODULE_ID, FLAG_TIME_TRIGGER_ALLOW_REAL_TIME));
  } catch (error) {
    debug("TimeTriggerWindow | Failed to read scene real-time flag", {
      sceneId: scene?.id ?? null,
      message: error?.message ?? String(error)
    });
  }
  return false;
}

export async function toggleSceneRealTime({
  scene,
  currentAllowsRealTime,
  manageTimeEnabled,
  notifications = globalThis.ui?.notifications,
  localizeFn = localize,
  logger = console
} = {}) {
  const current = Boolean(currentAllowsRealTime);

  if (!manageTimeEnabled) {
    notifications?.error?.(
      localizeFn(
        "EIDOLON.TimeTrigger.SceneRealTimeManageDisabled",
        "Enable Manage Time in module settings to allow automatic real-time flow."
      )
    );
    return {
      sceneAllowsRealTime: current,
      shouldRender: false,
      success: false
    };
  }

  if (!scene || typeof scene.setFlag !== "function") {
    notifications?.error?.(
      localizeFn(
        "EIDOLON.TimeTrigger.SceneUnavailable",
        "The active scene is unavailable. Try again after reloading the world."
      )
    );
    return {
      sceneAllowsRealTime: current,
      shouldRender: false,
      success: false
    };
  }

  const target = !current;
  try {
    await scene.setFlag(MODULE_ID, FLAG_TIME_TRIGGER_ALLOW_REAL_TIME, target);
    const message = target
      ? localizeFn(
          "EIDOLON.TimeTrigger.SceneRealTimeEnabled",
          "Automatic real-time flow enabled for this scene."
        )
      : localizeFn(
          "EIDOLON.TimeTrigger.SceneRealTimeDisabled",
          "Automatic real-time flow disabled for this scene."
        );
    notifications?.info?.(message);
    return {
      sceneAllowsRealTime: target,
      shouldRender: true,
      success: true
    };
  } catch (error) {
    logger.error(`${MODULE_ID} | Failed to toggle scene real-time flow`, error);
    notifications?.error?.(
      localizeFn(
        "EIDOLON.TimeTrigger.SceneRealTimeToggleError",
        "Failed to update the scene's real-time flow setting."
      )
    );
    return {
      sceneAllowsRealTime: current,
      shouldRender: true,
      success: false
    };
  }
}
