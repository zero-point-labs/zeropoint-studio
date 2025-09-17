import React from "react";
import { LeadsManagement } from "@/components/admin/LeadsManagement";

export default function LeadsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Leads Management</h1>
      </div>
      <LeadsManagement />
    </div>
  );
}

