"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Inter, Montserrat } from "next/font/google";
import {
  FaUsers,
  FaSignOutAlt,
  FaBox,
  FaShoppingCart,
  FaEnvelope,
  FaChartBar,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";

import { ToastContainer } from "@/components/Toast";
import { useToast } from "@/lib/useToast";

const inter = Inter({
  subsets: ["latin"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["800"],
});

export default function AdminDashboard() {
  const router = useRouter();

  const {
    toasts,
    removeToast,
    showSuccess,
    showError,
  } = useToast();

  const [admin, setAdmin] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const token =
          localStorage.getItem("token") ||
          sessionStorage.getItem("token");

        if (!token) {
          router.push("/login");
          return;
        }

        const res = await fetch("/api/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
        });

        if (!res.ok) {
          throw new Error("Unauthorized");
        }

        const data = await res.json();

        if (data.user.role !== "admin") {
          showError("Admin access only");
          router.push("/dashboard");
          return;
        }

        setAdmin(data.user);
      } catch (error) {
        console.error(error);

        showError("Failed to load admin data");

        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchAdmin();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    localStorage.removeItem("rememberMe");

    showSuccess("Logged out successfully");

    setTimeout(() => {
      router.push("/login");
    }, 1000);
  };

  if (loading) {
    return (
      <div
        className={`${inter.className} flex items-center justify-center min-h-screen bg-slate-900`}
      >
        <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div
      className={`${inter.className} min-h-screen bg-gradient-to-br from-slate-900 to-slate-800`}
    >
      <ToastContainer
        toasts={toasts}
        onClose={removeToast}
      />

      {/* NAVBAR */}
      <nav className="bg-slate-950 border-b border-slate-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1
            className={`${montserrat.className} text-2xl font-bold text-red-600`}
          >
            SUBRA Admin Dashboard
          </h1>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition cursor-pointer"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* WELCOME SECTION */}
        <div className="bg-gradient-to-r from-red-600 to-red-800 text-white rounded-xl p-6 mb-8 shadow-lg">
          <div className="flex items-center gap-4">
            <FaUsers className="w-12 h-12" />

            <div>
              <h2 className="text-3xl font-bold">
                Welcome, {admin?.name || "admin"}!
              </h2>

              <p className="text-red-100 mt-1">
                Admin Control Panel
              </p>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* USERS */}
          <div className="bg-slate-700 rounded-xl p-6 border-l-4 border-blue-600 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-300 text-sm">
                  Total Users
                </p>

                <p className="text-3xl font-bold text-white mt-2">
                  0
                </p>
              </div>

              <FaUsers className="w-10 h-10 text-blue-400" />
            </div>
          </div>

          {/* ORDERS */}
          <div className="bg-slate-700 rounded-xl p-6 border-l-4 border-green-600 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-300 text-sm">
                  Total Orders
                </p>

                <p className="text-3xl font-bold text-white mt-2">
                  0
                </p>
              </div>

              <FaShoppingCart className="w-10 h-10 text-green-400" />
            </div>
          </div>

          {/* ENQUIRIES */}
          <div className="bg-slate-700 rounded-xl p-6 border-l-4 border-yellow-600 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-300 text-sm">
                  Pending Enquiries
                </p>

                <p className="text-3xl font-bold text-white mt-2">
                  0
                </p>
              </div>

              <FaExclamationCircle className="w-10 h-10 text-yellow-400" />
            </div>
          </div>

          {/* REVENUE */}
          <div className="bg-slate-700 rounded-xl p-6 border-l-4 border-purple-600 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-300 text-sm">
                  Revenue
                </p>

                <p className="text-3xl font-bold text-white mt-2">
                  $0
                </p>
              </div>

              <FaChartBar className="w-10 h-10 text-purple-400" />
            </div>
          </div>
        </div>

        {/* ADMIN CONTROLS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* USERS */}
          <div className="bg-slate-700 rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <FaUsers className="text-blue-400" />
              Manage Users
            </h3>

            <p className="text-slate-300 mb-4">
              View and manage user accounts
            </p>

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition cursor-pointer">
              View Users
            </button>
          </div>

          {/* ORDERS */}
          <div className="bg-slate-700 rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <FaShoppingCart className="text-green-400" />
              Orders
            </h3>

            <p className="text-slate-300 mb-4">
              Manage and track all orders
            </p>

            <button className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition cursor-pointer">
              View Orders
            </button>
          </div>

          {/* ENQUIRIES */}
          <div className="bg-slate-700 rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <FaEnvelope className="text-purple-400" />
              Enquiries
            </h3>

            <p className="text-slate-300 mb-4">
              Handle customer enquiries
            </p>

            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded transition cursor-pointer">
              View Enquiries
            </button>
          </div>

          {/* PRODUCTS */}
          <div className="bg-slate-700 rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <FaBox className="text-orange-400" />
              Products
            </h3>

            <p className="text-slate-300 mb-4">
              Manage product catalog
            </p>

            <button className="w-full bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded transition cursor-pointer">
              Manage Products
            </button>
          </div>

          {/* ANALYTICS */}
          <div className="bg-slate-700 rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <FaChartBar className="text-indigo-400" />
              Analytics
            </h3>

            <p className="text-slate-300 mb-4">
              View business analytics
            </p>

            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded transition cursor-pointer">
              View Analytics
            </button>
          </div>

          {/* REPORTS */}
          <div className="bg-slate-700 rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <FaCheckCircle className="text-teal-400" />
              Reports
            </h3>

            <p className="text-slate-300 mb-4">
              Generate business reports
            </p>

            <button className="w-full bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded transition cursor-pointer">
              View Reports
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}