"use client"

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { 
  Home, 
  Users, 
  UserPlus, 
  Settings
} from "lucide-react";

export function AdminNavigation() {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (path: string) => {
    if (path === "/admin") {
      return pathname === "/admin";
    }
    return pathname.startsWith(path);
  };

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
      <Dock direction="middle">
        <DockIcon 
          className={`${isActive("/admin") ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white" : "text-purple-200/60 hover:text-orange-400 hover:bg-[#25252f]/50"}`}
          onClick={() => router.push("/admin")}
        >
          <Home className="h-5 w-5" />
        </DockIcon>
        <DockIcon 
          className={`${isActive("/admin/leads") ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white" : "text-purple-200/60 hover:text-orange-400 hover:bg-[#25252f]/50"}`}
          onClick={() => router.push("/admin/leads")}
        >
          <UserPlus className="h-5 w-5" />
        </DockIcon>
        <DockIcon 
          className={`${isActive("/admin/clients") ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white" : "text-purple-200/60 hover:text-orange-400 hover:bg-[#25252f]/50"}`}
          onClick={() => router.push("/admin/clients")}
        >
          <Users className="h-5 w-5" />
        </DockIcon>
        <DockIcon className="text-purple-200/60 hover:text-orange-400 hover:bg-[#25252f]/50">
          <Settings className="h-5 w-5" />
        </DockIcon>
      </Dock>
    </div>
  );
}
