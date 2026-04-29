import {
  TIME_DELTAS_MINUTES,
  TIME_FORMAT_24_HOUR
} from "./constants.js";
import {
  formatTimeComponentsForDisplay,
  formatTimeParts
} from "./time-format.js";
import { localize } from "./utils.js";

export function buildTimeTriggerWindowContext({
  components = {},
  worldTime,
  timeFormat,
  showControls,
  manageTimeEnabled,
  sceneAllowsRealTime,
  isGM,
  isEditingTime,
  editValue,
  localizeFn = localize
} = {}) {
  const hasComponentSeconds =
    components?.second !== undefined && components?.second !== null;
  const formattedTime =
    (hasComponentSeconds
      ? formatTimeComponentsForDisplay(components, { format: timeFormat })
      : null) ?? formatFallbackTime(worldTime, timeFormat);
  const is24Hour = timeFormat === TIME_FORMAT_24_HOUR;
  const editPlaceholder = is24Hour
    ? localizeFn("EIDOLON.TimeTrigger.EditTimePlaceholder24", "HH:MM")
    : localizeFn("EIDOLON.TimeTrigger.EditTimePlaceholder12", "HH:MM AM/PM");
  const editHint = showControls
    ? localizeFn(
        "EIDOLON.TimeTrigger.EditTimeHint",
        "Double-click to set a specific time."
      )
    : "";
  const editLabel = showControls
    ? localizeFn(
        "EIDOLON.TimeTrigger.EditTimeLabel",
        "New time (HH:MM or HH:MM AM/PM)"
      )
    : "";

  const deltas = TIME_DELTAS_MINUTES.map((minutes) => ({
    minutes,
    label: minutes > 0 ? `+${minutes}` : `${minutes}`
  }));

  const realTimeEnableLabel = localizeFn(
    "EIDOLON.TimeTrigger.SceneRealTimeEnable",
    "Enable automatic real-time flow for this scene."
  );
  const realTimeDisableLabel = localizeFn(
    "EIDOLON.TimeTrigger.SceneRealTimeDisable",
    "Disable automatic real-time flow for this scene."
  );
  const realTimeManageDisabledLabel = localizeFn(
    "EIDOLON.TimeTrigger.SceneRealTimeManageDisabled",
    "Enable Manage Time in module settings to allow automatic real-time flow."
  );
  const realTimeButtonLabel = manageTimeEnabled
    ? sceneAllowsRealTime
      ? realTimeDisableLabel
      : realTimeEnableLabel
    : realTimeManageDisabledLabel;

  return {
    formattedTime,
    deltas,
    manageTimeEnabled: Boolean(manageTimeEnabled),
    sceneAllowsRealTime: Boolean(sceneAllowsRealTime),
    realTimeButtonLabel,
    isGM: Boolean(isGM),
    showControls: Boolean(showControls),
    editHint,
    editLabel,
    editPlaceholder,
    timeFormat,
    is24Hour,
    isEditingTime: Boolean(isEditingTime),
    editValue: isEditingTime ? editValue ?? "" : ""
  };
}

export function formatFallbackTime(worldTime, timeFormat) {
  if (typeof worldTime !== "number" || !Number.isFinite(worldTime)) return "";

  const secondsPerDay = 24 * 60 * 60;
  const normalizedSeconds =
    ((Math.floor(worldTime) % secondsPerDay) + secondsPerDay) % secondsPerDay;
  const hours = Math.floor(normalizedSeconds / 3600);
  const minutes = Math.floor((normalizedSeconds % 3600) / 60);
  const seconds = normalizedSeconds % 60;

  return formatTimeParts({ hours, minutes, seconds }, timeFormat);
}
