import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground">
        <h1 className="text-2xl p-8">Finance Dashboard</h1>
      </div>
    </BrowserRouter>
  );
}
