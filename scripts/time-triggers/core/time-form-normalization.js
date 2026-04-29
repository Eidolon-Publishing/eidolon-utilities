import { TIME_FORMAT_24_HOUR } from "./constants.js";
import { formatCanonicalTime, parseCanonicalTimeString } from "./canonical-time.js";
import { getTimeFormatSetting } from "./settings.js";
import { localize } from "./utils.js";
import { AM_VALUE, PM_VALUE } from "./time-periods.js";

export function getTimeFormValues(timeText, format = getTimeFormatSetting()) {
  const canonical = parseCanonicalTimeString(timeText);
  if (format === TIME_FORMAT_24_HOUR) {
    return {
      format,
      canonical: canonical ? formatCanonicalTime(canonical) ?? "" : "",
      hour: canonical ? String(canonical.hours).padStart(2, "0") : "",
      minute: canonical ? String(canonical.minutes).padStart(2, "0") : ""
    };
  }

  if (!canonical) {
    return {
      format,
      canonical: "",
      hour: "",
      minute: "",
      period: AM_VALUE
    };
  }

  const period = canonical.hours >= 12 ? PM_VALUE : AM_VALUE;
  const hour12 = canonical.hours % 12 === 0 ? 12 : canonical.hours % 12;

  return {
    format,
    canonical: formatCanonicalTime(canonical) ?? "",
    hour: String(hour12),
    minute: String(canonical.minutes).padStart(2, "0"),
    period
  };
}

export function normalizeFormTimeInput(
  { hour, minute, period, time },
  format = getTimeFormatSetting()
) {
  if (format === TIME_FORMAT_24_HOUR) {
    return normalize24HourFormInput({ hour, minute, time });
  }
  return normalize12HourFormInput({ hour, minute, period });
}

function normalize24HourFormInput({ hour, minute, time }) {
  const resolvedHour = typeof hour === "string" ? hour.trim() : "";
  const resolvedMinute = typeof minute === "string" ? minute.trim() : "";
  const fallbackValue = typeof time === "string" ? time.trim() : "";

  if (!resolvedHour && !resolvedMinute && fallbackValue) {
    const parts = parseCanonicalTimeString(fallbackValue);
    if (!parts) {
      return {
        canonical: "",
        error: localize(
          "EIDOLON.TimeTrigger.TimeFormatInvalid24",
          "Enter a valid time in HH:MM format."
        )
      };
    }
    return { canonical: formatCanonicalTime(parts) ?? "", error: null };
  }

  if (!resolvedHour || !resolvedMinute) {
    return {
      canonical: "",
      error: localize("EIDOLON.TimeTrigger.TimeFormatMissing", "Enter a complete time.")
    };
  }

  const numericHour = Number(resolvedHour);
  const numericMinute = Number(resolvedMinute);

  if (!Number.isInteger(numericHour) || numericHour < 0 || numericHour > 23) {
    return {
      canonical: "",
      error: localize(
        "EIDOLON.TimeTrigger.TimeFormatInvalid24",
        "Enter a valid time in HH:MM format."
      )
    };
  }

  if (!Number.isInteger(numericMinute) || numericMinute < 0 || numericMinute > 59) {
    return {
      canonical: "",
      error: localize(
        "EIDOLON.TimeTrigger.TimeFormatInvalid24",
        "Enter a valid time in HH:MM format."
      )
    };
  }

  return {
    canonical: formatCanonicalTime({ hours: numericHour, minutes: numericMinute }) ?? "",
    error: null
  };
}

function normalize12HourFormInput({ hour, minute, period }) {
  const resolvedHour = typeof hour === "string" ? hour.trim() : "";
  const resolvedMinute = typeof minute === "string" ? minute.trim() : "";
  const resolvedPeriod = typeof period === "string" ? period.trim().toUpperCase() : "";

  if (!resolvedHour || !resolvedMinute || !resolvedPeriod) {
    return { canonical: "", error: localize("EIDOLON.TimeTrigger.TimeFormatMissing", "Enter a complete time.") };
  }

  if (resolvedPeriod !== AM_VALUE && resolvedPeriod !== PM_VALUE) {
    return { canonical: "", error: localize("EIDOLON.TimeTrigger.TimeFormatInvalidPeriod", "Select AM or PM.") };
  }

  const numericHour = Number(resolvedHour);
  const numericMinute = Number(resolvedMinute);

  if (!Number.isInteger(numericHour) || numericHour < 1 || numericHour > 12) {
    return {
      canonical: "",
      error: localize("EIDOLON.TimeTrigger.TimeFormatInvalidHour", "Hours must be between 1 and 12.")
    };
  }

  if (!Number.isInteger(numericMinute) || numericMinute < 0 || numericMinute > 59) {
    return {
      canonical: "",
      error: localize("EIDOLON.TimeTrigger.TimeFormatInvalidMinute", "Minutes must be between 00 and 59.")
    };
  }

  const baseHour = numericHour % 12;
  const hour24 = resolvedPeriod === PM_VALUE ? baseHour + 12 : baseHour;

  return {
    canonical: formatCanonicalTime({ hours: hour24, minutes: numericMinute }) ?? "",
    error: null
  };
}
