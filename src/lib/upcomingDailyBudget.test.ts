import { describe, expect, it } from "vitest";
import { getUpcomingDailyBudgetAverage } from "./upcomingDailyBudget";

describe("upcoming daily budget average", () => {
  it("divides the remaining budget by the current month's remaining days, including today", () => {
    expect(getUpcomingDailyBudgetAverage(29150, "2026-12", new Date(2026, 11, 6)))
      .toBeCloseTo(29150 / 26);
  });
});