"use client";

import { useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import Footer from "@/components/dashboard/Footer";
import AdminAuthGuard from "@/components/admin/AdminAuthGuard";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AdminAuthGuard>
      <div className="min-h-screen bg-[#020817] text-white overflow-x-hidden">
        <div className="flex">
          <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

          <main className="flex-1 lg:ml-[250px] min-h-screen flex flex-col">
            <Header setSidebarOpen={setSidebarOpen} />

            <div className="flex-1 py-[75px]">{children}</div>

            <Footer />
          </main>
        </div>
      </div>
    </AdminAuthGuard>
  );
}
