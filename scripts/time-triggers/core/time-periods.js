import { localize } from "./utils.js";

export const AM_VALUE = "AM";
export const PM_VALUE = "PM";

export function getPeriodLabel(period) {
  return period === AM_VALUE
    ? localize("EIDOLON.TimeTrigger.TimePeriodAM", AM_VALUE)
    : localize("EIDOLON.TimeTrigger.TimePeriodPM", PM_VALUE);
}

export function getPeriodOptions() {
  return [
    {
      value: AM_VALUE,
      label: getPeriodLabel(AM_VALUE)
    },
    {
      value: PM_VALUE,
      label: getPeriodLabel(PM_VALUE)
    }
  ];
}
