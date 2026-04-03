export const CATEGORIES = [
  { name: "Food & Dining", color: "#f97316", icon: "UtensilsCrossed" },
  { name: "Transportation", color: "#3b82f6", icon: "Car" },
  { name: "Shopping", color: "#ec4899", icon: "ShoppingBag" },
  { name: "Entertainment", color: "#8b5cf6", icon: "Gamepad2" },
  { name: "Bills & Utilities", color: "#ef4444", icon: "Receipt" },
  { name: "Healthcare", color: "#10b981", icon: "Heart" },
  { name: "Salary", color: "#22c55e", icon: "Briefcase" },
  { name: "Freelance", color: "#06b6d4", icon: "Laptop" },
  { name: "Investments", color: "#eab308", icon: "TrendingUp" },
];

export const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function randomId() {
  return Math.random().toString(36).substring(2, 10);
}

function randomDate(monthIndex) {
  const day = Math.floor(Math.random() * 28) + 1;
  return `2026-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function generateTransactions() {
  const transactions = [];
  const expenseCategories = CATEGORIES.filter(
    (c) => !["Salary", "Freelance", "Investments"].includes(c.name)
  );
  const incomeCategories = CATEGORIES.filter((c) =>
    ["Salary", "Freelance", "Investments"].includes(c.name)
  );

  for (let month = 0; month < 6; month++) {
    const incomeCount = Math.floor(Math.random() * 2) + 2;
    for (let i = 0; i < incomeCount; i++) {
      const cat = incomeCategories[Math.floor(Math.random() * incomeCategories.length)];
      transactions.push({
        id: randomId(),
        date: randomDate(month),
        description: cat.name === "Salary" ? "Monthly Salary" : cat.name === "Freelance" ? "Freelance Project" : "Investment Return",
        amount: cat.name === "Salary" ? 5000 + Math.floor(Math.random() * 500) : 500 + Math.floor(Math.random() * 2000),
        category: cat.name,
        type: "income",
      });
    }

    const expenseCount = Math.floor(Math.random() * 8) + 8;
    for (let i = 0; i < expenseCount; i++) {
      const cat = expenseCategories[Math.floor(Math.random() * expenseCategories.length)];
      const amounts = {
        "Food & Dining": [15, 120],
        Transportation: [10, 80],
        Shopping: [20, 300],
        Entertainment: [10, 100],
        "Bills & Utilities": [50, 250],
        Healthcare: [30, 200],
      };
      const [min, max] = amounts[cat.name] || [10, 100];
      transactions.push({
        id: randomId(),
        date: randomDate(month),
        description: `${cat.name} expense`,
        amount: min + Math.floor(Math.random() * (max - min)),
        category: cat.name,
        type: "expense",
      });
    }
  }

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export const SEED_TRANSACTIONS = generateTransactions();
