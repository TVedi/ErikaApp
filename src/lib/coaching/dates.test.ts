import { describe, expect, it } from "vitest";
import {
  endOfEasternDay,
  formatDay,
  formatDayAndTime,
  formatDayAndTimeHu,
} from "@/lib/coaching/dates";

describe("dates in Georgia time", () => {
  it("keeps a place until the end of the seventh day", () => {
    const end = endOfEasternDay(new Date("2027-01-02T15:00:00Z"), 7);
    expect(end.toISOString()).toBe("2027-01-10T04:59:00.000Z");
    expect(formatDayAndTime(end)).toBe("January 9, 2027, 11:59 PM");
    expect(formatDayAndTimeHu(end)).toBe("2027. január 9. 23:59");
  });

  it("counts from the day it is in Georgia, not in London", () => {
    const end = endOfEasternDay(new Date("2027-01-03T03:00:00Z"), 7);
    expect(formatDay(end)).toBe("January 9, 2027");
  });

  it("is right when the clocks change in between", () => {
    expect(endOfEasternDay(new Date("2027-03-10T15:00:00Z"), 7).toISOString()).toBe(
      "2027-03-18T03:59:00.000Z"
    );
    expect(endOfEasternDay(new Date("2027-11-03T15:00:00Z"), 7).toISOString()).toBe(
      "2027-11-11T04:59:00.000Z"
    );
  });
});
