import { beforeEach, describe, expect, it } from "vitest";
import {
  formatCanonicalTime,
  formatTimeComponentsForDisplay,
  formatTimeParts,
  getPeriodOptions,
  getTimeFormValues,
  normalizeFormTimeInput,
  parseCanonicalTimeString
} from "../../scripts/time-triggers/core/time-format.js";
import {
  TIME_FORMAT_12_HOUR,
  TIME_FORMAT_24_HOUR
} from "../../scripts/time-triggers/core/constants.js";

beforeEach(() => {
  globalThis.game = {
    i18n: {
      has: () => false,
      localize: (key) => key
    }
  };
});

describe("time format facade", () => {
  it("parses and formats canonical 24-hour time", () => {
    expect(parseCanonicalTimeString("08:05:30")).toEqual({ hours: 8, minutes: 5, seconds: 30 });
    expect(formatCanonicalTime({ hours: 8, minutes: 5, seconds: 30 })).toBe("08:05:30");
  });

  it("formats time parts for 12-hour and 24-hour displays", () => {
    expect(formatTimeParts({ hours: 0, minutes: 5 }, TIME_FORMAT_12_HOUR)).toBe("12:05 AM");
    expect(formatTimeParts({ hours: 13, minutes: 5, seconds: 9 }, TIME_FORMAT_12_HOUR)).toBe("1:05:09 PM");
    expect(formatTimeParts({ hours: 13, minutes: 5, seconds: 9 }, TIME_FORMAT_24_HOUR)).toBe("13:05:09");
  });

  it("normalizes component display seconds", () => {
    expect(formatTimeComponentsForDisplay({ hour: 3, minute: 4, second: 99 }, { format: TIME_FORMAT_24_HOUR }))
      .toBe("03:04:59");
  });

  it("builds form values for both configured formats", () => {
    expect(getTimeFormValues("00:05", TIME_FORMAT_12_HOUR)).toMatchObject({
      canonical: "00:05",
      hour: "12",
      minute: "05",
      period: "AM"
    });
    expect(getTimeFormValues("18:30", TIME_FORMAT_24_HOUR)).toMatchObject({
      canonical: "18:30",
      hour: "18",
      minute: "30"
    });
  });

  it("normalizes form input into canonical time", () => {
    expect(normalizeFormTimeInput({ hour: "12", minute: "00", period: "AM" }, TIME_FORMAT_12_HOUR))
      .toEqual({ canonical: "00:00", error: null });
    expect(normalizeFormTimeInput({ hour: "7", minute: "15", period: "PM" }, TIME_FORMAT_12_HOUR))
      .toEqual({ canonical: "19:15", error: null });
    expect(normalizeFormTimeInput({ hour: "23", minute: "59" }, TIME_FORMAT_24_HOUR))
      .toEqual({ canonical: "23:59", error: null });
  });

  it("returns period options from the shared period model", () => {
    expect(getPeriodOptions()).toEqual([
      { value: "AM", label: "AM" },
      { value: "PM", label: "PM" }
    ]);
  });
});
