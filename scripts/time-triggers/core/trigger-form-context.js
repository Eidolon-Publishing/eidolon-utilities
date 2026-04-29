import {
  ACTION_PLAY_SOUND,
  TIME_FORMAT_12_HOUR,
  TIME_FORMAT_24_HOUR
} from "./constants.js";
import { getPeriodOptions, getTimeFormValues } from "./time-format.js";
import { localize } from "./utils.js";

export function buildTriggerFormContext({
  trigger,
  actions = [],
  buildActionSection = () => "",
  getTimeValues = getTimeFormValues,
  getPeriods = getPeriodOptions,
  localizeFn = localize
} = {}) {
  const resolvedTrigger = trigger ?? { action: ACTION_PLAY_SOUND, data: {} };
  const selectedAction = resolvedTrigger.action ?? ACTION_PLAY_SOUND;
  const timeState = getTimeValues(resolvedTrigger.time);
  const timeFormat = timeState.format ?? TIME_FORMAT_12_HOUR;
  const periodSource = timeFormat === TIME_FORMAT_12_HOUR ? getPeriods() : [];
  const selectedPeriodValue =
    timeState.period ?? (periodSource.length > 0 ? periodSource[0].value : null);
  const periodOptions =
    timeFormat === TIME_FORMAT_12_HOUR
      ? periodSource.map((option) => ({
          ...option,
          selected: option.value === selectedPeriodValue
        }))
      : [];

  return {
    timeValue: timeState.canonical ?? "",
    timeHourValue: timeState.hour ?? "",
    timeMinuteValue: timeState.minute ?? "",
    timePeriodValue: selectedPeriodValue ?? "",
    timeFormat,
    is12HourFormat: timeFormat === TIME_FORMAT_12_HOUR,
    is24HourFormat: timeFormat === TIME_FORMAT_24_HOUR,
    timePeriodOptions: periodOptions,
    actions: buildActionOptions(actions, selectedAction),
    actionSections: buildActionSections(actions, resolvedTrigger, selectedAction, buildActionSection),
    allowReplayOnRewind: Boolean(resolvedTrigger.allowReplayOnRewind),
    labels: buildTriggerFormLabels(localizeFn)
  };
}

function buildActionOptions(actions, selectedAction) {
  return actions.map((action) => ({
    id: action.id,
    label: typeof action.label === "function" ? action.label() : action.label,
    selected: action.id === selectedAction
  }));
}

function buildActionSections(actions, trigger, selectedAction, buildActionSection) {
  return actions
    .map((action) => {
      const previewTrigger = action.id === trigger.action ? trigger : { ...trigger, action: action.id };
      const content = buildActionSection(previewTrigger);
      if (!content) return null;
      return {
        id: action.id,
        visible: action.id === selectedAction,
        content
      };
    })
    .filter(Boolean);
}

function buildTriggerFormLabels(localizeFn) {
  return {
    time: localizeFn("EIDOLON.TimeTrigger.TriggerTime", "Trigger Time"),
    hour: localizeFn("EIDOLON.TimeTrigger.TriggerTimeHour", "Hour"),
    minute: localizeFn("EIDOLON.TimeTrigger.TriggerTimeMinute", "Minute"),
    period: localizeFn("EIDOLON.TimeTrigger.TriggerTimePeriod", "AM / PM"),
    action: localizeFn("EIDOLON.TimeTrigger.TriggerAction", "Action"),
    allowReplayOnRewind: localizeFn(
      "EIDOLON.TimeTrigger.AllowReplayOnRewind",
      "Allow replay after rewinding time"
    ),
    allowReplayOnRewindHint: localizeFn(
      "EIDOLON.TimeTrigger.AllowReplayOnRewindHint",
      "When enabled, this trigger can fire again if world time moves backward."
    ),
    save: localizeFn("EIDOLON.TimeTrigger.TriggerSave", "Save Trigger")
  };
}
