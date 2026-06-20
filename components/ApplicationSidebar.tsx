"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";

interface Category {
  id: number;
  name: string;
}

interface ApplicationSidebarProps {
  categories?: Category[];
}

export default function ApplicationSidebar({
  categories: externalCategories,
}: ApplicationSidebarProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [categories, setCategories] = useState<Category[]>(externalCategories ?? []);

  useEffect(() => {
    if (externalCategories) {
      setCategories(externalCategories);
      return;
    }

    fetch("/api/category")
      .then((res) => res.json())
      .then((data) => setCategories(Array.isArray(data) ? data : []))
      .catch(() => setCategories([]));
  }, [externalCategories]);

  useEffect(() => {
    fetch("/api/auth/me", { credentials: "include" })
      .then(async (res) => {
        if (!res.ok) return;
        const data = await res.json();
        setIsAdmin(data.user?.role === "admin");
      })
      .catch(() => setIsAdmin(false));
  }, []);

  return (
    <aside className="w-full md:w-64 lg:w-72 flex-shrink-0">
      <div className="bg-[#071224]/90 border border-gray-700 rounded-xl overflow-hidden">
        <div className="px-4 py-4 border-b border-gray-700">
          <h3 className="text-sm lg:text-base font-bold text-blue-400 uppercase">
            Application Categories
          </h3>
        </div>

        {isAdmin && (
          <>
            <div className="px-4 py-3 border-b border-gray-700">
              <h3 className="text-xs font-bold text-red-400 uppercase">Admin Panel</h3>
            </div>
            <Link
              href={ROUTES.admin.categories}
              className="block px-4 py-3 text-sm text-gray-300 hover:bg-[#0d1b2d] border-b border-gray-800"
            >
              Category Management
            </Link>
          </>
        )}

        <Link
          href={ROUTES.applications}
          onClick={() => setActiveCategoryId(null)}
          className={`block w-full px-4 py-3.5 text-left border-b border-gray-800 transition-all duration-200 ${
            activeCategoryId === null
              ? "bg-blue-600 text-white"
              : "text-gray-300 hover:bg-[#0d1b2d]"
          }`}
        >
          <span className="text-sm font-medium">All Applications</span>
        </Link>

        <div>
          {categories.map((category) => {
            const isActive = activeCategoryId === category.id;
            return (
              <Link
                key={category.id}
                href={ROUTES.productsByCategory(category.id)}
                onClick={() => setActiveCategoryId(category.id)}
                className={`block w-full px-4 py-3.5 text-left border-b border-gray-800 transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-[#0d1b2d]"
                }`}
              >
                <span className="text-sm font-medium">{category.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
