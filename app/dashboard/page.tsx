"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Inter, Montserrat } from "next/font/google";
import {
  FaUser,
  FaSignOutAlt,
  FaBox,
  FaShoppingCart,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";
import { ToastContainer } from "@/components/Toast";
import { useToast } from "@/lib/useToast";
import { ROUTES } from "@/lib/routes";

const inter = Inter({ subsets: ["latin"] });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["800"] });

export default function UserDashboard() {
  const router = useRouter();
  const { toasts, removeToast, showSuccess, showError } = useToast();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/me", { credentials: "include" });

        if (!res.ok) {
          router.push(ROUTES.login);
          return;
        }

        const data = await res.json();

        if (data.user?.role === "admin") {
          router.push(ROUTES.admin.dashboard);
          return;
        }

        setUser(data.user);
      } catch {
        showError("Failed to load user data");
        router.push(ROUTES.login);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router, showError]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // Continue clearing client state even if API fails
    }

    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    localStorage.removeItem("rememberMe");
    showSuccess("Logged out successfully");
    setTimeout(() => router.push(ROUTES.login), 500);
  };

  if (loading)
    return (
      <div className={`${inter.className} flex items-center justify-center min-h-screen`}>
        <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full" />
      </div>
    );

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
            <FaUser className="w-12 h-12" />
            <div>
              <h2 className="text-3xl font-bold">Welcome, {user?.email}!</h2>
              <p className="text-blue-100">User Dashboard</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-700 rounded-lg p-6 border-l-4 border-blue-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-300 text-sm">Total Orders</p>
                <p className="text-3xl font-bold text-white mt-2">0</p>
              </div>
              <FaShoppingCart className="w-10 h-10 text-blue-400" />
            </div>
          </div>

          <div className="bg-slate-700 rounded-lg p-6 border-l-4 border-green-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-300 text-sm">Pending Orders</p>
                <p className="text-3xl font-bold text-white mt-2">0</p>
              </div>
              <FaClock className="w-10 h-10 text-green-400" />
            </div>
          </div>

          <div className="bg-slate-700 rounded-lg p-6 border-l-4 border-purple-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-300 text-sm">Enquiries</p>
                <p className="text-3xl font-bold text-white mt-2">0</p>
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
              <FaEnvelope className="text-purple-400" /> Enquiries
            </h3>
            <p className="text-slate-300 mb-4">Track your custom product enquiries</p>
            <Link
              href={ROUTES.enquiry}
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded cursor-pointer transition"
            >
              View Enquiries
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
