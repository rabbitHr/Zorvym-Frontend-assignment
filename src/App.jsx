import { BrowserRouter } from "react-router-dom";
import useStore from "./store/use-store";
import { useEffect } from "react";

export default function App() {
  const transactions = useStore((s) => s.transactions);
  const initTheme = useStore((s) => s.initTheme);

  useEffect(() => { initTheme(); }, [initTheme]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground">
        <h1 className="text-2xl p-8">Finance Dashboard — {transactions.length} transactions loaded</h1>
      </div>
    </BrowserRouter>
  );
}
