import { useMemo } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown, Pencil, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import useStore from "@/store/use-store";
import { formatCurrency, formatDate } from "@/lib/utils";
import { CATEGORIES } from "@/data/mock-data";
import { motion, AnimatePresence } from "framer-motion";

export default function TransactionTable({ onEdit }) {
  const transactions = useStore((s) => s.transactions);
  const filters = useStore((s) => s.filters);
  const setFilter = useStore((s) => s.setFilter);
  const role = useStore((s) => s.role);
  const deleteTransaction = useStore((s) => s.deleteTransaction);

  const filtered = useMemo(() => {
    let result = [...transactions];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }
    if (filters.category !== "all") {
      result = result.filter((t) => t.category === filters.category);
    }
    if (filters.type !== "all") {
      result = result.filter((t) => t.type === filters.type);
    }

    result.sort((a, b) => {
      let cmp = 0;
      if (filters.sortBy === "date") cmp = new Date(a.date) - new Date(b.date);
      else if (filters.sortBy === "amount") cmp = a.amount - b.amount;
      return filters.sortOrder === "desc" ? -cmp : cmp;
    });

    return result;
  }, [transactions, filters]);

  function toggleSort(col) {
    if (filters.sortBy === col) {
      setFilter("sortOrder", filters.sortOrder === "asc" ? "desc" : "asc");
    } else {
      setFilter("sortBy", col);
      setFilter("sortOrder", "desc");
    }
  }

  function SortIcon({ col }) {
    if (filters.sortBy !== col) return <ArrowUpDown className="h-3 w-3 ml-1" />;
    return filters.sortOrder === "asc" ? (
      <ArrowUp className="h-3 w-3 ml-1" />
    ) : (
      <ArrowDown className="h-3 w-3 ml-1" />
    );
  }

  if (filtered.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p className="text-lg font-medium">No transactions found</p>
        <p className="text-sm mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="cursor-pointer select-none" onClick={() => toggleSort("date")}>
              <span className="flex items-center">Date <SortIcon col="date" /></span>
            </TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Category</TableHead>
            <TableHead className="cursor-pointer select-none text-right" onClick={() => toggleSort("amount")}>
              <span className="flex items-center justify-end">Amount <SortIcon col="amount" /></span>
            </TableHead>
            <TableHead>Type</TableHead>
            {role === "admin" && <TableHead className="w-[80px]">Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          <AnimatePresence>
            {filtered.map((t) => {
              const catColor = CATEGORIES.find((c) => c.name === t.category)?.color;
              return (
                <motion.tr
                  key={t.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="border-b border-border transition-colors hover:bg-muted/50"
                >
                  <TableCell className="text-muted-foreground text-sm">
                    {formatDate(t.date)}
                  </TableCell>
                  <TableCell className="font-medium">{t.description}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full" style={{ backgroundColor: catColor }} />
                      <span className="text-sm">{t.category}</span>
                    </div>
                  </TableCell>
                  <TableCell className={`text-right font-semibold ${t.type === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
                    {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={t.type === "income" ? "default" : "destructive"} className="text-xs">
                      {t.type}
                    </Badge>
                  </TableCell>
                  {role === "admin" && (
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onEdit(t)}>
                          <Pencil className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => deleteTransaction(t.id)}>
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  )}
                </motion.tr>
              );
            })}
          </AnimatePresence>
        </TableBody>
      </Table>
    </div>
  );
}
