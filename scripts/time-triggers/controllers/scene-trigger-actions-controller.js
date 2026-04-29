import { MODULE_ID } from "../core/constants.js";
import { getTimeTriggers, setTimeTriggers } from "../core/storage.js";
import { debugLog } from "../core/debug.js";
import { localize } from "../core/utils.js";

export async function deleteSceneTimeTrigger({
  scene,
  index,
  getTriggers = getTimeTriggers,
  setTriggers = setTimeTriggers,
  notifications = globalThis.ui?.notifications,
  localizeFn = localize,
  logger = console,
  debug = debugLog
} = {}) {
  if (!Number.isInteger(index)) return { success: false, changed: false, triggers: null };
  const triggers = getTriggers(scene);
  const removedTrigger = triggers[index];
  if (!removedTrigger) return { success: false, changed: false, triggers };
  triggers.splice(index, 1);

  try {
    debug("Deleting trigger", {
      sceneId: scene?.id ?? null,
      index,
      triggerId: removedTrigger?.id ?? null
    });
    await setTriggers(scene, triggers);
  } catch (error) {
    logger.error(`${MODULE_ID} | Failed to delete time trigger`, error);
    notifications?.error?.(
      localizeFn(
        "EIDOLON.TimeTrigger.TriggerDeleteError",
        "Failed to remove the selected time trigger."
      )
    );
    return { success: false, changed: false, triggers, error };
  }

  return {
    success: true,
    changed: true,
    trigger: removedTrigger,
    triggers
  };
}

export async function fireSceneTimeTrigger({
  scene,
  index,
  isGM,
  getTriggers = getTimeTriggers,
  executeAction = async () => {},
  notifications = globalThis.ui?.notifications,
  localizeFn = localize,
  logger = console,
  debug = debugLog
} = {}) {
  if (!Number.isInteger(index)) return { success: false, trigger: null };
  const triggers = getTriggers(scene);
  const trigger = triggers[index];
  if (!trigger) return { success: false, trigger: null };

  if (!isGM) {
    notifications?.warn?.(
      localizeFn("EIDOLON.TimeTrigger.GMOnly", "Only the GM can adjust time.")
    );
    return { success: false, trigger };
  }

  try {
    debug("Manually firing trigger", { sceneId: scene?.id ?? null, triggerId: trigger.id, index });
    await executeAction(scene, trigger);
    notifications?.info?.(
      localizeFn(
        "EIDOLON.TimeTrigger.TriggerNowSuccess",
        "Triggered the selected time trigger."
      )
    );
    return { success: true, trigger };
  } catch (error) {
    logger.error(`${MODULE_ID} | Failed to execute time trigger manually`, error);
    notifications?.error?.(
      localizeFn(
        "EIDOLON.TimeTrigger.TriggerNowError",
        "Failed to execute the selected time trigger."
      )
    );
    debug("Manual trigger execution failed", {
      sceneId: scene?.id ?? null,
      triggerId: trigger.id,
      index,
      message: error?.message ?? String(error)
    });
    return { success: false, trigger, error };
  }
}
