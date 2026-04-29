import { describe, expect, it, vi } from "vitest";
import { resolveRestoredTimeInputs } from "../../scripts/time-triggers/core/trigger-form-time-state.js";
import {
  TIME_FORMAT_12_HOUR,
  TIME_FORMAT_24_HOUR
} from "../../scripts/time-triggers/core/constants.js";

describe("trigger form time state", () => {
  it("clears missing time state and selects the default period for 12-hour forms", () => {
    expect(resolveRestoredTimeInputs({
      timeState: null,
      format: TIME_FORMAT_12_HOUR,
      periodValues: ["AM", "PM"]
    })).toEqual({
      canonical: "",
      hour: "",
      minute: "",
      period: "AM"
    });
  });

  it("converts canonical time into the active format", () => {
    const getTimeValues = vi.fn(() => ({
      canonical: "18:30",
      hour: "6",
      minute: "30",
      period: "PM"
    }));

    expect(resolveRestoredTimeInputs({
      timeState: {
        canonical: "18:30",
        hour: "18",
        minute: "30",
        period: ""
      },
      format: TIME_FORMAT_12_HOUR,
      periodValues: ["AM", "PM"],
      getTimeValues
    })).toEqual({
      canonical: "18:30",
      hour: "6",
      minute: "30",
      period: "PM"
    });

    expect(getTimeValues).toHaveBeenCalledWith("18:30", TIME_FORMAT_12_HOUR);
  });

  it("preserves partial hour and minute edits when there is no canonical time", () => {
    expect(resolveRestoredTimeInputs({
      timeState: {
        canonical: "",
        hour: "7",
        minute: "05",
        period: "PM"
      },
      format: TIME_FORMAT_12_HOUR,
      periodValues: ["AM", "PM"]
    })).toEqual({
      canonical: "",
      hour: "7",
      minute: "05",
      period: "PM"
    });
  });

  it("drops period state for 24-hour forms", () => {
    expect(resolveRestoredTimeInputs({
      timeState: {
        canonical: "",
        hour: "19",
        minute: "10",
        period: "PM"
      },
      format: TIME_FORMAT_24_HOUR,
      periodValues: ["AM", "PM"]
    })).toEqual({
      canonical: "",
      hour: "19",
      minute: "10",
      period: ""
    });
  });

  it("falls back to the first period when previous state is no longer available", () => {
    expect(resolveRestoredTimeInputs({
      timeState: {
        canonical: "",
        hour: "7",
        minute: "05",
        period: "NOON"
      },
      format: TIME_FORMAT_12_HOUR,
      periodValues: ["AM", "PM"]
    })).toEqual({
      canonical: "",
      hour: "7",
      minute: "05",
      period: "AM"
    });
  });
});
