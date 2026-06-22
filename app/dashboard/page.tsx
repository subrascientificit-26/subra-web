"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Inter, Montserrat } from "next/font/google";
import {
  FaSignOutAlt,
  FaBox,
  FaShoppingCart,
  FaEnvelope,
  FaClock,
  FaMailBulk,
} from "react-icons/fa";
import { ToastContainer } from "@/components/Toast";
import { useToast } from "@/lib/useToast";
import { ROUTES } from "@/lib/routes";
import { getDisplayName, getUserInitials } from "@/lib/user";
import LoadingState from "@/components/ui/LoadingState";

const inter = Inter({ subsets: ["latin"] });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["800"] });

interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  totalEnquiries: number;
  enquiriesThisMonth: number;
  customRequirements: number;
}

interface RecentEnquiry {
  id: string;
  title: string;
  date: string;
}

export default function UserDashboard() {
  const router = useRouter();
  const { toasts, removeToast, showSuccess, showError } = useToast();
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentEnquiries, setRecentEnquiries] = useState<RecentEnquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [userRes, statsRes] = await Promise.all([
          fetch("/api/auth/me", { credentials: "include" }),
          fetch("/api/dashboard/stats", { credentials: "include" }),
        ]);

        if (!userRes.ok) {
          router.push(ROUTES.login);
          return;
        }

        const userData = await userRes.json();

        if (userData.user?.role === "admin") {
          router.push(ROUTES.admin.dashboard);
          return;
        }

        setUser(userData.user);

        if (statsRes.ok) {
          const statsData = await statsRes.json();
          setStats(statsData.stats ?? null);
          setRecentEnquiries(statsData.recentEnquiries ?? []);
        }
      } catch {
        showError("Failed to load user data");
        router.push(ROUTES.login);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [router, showError]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // Continue clearing client state
    }

    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    localStorage.removeItem("rememberMe");
    showSuccess("Logged out successfully");
    setTimeout(() => router.push(ROUTES.login), 500);
  };

  if (loading) {
    return (
      <div className={`${inter.className} min-h-screen bg-gradient-to-br from-slate-900 to-slate-800`}>
        <LoadingState message="Loading dashboard..." fullScreen />
      </div>
    );
  }

  const displayName = user ? getDisplayName(user) : "User";
  const initials = user ? getUserInitials(user) : "U";

  return (
    <div className={`${inter.className} min-h-screen bg-gradient-to-br from-slate-900 to-slate-800`}>
      <ToastContainer toasts={toasts} onClose={removeToast} />

      <nav className="bg-slate-950 border-b border-slate-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className={`${montserrat.className} text-2xl font-bold text-blue-600`}>
            Patient Dashboard
          </h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded cursor-pointer transition"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-xl font-bold">
              {initials}
            </div>
            <div>
              <h2 className="text-3xl font-bold">Welcome, {displayName}!</h2>
              <p className="text-blue-100">{user?.email}</p>
            </div>
          </div>
        </div>

        <div className="mb-8 rounded-lg border border-slate-700 bg-slate-800/70 p-6">
          <h3 className="mb-4 text-xl font-bold text-white">Profile Details</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <p className="text-sm text-slate-400">Full Name</p>
              <p className="text-white font-medium">{displayName}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Email</p>
              <p className="text-white font-medium">{user?.email}</p>
            </div>
            <div>
              <p className="text-sm text-slate-400">Account Type</p>
              <p className="text-white font-medium capitalize">{user?.role}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-700 rounded-lg p-6 border-l-4 border-blue-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-300 text-sm">Total Orders</p>
                <p className="text-3xl font-bold text-white mt-2">
                  {stats?.totalOrders ?? 0}
                </p>
              </div>
              <FaShoppingCart className="w-10 h-10 text-blue-400" />
            </div>
          </div>

          <div className="bg-slate-700 rounded-lg p-6 border-l-4 border-green-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-300 text-sm">Pending Orders</p>
                <p className="text-3xl font-bold text-white mt-2">
                  {stats?.pendingOrders ?? 0}
                </p>
              </div>
              <FaClock className="w-10 h-10 text-green-400" />
            </div>
          </div>

          <div className="bg-slate-700 rounded-lg p-6 border-l-4 border-purple-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-300 text-sm">My Enquiries</p>
                <p className="text-3xl font-bold text-white mt-2">
                  {stats?.totalEnquiries ?? 0}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {stats?.enquiriesThisMonth ?? 0} this month
                </p>
              </div>
              <FaEnvelope className="w-10 h-10 text-purple-400" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <FaBox className="text-blue-400" /> My Orders
            </h3>
            <p className="text-slate-300 mb-4">View and manage all your orders</p>
            <Link
              href={ROUTES.orders}
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded cursor-pointer transition"
            >
              View Orders
            </Link>
          </div>

          <div className="bg-slate-700 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <FaMailBulk className="text-purple-400" /> Recent Enquiries
            </h3>

            {recentEnquiries.length === 0 ? (
              <p className="text-slate-300 mb-4">You have not submitted any enquiries yet.</p>
            ) : (
              <div className="mb-4 space-y-3">
                {recentEnquiries.map((enquiry) => (
                  <div key={enquiry.id} className="rounded-lg bg-slate-800/70 px-4 py-3">
                    <p className="text-sm font-semibold text-blue-300">{enquiry.id}</p>
                    <p className="text-white">{enquiry.title}</p>
                    <p className="text-xs text-slate-400">{enquiry.date}</p>
                  </div>
                ))}
              </div>
            )}

            <Link
              href={ROUTES.enquiry}
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded cursor-pointer transition"
            >
              Submit Enquiry
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
