import { describe, expect, it } from "vitest";
import { addBusinessDays, daysBetween, isWeekend, toIsoDate } from "../src/dates.js";

const friday = new Date("2026-12-18T12:00:00Z");

describe("dates", () => {
  it("detects weekends", () => {
    expect(isWeekend(friday)).toBe(false);
    expect(isWeekend(new Date("2026-12-19T12:00:00Z"))).toBe(true);
  });

  it("skips weekends when adding business days", () => {
    expect(toIsoDate(addBusinessDays(friday, 1))).toBe("2026-12-21");
    expect(toIsoDate(addBusinessDays(friday, 5))).toBe("2026-12-25");
  });

  it("counts days between dates", () => {
    expect(daysBetween(friday, new Date("2026-12-25T12:00:00Z"))).toBe(7);
  });
});
