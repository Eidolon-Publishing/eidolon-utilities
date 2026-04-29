import { FLAG_TIME_TRIGGER_ALLOW_REAL_TIME, MODULE_ID } from "./constants.js";
import { debugLog } from "./debug.js";
import { getActiveScene, hasSceneDocument } from "./utils.js";

export function getActiveSceneDocument() {
  const scene = getActiveScene();
  return hasSceneDocument(scene) ? scene : null;
}

export function isSceneRealTimeAllowed(scene) {
  if (!hasSceneDocument(scene)) return false;
  try {
    return Boolean(scene.getFlag(MODULE_ID, FLAG_TIME_TRIGGER_ALLOW_REAL_TIME));
  } catch (error) {
    debugLog("GameTimeAutomation | Failed to read scene real-time flag", {
      sceneId: scene?.id ?? null,
      message: error?.message ?? String(error)
    });
    return false;
  }
}

export function resolveSceneAutomationState(scene) {
  const targetScene = hasSceneDocument(scene) ? scene : getActiveSceneDocument();
  return {
    scene: targetScene,
    allows: isSceneRealTimeAllowed(targetScene)
  };
}
