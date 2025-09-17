"use client"

import React from "react";
import { usePathname } from "next/navigation";
import { AdminNavigation } from "@/components/admin/AdminNavigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isMainDashboard = pathname === "/admin";

  return (
    <div className="min-h-screen bg-[#050505]">
      <div className={isMainDashboard ? "pb-24" : "container mx-auto p-4 pb-24"}>
        {children}
        
        {/* Navigation Dock */}
        <AdminNavigation />
      </div>
    </div>
  );
}
