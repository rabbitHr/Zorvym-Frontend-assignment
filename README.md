# FinDash — Finance Dashboard

A clean, interactive finance dashboard built with React for tracking financial activity, exploring transactions, and understanding spending patterns.

## Tech Stack

- **React 18** + Vite — Fast dev server and build
- **Tailwind CSS** — Utility-first styling with CSS variables for theming
- **shadcn/ui** — Polished, accessible UI components
- **Recharts** — Area, donut, and bar charts for data visualization
- **Zustand** — Lightweight state management with localStorage persistence
- **Framer Motion** — Smooth page and component animations
- **React Router v6** — Client-side routing

## Features

### Core
- **Dashboard Overview** — Summary cards (Balance, Income, Expenses), balance trend chart, spending breakdown donut
- **Transactions** — Searchable, filterable, sortable table with date, amount, category, and type
- **Role-Based UI** — Toggle between Admin (full CRUD) and Viewer (read-only) via sidebar
- **Insights** — Derived stats: top spending category, savings rate, average monthly expense, monthly comparison chart
- **State Management** — Zustand store with localStorage persistence for transactions, role, and theme

### Enhancements
- Dark mode with system-aware toggle
- CSV export for transactions
- Responsive design (mobile sheet nav, adaptive grids)
- Framer Motion animations (staggered cards, page transitions)
- Empty state handling
- Data persistence across sessions via localStorage

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui primitives
│   ├── layout/          # Sidebar, MobileNav, Layout shell
│   ├── dashboard/       # SummaryCards, BalanceTrendChart, SpendingDonut
│   ├── transactions/    # TransactionTable, Filters, Dialog
│   └── insights/        # InsightCard, MonthlyComparison
├── pages/               # DashboardPage, TransactionsPage, InsightsPage
├── store/               # Zustand store
├── data/                # Mock data generator
└── lib/                 # Utilities (cn, formatCurrency, CSV export)
```

## Design Decisions

- **Purple accent palette** — Inspired by Monarch Money / Mercury. Professional yet distinctive.
- **Card-based layout** — Each data section is self-contained for scannability.
- **Zustand over Redux** — Minimal boilerplate for this scope. Single store with persist middleware.
- **Mock data generator** — Randomized but realistic transactions across 6 months for demo purposes.
- **Role simulation** — Simple dropdown toggle. Admin/Viewer conditional rendering without auth overhead.
# Zorvym-Frontend-assignment
