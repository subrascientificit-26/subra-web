"use client";

import { LucideIcon, Link2, Package } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { useSidebarItems } from "@/lib/hooks/useSidebarItems";

interface CategorySidebarProps {
  title?: string;
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  allLabel?: string;
  icon?: LucideIcon;
  showSupport?: boolean;
  showDynamicLinks?: boolean;
}

export default function CategorySidebar({
  title = "Categories",
  categories,
  selectedCategory,
  onSelectCategory,
  allLabel = "All Categories",
  icon: Icon = Package,
  showSupport = true,
  showDynamicLinks = true,
}: CategorySidebarProps) {
  const sidebarCategories = [allLabel, ...categories];
  const { items: dynamicLinks } = useSidebarItems("products_sidebar", []);

  return (
    <aside className="w-full flex-shrink-0 space-y-5 md:w-56 lg:w-64">
      <div className="overflow-hidden rounded-2xl border border-gray-700 bg-[#071224]/90 shadow-lg">
        <div className="border-b border-gray-700 px-4 py-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-blue-400 lg:text-base">
            {title}
          </h3>
        </div>

        <div className="p-2">
          {sidebarCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-gray-800/70 hover:text-white"
                }`}
              >
                <Icon size={18} className="flex-shrink-0" />
                <span className="line-clamp-1 text-left font-medium">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {showDynamicLinks && dynamicLinks.length > 0 && (
        <div className="overflow-hidden rounded-2xl border border-gray-700 bg-[#071224]/90 shadow-lg">
          <div className="border-b border-gray-700 px-4 py-4">
            <h3 className="text-sm font-bold uppercase tracking-wide text-blue-400 lg:text-base">
              Quick Links
            </h3>
          </div>
          <div className="p-2">
            {dynamicLinks.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-300 transition hover:bg-gray-800/70 hover:text-white"
              >
                <Link2 size={18} className="flex-shrink-0 text-blue-400" />
                <span className="line-clamp-1 text-left font-medium">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {showSupport && (
        <div className="rounded-2xl border border-gray-700 bg-[#071224]/90 p-5 shadow-lg">
          <p className="mb-3 text-sm font-bold text-white">Need Assistance?</p>
          <p className="mb-4 text-sm leading-6 text-gray-400">
            Contact our support team for product inquiries, quotations and technical help.
          </p>
          <Link
            href={ROUTES.enquiry}
            className="block w-full rounded-xl bg-blue-600 py-2.5 text-center text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Contact Support
          </Link>
        </div>
      )}
    </aside>
  );
}
