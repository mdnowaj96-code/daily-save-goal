export interface SelectableExpense {
  id: string;
  amount: number;
}

export function sumSelectedExpenseAmounts(
  expenses: SelectableExpense[],
  selectedIds: ReadonlySet<string>,
): number {
  return expenses.reduce(
    (total, expense) => total + (selectedIds.has(expense.id) ? expense.amount : 0),
    0,
  );
}