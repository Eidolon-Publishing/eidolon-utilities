import { getTimeFormatSetting } from "./settings.js";

export { parseCanonicalTimeString, formatCanonicalTime } from "./canonical-time.js";
export {
  formatTimeComponentsForDisplay,
  formatTriggerTimeForDisplay,
  formatTimeParts
} from "./time-display-format.js";
export { getTimeFormValues, normalizeFormTimeInput } from "./time-form-normalization.js";
export { getPeriodOptions } from "./time-periods.js";

export function getConfiguredTimeFormat() {
  return getTimeFormatSetting();
}
