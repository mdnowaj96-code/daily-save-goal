# Architecture rules

- Keep category progress calculations in a pure helper shared by the chart and tests so target and no-target cases stay consistent.
- Keep selected-expense totals in a pure helper shared by the expense list and tests so only selected, visible expenses contribute.