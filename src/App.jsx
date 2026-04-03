import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import Layout from "./components/layout/Layout";
import DashboardPage from "./pages/DashboardPage";
import TransactionsPage from "./pages/TransactionsPage";
import useStore from "./store/use-store";

function Placeholder({ title }) {
  return <h2 className="text-2xl font-bold">{title}</h2>;
}

export default function App() {
  const initTheme = useStore((s) => s.initTheme);
  useEffect(() => { initTheme(); }, [initTheme]);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="transactions" element={<TransactionsPage />} />
          <Route path="insights" element={<Placeholder title="Insights" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
