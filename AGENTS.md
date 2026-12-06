# Architecture rules

- Keep category progress calculations in a pure helper shared by the chart and tests so target and no-target cases stay consistent.
- Keep selected-expense totals in a pure helper shared by the expense list and tests so only selected, visible expenses contribute.
- Keep the upcoming daily budget average in a pure helper shared with the summary and tests so remaining-budget-per-day stays consistent.