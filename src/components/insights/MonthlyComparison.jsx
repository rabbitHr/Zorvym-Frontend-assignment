import { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useStore from "@/store/use-store";
import { MONTHS } from "@/data/mock-data";
import { formatCurrency } from "@/lib/utils";
import { motion } from "framer-motion";

export default function MonthlyComparison() {
  const transactions = useStore((s) => s.transactions);

  const data = useMemo(() => {
    const monthly = {};
    transactions.forEach((t) => {
      const month = new Date(t.date).getMonth();
      if (!monthly[month]) monthly[month] = { income: 0, expenses: 0 };
      if (t.type === "income") monthly[month].income += t.amount;
      else monthly[month].expenses += t.amount;
    });

    return Object.keys(monthly)
      .sort((a, b) => a - b)
      .map((m) => ({
        name: MONTHS[m],
        Income: monthly[m].income,
        Expenses: monthly[m].expenses,
      }));
  }, [transactions]);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Monthly Income vs Expenses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="name" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--foreground))",
                  }}
                  formatter={(value) => [formatCurrency(value)]}
                />
                <Legend />
                <Bar dataKey="Income" fill="#22c55e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
