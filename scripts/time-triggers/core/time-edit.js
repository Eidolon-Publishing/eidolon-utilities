import { TIME_FORMAT_24_HOUR } from "./constants.js";
import {
  formatCanonicalTime,
  parseCanonicalTimeString
} from "./time-format.js";
import {
  localize,
  parseTriggerTimeToSeconds
} from "./utils.js";

export function getPeriodMatchData({ localizeFn = localize } = {}) {
  const am = localizeFn("EIDOLON.TimeTrigger.TimePeriodAM", "AM");
  const pm = localizeFn("EIDOLON.TimeTrigger.TimePeriodPM", "PM");
  const amLower = am.toLocaleLowerCase?.() ?? am.toLowerCase();
  const pmLower = pm.toLocaleLowerCase?.() ?? pm.toLowerCase();
  const escapedAm = escapeForRegex(am);
  const escapedPm = escapeForRegex(pm);
  const periodPattern = `${escapedAm}|${escapedPm}|AM|PM`;
  return {
    amLabel: am,
    pmLabel: pm,
    amLower,
    pmLower,
    periodPattern
  };
}

export function getCurrentCanonicalTime({ worldTime, components } = {}) {
  if (typeof worldTime !== "number" || !Number.isFinite(worldTime)) {
    return "";
  }

  const currentComponents = components ?? {};
  const currentHours = Number(currentComponents.hour);
  const currentMinutes = Number(currentComponents.minute);
  const currentSeconds =
    currentComponents.second !== undefined ? Number(currentComponents.second) : null;
  const includeSeconds = Number.isInteger(currentSeconds);

  return (
    Number.isFinite(currentHours) && Number.isFinite(currentMinutes)
      ? formatCanonicalTime({
          hours: Math.max(0, Math.min(23, Number(currentHours))),
          minutes: Math.max(0, Math.min(59, Number(currentMinutes))),
          seconds:
            includeSeconds && Number.isFinite(currentSeconds)
              ? Math.max(0, Math.min(59, Number(currentSeconds)))
              : undefined
        }) ?? ""
      : ""
  );
}

export function getInitialTimeEditValue(canonical, { timeFormat, localizeFn = localize } = {}) {
  if (!canonical) return "";
  if (timeFormat === TIME_FORMAT_24_HOUR) {
    return canonical;
  }

  const components = parseCanonicalTimeString(canonical);
  if (!components) return canonical;

  const hours = Number(components.hours);
  const minutes = Number(components.minutes);
  const seconds =
    components.seconds !== null && components.seconds !== undefined
      ? Number(components.seconds)
      : undefined;
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return canonical;

  const includeSeconds = Number.isFinite(seconds);
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  const minuteText = String(minutes).padStart(2, "0");
  const secondsText = includeSeconds ? `:${String(seconds).padStart(2, "0")}` : "";
  const { amLabel, pmLabel } = getPeriodMatchData({ localizeFn });
  const period = hours >= 12 ? pmLabel : amLabel;
  return `${hour12}:${minuteText}${secondsText} ${period}`.trim();
}

export function parseEditableTime(value, { localizeFn = localize } = {}) {
  const fallbackError = localizeFn(
    "EIDOLON.TimeTrigger.EditTimeInvalid",
    "Enter a valid time like 14:30 or 2:30 PM."
  );
  if (typeof value !== "string") {
    return { error: fallbackError };
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return { error: fallbackError };
  }

  const canonicalMatch = trimmed.match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
  if (canonicalMatch) {
    return parseCanonicalEditMatch(canonicalMatch, fallbackError);
  }

  const { amLower, pmLower, periodPattern } = getPeriodMatchData({ localizeFn });
  const periodMatch = trimmed.match(
    new RegExp(
      `^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?\\s*(${periodPattern})$`,
      "i"
    )
  );
  if (periodMatch) {
    return parsePeriodEditMatch(periodMatch, { amLower, pmLower, fallbackError });
  }

  const canonicalSeconds = parseTriggerTimeToSeconds(trimmed);
  if (canonicalSeconds !== null) {
    const hours = Math.floor(canonicalSeconds / 3600);
    const minutes = Math.floor((canonicalSeconds % 3600) / 60);
    const seconds = canonicalSeconds % 60;
    const includeSeconds = seconds !== 0;
    return {
      canonical: formatCanonicalTime({
        hours,
        minutes,
        seconds: includeSeconds ? seconds : undefined
      }),
      seconds: canonicalSeconds,
      includeSeconds,
      error: null
    };
  }

  return { error: fallbackError };
}

function parseCanonicalEditMatch(match, fallbackError) {
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = match[3] !== undefined ? Number(match[3]) : undefined;

  if (
    Number.isInteger(hours) &&
    hours >= 0 &&
    hours <= 23 &&
    Number.isInteger(minutes) &&
    minutes >= 0 &&
    minutes <= 59 &&
    (seconds === undefined || (Number.isInteger(seconds) && seconds >= 0 && seconds <= 59))
  ) {
    const totalSeconds = hours * 3600 + minutes * 60 + (seconds ?? 0);
    return {
      canonical: formatCanonicalTime({ hours, minutes, seconds }),
      seconds: totalSeconds,
      includeSeconds: seconds !== undefined,
      error: null
    };
  }
  return { error: fallbackError };
}

function parsePeriodEditMatch(match, { amLower, pmLower, fallbackError }) {
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = match[3] !== undefined ? Number(match[3]) : undefined;
  const periodRaw = match[4] ?? "";
  const periodLower =
    typeof periodRaw === "string"
      ? periodRaw.toLocaleLowerCase?.() ?? periodRaw.toLowerCase()
      : "";

  if (
    Number.isInteger(hours) &&
    hours >= 1 &&
    hours <= 12 &&
    Number.isInteger(minutes) &&
    minutes >= 0 &&
    minutes <= 59 &&
    (seconds === undefined || (Number.isInteger(seconds) && seconds >= 0 && seconds <= 59)) &&
    (periodLower === amLower ||
      periodLower === pmLower ||
      periodLower === "am" ||
      periodLower === "pm")
  ) {
    hours %= 12;
    const isPM = periodLower === pmLower || periodLower === "pm";
    if (isPM) hours += 12;
    const totalSeconds = hours * 3600 + minutes * 60 + (seconds ?? 0);
    return {
      canonical: formatCanonicalTime({ hours, minutes, seconds }),
      seconds: totalSeconds,
      includeSeconds: seconds !== undefined,
      error: null
    };
  }
  return { error: fallbackError };
}

function escapeForRegex(value) {
  if (typeof value !== "string") return "";
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
