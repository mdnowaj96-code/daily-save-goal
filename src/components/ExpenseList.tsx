interface Expense {
  id: string;
  date: string;
  description: string;
  amount: number;
  category?: string;
  receipt_path?: string | null;
}
import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { ExpenseRow } from "@/components/ExpenseRow";
import { sumSelectedExpenseAmounts } from "@/lib/expenseSelection";

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onEdit?: (id: string, date: string, description: string, amount: number, category: string) => void | Promise<void>;
  onPhotoChange?: (id: string, photo: File | null) => void | Promise<void>;
  salary?: number;
}

export function ExpenseList({ expenses, onDelete, onEdit, onPhotoChange, salary = 0 }: ExpenseListProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const selectedCount = expenses.reduce((count, expense) => count + Number(selectedIds.has(expense.id)), 0);
  const selectedTotal = sumSelectedExpenseAmounts(expenses, selectedIds);
  const expenseIdsKey = expenses.map((expense) => expense.id).sort().join("|");

  useEffect(() => {
    const availableIds = new Set(expenseIdsKey ? expenseIdsKey.split("|") : []);
    setSelectedIds((current) => {
      const next = new Set([...current].filter((id) => availableIds.has(id)));
      return next.size === current.size ? current : next;
    });
  }, [expenseIdsKey]);

  const toggleSelection = (id: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Group by date
  const grouped = expenses.reduce<Record<string, Expense[]>>((acc, e) => {
    if (!acc[e.date]) acc[e.date] = [];
    acc[e.date].push(e);
    return acc;
  }, {});

  const sortedDates = Object.keys(grouped).sort((a, b) => b.localeCompare(a));
  const recentDates = sortedDates.slice(0, 2);
  const olderDates = sortedDates.slice(2);

  const renderDateBlock = (date: string) => {
    const dayTotal = grouped[date].reduce((s, e) => s + e.amount, 0);
    return (
      <div key={date} className="rounded-xl border border-border/60 gradient-card overflow-hidden shadow-soft animate-fade-in">
        <div className="flex items-center justify-between px-4 py-2 bg-muted/40 border-b border-border/40">
          <span className="text-xs font-semibold text-foreground">
            {new Date(date).toLocaleDateString("bn-BD", { day: "numeric", month: "long", year: "numeric" })}
          </span>
          <span className="text-xs font-bold text-muted-foreground">৳{dayTotal.toLocaleString("bn-BD")}</span>
        </div>
        <div className="divide-y">
          {grouped[date].map((expense) => (
            <ExpenseRow
              key={expense.id}
              expense={expense}
              onEdit={onEdit}
              onDelete={onDelete}
              onPhotoChange={onPhotoChange}
              selected={selectedIds.has(expense.id)}
              onSelect={toggleSelection}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col items-end px-1 gap-0.5">
        <div className="flex items-center justify-between w-full">
          <h3 className="text-sm font-semibold text-foreground">খরচের তালিকা</h3>
          <span className="text-sm font-bold text-destructive">মোট: ৳{totalExpenses.toLocaleString("bn-BD")}</span>
        </div>
        {salary > 0 && totalExpenses > salary && (
          <span className="text-xs font-semibold text-destructive">
            অতিরিক্ত খরচ: ৳{(totalExpenses - salary).toLocaleString("bn-BD")}
          </span>
        )}
      </div>

      {sortedDates.length === 0 && (
        <p className="text-center text-sm text-muted-foreground py-8">এখনো কোনো খরচ যোগ করা হয়নি</p>
      )}

      {recentDates.map(renderDateBlock)}

      {olderDates.length > 0 && (
        <div className="rounded-xl border border-border/60 bg-muted/20 overflow-hidden shadow-soft">
          <div className="px-4 py-2 border-b border-border/40 bg-muted/30">
            <span className="text-xs font-semibold text-muted-foreground">পুরোনো খরচসমূহ ({olderDates.length.toLocaleString("bn-BD")} দিন)</span>
          </div>
          <ScrollArea className="h-72">
            <div className="flex flex-col gap-3 p-3">
              {olderDates.map(renderDateBlock)}
            </div>
          </ScrollArea>
        </div>
      )}

      {selectedCount > 0 && (
        <div className="flex items-center justify-between gap-3 border-t border-border/60 pt-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span className="truncate text-xs font-medium text-muted-foreground">
              নির্বাচিত খরচ: {selectedCount.toLocaleString("bn-BD")}টি
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <span className="text-sm font-bold text-foreground">৳{selectedTotal.toLocaleString("bn-BD")}</span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setSelectedIds(new Set())}
              aria-label="নির্বাচিত খরচের নির্বাচন মুছুন"
              title="নির্বাচন মুছুন"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
