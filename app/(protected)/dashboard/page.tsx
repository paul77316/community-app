"use client";

import { useAuthGuard } from "@/lib/hooks/useAuthGuard";

export default function DashboardPage() {
  useAuthGuard();

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
      <p className="text-slate-500 mt-2">Welcome to PicklePlace.</p>
    </div>
  );
}