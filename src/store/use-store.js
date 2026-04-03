import { create } from "zustand";
import { persist } from "zustand/middleware";
import { SEED_TRANSACTIONS } from "../data/mock-data";

const useStore = create(
  persist(
    (set, get) => ({
      transactions: SEED_TRANSACTIONS,

      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [
            { ...transaction, id: Math.random().toString(36).substring(2, 10) },
            ...state.transactions,
          ],
        })),

      updateTransaction: (id, updates) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      filters: {
        search: "",
        category: "all",
        type: "all",
        sortBy: "date",
        sortOrder: "desc",
      },

      setFilter: (key, value) =>
        set((state) => ({
          filters: { ...state.filters, [key]: value },
        })),

      resetFilters: () =>
        set({
          filters: {
            search: "",
            category: "all",
            type: "all",
            sortBy: "date",
            sortOrder: "desc",
          },
        }),

      role: "admin",
      setRole: (role) => set({ role }),

      theme: "light",
      toggleTheme: () =>
        set((state) => {
          const next = state.theme === "light" ? "dark" : "light";
          document.documentElement.classList.toggle("dark", next === "dark");
          return { theme: next };
        }),
      initTheme: () => {
        const theme = get().theme;
        document.documentElement.classList.toggle("dark", theme === "dark");
      },
    }),
    {
      name: "finance-dashboard-storage",
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        theme: state.theme,
      }),
    }
  )
);

export default useStore;
