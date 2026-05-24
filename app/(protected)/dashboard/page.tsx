"use client";

import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/lib/context/AuthContext";
import { useAuthGuard } from "@/lib/hooks/useAuthGuard";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

 useAuthGuard();

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex flex-1 flex-col md:pl-64">
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}