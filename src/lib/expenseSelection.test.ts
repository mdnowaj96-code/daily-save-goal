import { describe, expect, it } from "vitest";
import { sumSelectedExpenseAmounts } from "./expenseSelection";

describe("selected expense total", () => {
  it("adds only selected expenses, including selecting three, five, or six items", () => {
    const expenses = [
      { id: "1", amount: 100 },
      { id: "2", amount: 200 },
      { id: "3", amount: 30 },
      { id: "4", amount: 40 },
      { id: "5", amount: 50 },
      { id: "6", amount: 60 },
      { id: "7", amount: 700 },
    ];

    expect(sumSelectedExpenseAmounts(expenses, new Set(["1", "2", "3"]))).toBe(330);
    expect(sumSelectedExpenseAmounts(expenses, new Set(["1", "2", "3", "4", "5"]))).toBe(420);
    expect(sumSelectedExpenseAmounts(expenses, new Set(["1", "2", "3", "4", "5", "6"]))).toBe(480);
  });

  it("returns zero when no displayed expense is selected", () => {
    expect(sumSelectedExpenseAmounts([{ id: "1", amount: 100 }], new Set())).toBe(0);
  });
});