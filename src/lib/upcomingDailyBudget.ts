export function getUpcomingDailyBudgetAverage(
  remainingBudget: number,
  currentMonth: string,
  today: Date = new Date(),
): number {
  const [year, month] = currentMonth.split("-").map(Number);
  if (!Number.isInteger(year) || !Number.isInteger(month) || month < 1 || month > 12) return 0;

  const activeMonthStart = new Date(year, month - 1, 1);
  const todayMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const daysInMonth = new Date(year, month, 0).getDate();
  const daysRemaining = activeMonthStart.getTime() === todayMonthStart.getTime()
    ? daysInMonth - today.getDate() + 1
    : activeMonthStart > todayMonthStart
      ? daysInMonth
      : 0;

  if (daysRemaining <= 0) return 0;
  return Math.max(0, remainingBudget) / daysRemaining;
}