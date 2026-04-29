import {
  TIME_FORMAT_12_HOUR,
  TIME_FORMAT_24_HOUR
} from "./constants.js";
import { getTimeFormValues } from "./time-format.js";

export function resolveRestoredTimeInputs({
  timeState = null,
  format,
  periodValues = [],
  getTimeValues = getTimeFormValues
} = {}) {
  const resolvedFormat = format === TIME_FORMAT_24_HOUR ? TIME_FORMAT_24_HOUR : TIME_FORMAT_12_HOUR;
  const defaultPeriod = periodValues[0] ?? "";

  if (!timeState) {
    return {
      canonical: "",
      hour: "",
      minute: "",
      period: resolvedFormat === TIME_FORMAT_12_HOUR ? defaultPeriod : ""
    };
  }

  const canonical = typeof timeState.canonical === "string" ? timeState.canonical : "";
  const previousPeriod = typeof timeState.period === "string" ? timeState.period : "";
  const previousHour = typeof timeState.hour === "string" ? timeState.hour : "";
  const previousMinute = typeof timeState.minute === "string" ? timeState.minute : "";

  let hour = "";
  let minute = "";
  let period = previousPeriod;
  let resolvedCanonical = canonical;

  if (canonical) {
    const values = getTimeValues(canonical, resolvedFormat);
    hour = values.hour ?? "";
    minute = values.minute ?? "";
    resolvedCanonical = values.canonical ?? canonical;
    period = resolvedFormat === TIME_FORMAT_12_HOUR ? values.period ?? previousPeriod : "";
  } else {
    hour = previousHour;
    minute = previousMinute;
    if (resolvedFormat !== TIME_FORMAT_12_HOUR) {
      period = "";
    }
  }

  return {
    canonical: resolvedCanonical ?? "",
    hour: hour ?? "",
    minute: minute ?? "",
    period: resolvePeriodValue(period, periodValues, resolvedFormat)
  };
}

function resolvePeriodValue(value, periodValues, format) {
  if (format !== TIME_FORMAT_12_HOUR) return "";
  if (periodValues.includes(value)) return value;
  return periodValues[0] ?? "";
}
