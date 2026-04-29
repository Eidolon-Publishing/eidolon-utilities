import { ACTION_PLAY_SOUND, MODULE_ID } from "../core/constants.js";
import { getTimeTriggers, setTimeTriggers } from "../core/storage.js";
import { debugLog } from "../core/debug.js";
import { generateTriggerId, localize } from "../core/utils.js";

export async function persistTriggerFormData({
  scene,
  existingTrigger = null,
  triggerIndex = null,
  formData,
  onSave = null,
  getTriggers = getTimeTriggers,
  setTriggers = setTimeTriggers,
  generateId = generateTriggerId,
  applyActionData = () => {},
  notifications = globalThis.ui?.notifications,
  localizeFn = localize,
  logger = console,
  debug = debugLog
} = {}) {
  const trigger = {
    id: existingTrigger?.id ?? generateId(),
    time: formData?.time ?? "",
    action: formData?.action ?? ACTION_PLAY_SOUND,
    allowReplayOnRewind: Boolean(formData?.allowReplayOnRewind),
    data: {}
  };

  debug("Persisting trigger from form", {
    sceneId: scene?.id ?? null,
    triggerId: trigger.id,
    existingIndex: triggerIndex
  });
  applyActionData(trigger, formData ?? {});

  const triggers = getTriggers(scene);

  if (triggerIndex !== null && triggers[triggerIndex]) {
    triggers[triggerIndex] = trigger;
  } else {
    triggers.push(trigger);
  }

  try {
    await setTriggers(scene, triggers);
    debug("Trigger list saved", {
      sceneId: scene?.id ?? null,
      triggerCount: triggers.length
    });
  } catch (error) {
    logger.error(`${MODULE_ID} | Failed to save time trigger`, error);
    notifications?.error?.(
      localizeFn(
        "EIDOLON.TimeTrigger.TriggerSaveError",
        "Failed to save the scene's time triggers."
      )
    );
    throw error;
  }

  if (typeof onSave === "function") {
    try {
      onSave(triggers);
    } catch (error) {
      logger.error(`${MODULE_ID} | Trigger onSave callback failed`, error);
      debug("Trigger onSave callback failed", {
        sceneId: scene?.id ?? null,
        message: error?.message ?? String(error)
      });
    }
  }

  return {
    trigger,
    triggers
  };
}
