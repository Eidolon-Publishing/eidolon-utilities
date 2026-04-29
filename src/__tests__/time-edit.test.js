import { describe, expect, it } from "vitest";
import {
  getCurrentCanonicalTime,
  getInitialTimeEditValue,
  getPeriodMatchData,
  parseEditableTime
} from "../../scripts/time-triggers/core/time-edit.js";
import {
  TIME_FORMAT_12_HOUR,
  TIME_FORMAT_24_HOUR
} from "../../scripts/time-triggers/core/constants.js";

const localizeFn = (key, fallback) => ({
  "EIDOLON.TimeTrigger.TimePeriodAM": "a.m.",
  "EIDOLON.TimeTrigger.TimePeriodPM": "p.m.",
  "EIDOLON.TimeTrigger.EditTimeInvalid": "Invalid time"
}[key] ?? fallback);

describe("time edit model", () => {
  it("builds localized period match data with escaped labels", () => {
    expect(getPeriodMatchData({ localizeFn })).toEqual({
      amLabel: "a.m.",
      pmLabel: "p.m.",
      amLower: "a.m.",
      pmLower: "p.m.",
      periodPattern: "a\\.m\\.|p\\.m\\.|AM|PM"
    });
  });

  it("derives current canonical time from Foundry time components", () => {
    expect(getCurrentCanonicalTime({
      worldTime: 12345,
      components: { hour: 7, minute: 5, second: 9 }
    })).toBe("07:05:09");
    expect(getCurrentCanonicalTime({
      worldTime: 12345,
      components: { hour: 29, minute: -4 }
    })).toBe("23:00");
    expect(getCurrentCanonicalTime({ worldTime: null, components: { hour: 1, minute: 2 } })).toBe("");
  });

  it("formats initial edit values for 24-hour and 12-hour settings", () => {
    expect(getInitialTimeEditValue("14:30", {
      timeFormat: TIME_FORMAT_24_HOUR,
      localizeFn
    })).toBe("14:30");
    expect(getInitialTimeEditValue("14:30:05", {
      timeFormat: TIME_FORMAT_12_HOUR,
      localizeFn
    })).toBe("2:30:05 p.m.");
    expect(getInitialTimeEditValue("00:05", {
      timeFormat: TIME_FORMAT_12_HOUR,
      localizeFn
    })).toBe("12:05 a.m.");
  });

  it("parses canonical edit values with optional seconds", () => {
    expect(parseEditableTime("14:30", { localizeFn })).toEqual({
      canonical: "14:30",
      seconds: 52200,
      includeSeconds: false,
      error: null
    });
    expect(parseEditableTime("07:05:09", { localizeFn })).toEqual({
      canonical: "07:05:09",
      seconds: 25509,
      includeSeconds: true,
      error: null
    });
  });

  it("parses localized 12-hour edit values", () => {
    expect(parseEditableTime("2:30 p.m.", { localizeFn })).toEqual({
      canonical: "14:30",
      seconds: 52200,
      includeSeconds: false,
      error: null
    });
    expect(parseEditableTime("12:01 AM", { localizeFn })).toEqual({
      canonical: "00:01",
      seconds: 60,
      includeSeconds: false,
      error: null
    });
  });

  it("returns localized validation errors for invalid values", () => {
    expect(parseEditableTime("", { localizeFn })).toEqual({ error: "Invalid time" });
    expect(parseEditableTime("25:00", { localizeFn })).toEqual({ error: "Invalid time" });
    expect(parseEditableTime("13:00 PM", { localizeFn })).toEqual({ error: "Invalid time" });
    expect(parseEditableTime(null, { localizeFn })).toEqual({ error: "Invalid time" });
  });
});
