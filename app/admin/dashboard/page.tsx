'use client';

import { useState } from 'react';

import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';
import StatsCards from '@/components/dashboard/StatsCards';
import ChartsSection from '@/components/dashboard/ChartsSection';
import TablesSection from '@/components/dashboard/TablesSection';
import ActionCards from '@/components/dashboard/ActionCards';
import Footer from '@/components/dashboard/Footer';

export default function AdminDashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#020817] text-white overflow-x-hidden">
      <div className="flex">
        {/* SIDEBAR */}

        <Sidebar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        {/* MAIN CONTENT */}

        <main className="flex-1  min-h-screen">
          {/* FIXED HEADER */}

          <Header setSidebarOpen={setSidebarOpen} />

          {/* HEADER SPACER */}

          <div className="h-[75px]" />

          {/* PAGE CONTENT */}

          <section className="p-4 lg:p-6 space-y-4">
            <StatsCards />

            <ChartsSection />

            <TablesSection />

            <ActionCards />
            <section
              className="
              p-4 lg:p-6
              space-y-4

              pb-[110px]
            "
            ></section>
            <Footer />
          </section>
        </main>
      </div>
    </div>
  );
}