import { useState } from "react";
import { Plus, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { exportTransactionsCSV } from "@/lib/export-csv";
import TransactionFilters from "@/components/transactions/TransactionFilters";
import TransactionTable from "@/components/transactions/TransactionTable";
import TransactionDialog from "@/components/transactions/TransactionDialog";
import useStore from "@/store/use-store";
import { motion } from "framer-motion";

export default function TransactionsPage() {
  const role = useStore((s) => s.role);
  const transactions = useStore((s) => s.transactions);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  function handleEdit(transaction) {
    setEditingTransaction(transaction);
    setDialogOpen(true);
  }

  function handleAdd() {
    setEditingTransaction(null);
    setDialogOpen(true);
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Transactions</h2>
          <p className="text-muted-foreground">View and manage your transactions.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => exportTransactionsCSV(transactions)} className="gap-2">
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Export CSV</span>
          </Button>
          {role === "admin" && (
            <Button onClick={handleAdd} className="gap-2">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Transaction</span>
            </Button>
          )}
        </div>
      </div>
      <TransactionFilters />
      <TransactionTable onEdit={handleEdit} />
      <TransactionDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        transaction={editingTransaction}
      />
    </motion.div>
  );
}
