import { useMemo } from "react";
import { ShoppingBag, TrendingUp, TrendingDown, PiggyBank, AlertTriangle, Calendar } from "lucide-react";
import InsightCard from "@/components/insights/InsightCard";
import MonthlyComparison from "@/components/insights/MonthlyComparison";
import useStore from "@/store/use-store";
import { formatCurrency } from "@/lib/utils";
import { MONTHS } from "@/data/mock-data";
import { motion } from "framer-motion";

export default function InsightsPage() {
  const transactions = useStore((s) => s.transactions);

  const insights = useMemo(() => {
    const expensesByCategory = {};
    const monthlyExpenses = {};
    const monthlyIncome = {};
    let totalIncome = 0;
    let totalExpenses = 0;

    transactions.forEach((t) => {
      const month = new Date(t.date).getMonth();
      if (t.type === "expense") {
        expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount;
        monthlyExpenses[month] = (monthlyExpenses[month] || 0) + t.amount;
        totalExpenses += t.amount;
      } else {
        monthlyIncome[month] = (monthlyIncome[month] || 0) + t.amount;
        totalIncome += t.amount;
      }
    });

    const topCategory = Object.entries(expensesByCategory).sort((a, b) => b[1] - a[1])[0];
    const monthCount = Object.keys(monthlyExpenses).length || 1;
    const avgMonthlyExpense = totalExpenses / monthCount;
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;
    const topMonth = Object.entries(monthlyExpenses).sort((a, b) => b[1] - a[1])[0];
    const lowMonth = Object.entries(monthlyExpenses).sort((a, b) => a[1] - b[1])[0];

    return { topCategory, avgMonthlyExpense, savingsRate, topMonth, lowMonth, totalIncome, totalExpenses };
  }, [transactions]);

  const cards = [
    {
      title: "Top Spending Category",
      value: insights.topCategory ? insights.topCategory[0] : "N/A",
      description: insights.topCategory ? `${formatCurrency(insights.topCategory[1])} total spent` : "No expenses yet",
      icon: ShoppingBag,
      color: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    },
    {
      title: "Savings Rate",
      value: `${insights.savingsRate.toFixed(1)}%`,
      description: `${formatCurrency(insights.totalIncome - insights.totalExpenses)} saved overall`,
      icon: PiggyBank,
      color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      title: "Avg Monthly Expense",
      value: formatCurrency(insights.avgMonthlyExpense),
      description: "Average across all months",
      icon: TrendingDown,
      color: "bg-red-500/10 text-red-600 dark:text-red-400",
    },
    {
      title: "Highest Spending Month",
      value: insights.topMonth ? MONTHS[insights.topMonth[0]] : "N/A",
      description: insights.topMonth ? `${formatCurrency(insights.topMonth[1])} spent` : "No data",
      icon: AlertTriangle,
      color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      title: "Lowest Spending Month",
      value: insights.lowMonth ? MONTHS[insights.lowMonth[0]] : "N/A",
      description: insights.lowMonth ? `${formatCurrency(insights.lowMonth[1])} spent` : "No data",
      icon: Calendar,
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      title: "Total Income",
      value: formatCurrency(insights.totalIncome),
      description: `Across ${transactions.filter((t) => t.type === "income").length} income entries`,
      icon: TrendingUp,
      color: "bg-primary/10 text-primary",
    },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Insights</h2>
        <p className="text-muted-foreground">Key observations from your financial data.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card) => (
          <InsightCard key={card.title} {...card} />
        ))}
      </div>
      <MonthlyComparison />
    </motion.div>
  );
}
