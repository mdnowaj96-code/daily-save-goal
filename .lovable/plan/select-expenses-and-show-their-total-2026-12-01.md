# Select Expenses and Show Their Total

## User experience
- Let the user tap any expense row in the daily list to select or deselect it.
- Clearly mark selected rows and show the selected count and summed amount below the list.
- Provide a clear-selection action; keep existing edit, delete, receipt, and date-grouping behavior.

## Technical details
- Keep selection local to the expense list and derive the total from selected, currently displayed expenses.
- Add a small unit test for summing the selected expense amounts.
