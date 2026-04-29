import {
  FLAG_TIME_TRIGGER_ACTIVE,
  FLAG_TIME_TRIGGER_HIDE_WINDOW,
  FLAG_TIME_TRIGGER_SHOW_PLAYER_WINDOW,
  MODULE_ID
} from "./constants.js";
import { formatTriggerTimeForDisplay } from "./time-format.js";
import { localize } from "./utils.js";

export function buildTimeTriggerSceneTabContext({
  scene,
  triggers = [],
  formatTime = formatTriggerTimeForDisplay,
  getActionLabel = (action) => action,
  buildActionSummaryParts = () => [],
  localizeFn = localize
} = {}) {
  const triggerNowLabel = localizeFn("EIDOLON.TimeTrigger.TriggerNow", "Trigger Now");
  const editLabel = localizeFn("EIDOLON.TimeTrigger.EditTrigger", "Edit");
  const deleteLabel = localizeFn("EIDOLON.TimeTrigger.DeleteTrigger", "Remove");
  const atLabel = localizeFn("EIDOLON.TimeTrigger.AtLabel", "At");
  const doLabel = localizeFn("EIDOLON.TimeTrigger.DoLabel", "Do");
  const missingTime = localizeFn("EIDOLON.TimeTrigger.MissingTime", "(No time set)");
  const triggerItems = triggers.map((trigger, index) => {
    const formattedTimeRaw = trigger.time ? formatTime(trigger.time) : "";
    const formattedTime = formattedTimeRaw || trigger.time || "";
    const timeText = formattedTime || missingTime;
    const actionLabel = getActionLabel(trigger.action);
    const summaryParts = [
      `${atLabel} ${timeText}`,
      `${doLabel} ${actionLabel}`,
      ...buildActionSummaryParts(trigger)
    ];

    return {
      index,
      summaryParts,
      tooltips: {
        triggerNow: triggerNowLabel,
        edit: editLabel,
        delete: deleteLabel
      }
    };
  });

  return {
    flags: {
      active: `flags.${MODULE_ID}.${FLAG_TIME_TRIGGER_ACTIVE}`,
      hideWindow: `flags.${MODULE_ID}.${FLAG_TIME_TRIGGER_HIDE_WINDOW}`,
      showPlayerWindow: `flags.${MODULE_ID}.${FLAG_TIME_TRIGGER_SHOW_PLAYER_WINDOW}`
    },
    states: {
      isActive: Boolean(scene?.getFlag?.(MODULE_ID, FLAG_TIME_TRIGGER_ACTIVE)),
      hideWindow: Boolean(scene?.getFlag?.(MODULE_ID, FLAG_TIME_TRIGGER_HIDE_WINDOW)),
      showPlayerWindow: Boolean(scene?.getFlag?.(MODULE_ID, FLAG_TIME_TRIGGER_SHOW_PLAYER_WINDOW))
    },
    labels: {
      activate: localizeFn("EIDOLON.TimeTrigger.Activate", "Activate Time Trigger"),
      hideWindow: localizeFn("EIDOLON.TimeTrigger.HideWindowLabel", "Hide Floating Time Window"),
      showPlayerWindow: localizeFn(
        "EIDOLON.TimeTrigger.ShowPlayerWindowLabel",
        "Share Floating Time Window with Players"
      ),
      triggerList: localizeFn("EIDOLON.TimeTrigger.TriggerListLabel", "Scene Time Triggers"),
      empty: localizeFn(
        "EIDOLON.TimeTrigger.TriggerListEmpty",
        "No time triggers configured for this scene."
      ),
      add: localizeFn("EIDOLON.TimeTrigger.AddTrigger", "Add Trigger")
    },
    hints: {
      activate: localizeFn(
        "EIDOLON.TimeTrigger.Description",
        "Enable scene time triggers so scheduled actions can run automatically."
      ),
      hideWindow: localizeFn(
        "EIDOLON.TimeTrigger.HideWindowDescription",
        "Keep the floating time control window hidden while leaving time triggers active."
      ),
      showPlayerWindow: localizeFn(
        "EIDOLON.TimeTrigger.ShowPlayerWindowDescription",
        "Let non-GM players see the floating time window (without time controls)."
      )
    },
    triggers: triggerItems,
    hasTriggers: triggerItems.length > 0
  };
}
