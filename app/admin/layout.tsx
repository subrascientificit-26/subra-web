"use client";

import { useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#020817] text-white overflow-x-hidden">
      <div className="flex">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <main className="flex-1 lg:ml-[250px] min-h-screen">
          {children}
        </main>
      </div>
    </div>
  );
}
