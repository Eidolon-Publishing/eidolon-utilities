import {
  TIME_FORMAT_12_HOUR,
  TIME_FORMAT_24_HOUR
} from "./constants.js";
import { getTimeFormatSetting } from "./settings.js";
import { parseCanonicalTimeString } from "./canonical-time.js";
import { AM_VALUE, getPeriodLabel, PM_VALUE } from "./time-periods.js";

export function formatTimeComponentsForDisplay(components, { format } = {}) {
  if (!components || typeof components !== "object") return null;

  const hours = Number(components.hour);
  const minutes = Number(components.minute);
  const hasSeconds = components.second !== undefined && components.second !== null;
  const seconds = hasSeconds ? Number(components.second) : null;
  const normalizedSeconds =
    hasSeconds && Number.isFinite(seconds) ? Math.floor(Math.max(0, Math.min(59, seconds))) : null;

  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;

  const resolvedFormat = format ?? getTimeFormatSetting();
  return formatTimeParts(
    {
      hours,
      minutes,
      seconds: normalizedSeconds
    },
    resolvedFormat
  );
}

export function formatTriggerTimeForDisplay(timeText, { format } = {}) {
  const parts = parseCanonicalTimeString(timeText);
  if (!parts) return "";

  const resolvedFormat = format ?? getTimeFormatSetting();
  return formatTimeParts(parts, resolvedFormat);
}

export function formatTimeParts(parts, format = TIME_FORMAT_12_HOUR) {
  if (!parts) return "";
  const { hours, minutes, seconds = null } = parts;
  if (!Number.isInteger(hours) || !Number.isInteger(minutes)) return "";

  const includeSeconds = Number.isInteger(seconds);
  if (format === TIME_FORMAT_24_HOUR) {
    const base = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
    if (includeSeconds) {
      return `${base}:${String(seconds).padStart(2, "0")}`;
    }
    return base;
  }

  const period = hours >= 12 ? PM_VALUE : AM_VALUE;
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  const baseHour = String(hour12);
  const baseMinute = String(minutes).padStart(2, "0");
  const base = `${baseHour}:${baseMinute}`;
  const label = getPeriodLabel(period);

  if (includeSeconds) {
    const secondsText = String(seconds).padStart(2, "0");
    return `${base}:${secondsText} ${label}`;
  }
  return `${base} ${label}`;
}
