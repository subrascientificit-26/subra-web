"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export interface SidebarNavItem {
  id: number;
  label: string;
  href: string;
  children?: SidebarNavItem[];
}

interface DynamicNavProps {
  section?: "navbar" | "footer" | "footer_service" | "products_sidebar" | "admin";
  fallback?: SidebarNavItem[];
  variant?: "navbar" | "sidebar";
  onNavigate?: () => void;
}

export default function DynamicNav({
  section = "navbar",
  fallback = [],
  variant = "navbar",
  onNavigate,
}: DynamicNavProps) {
  const [items, setItems] = useState<SidebarNavItem[]>(fallback);

  useEffect(() => {
    fetch(`/api/sidebar?section=${section}&tree=true`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setItems(data);
        }
      })
      .catch(() => {
        setItems(fallback);
      });
  }, [section, fallback]);

  if (variant === "sidebar") {
    return (
      <div className="space-y-1">
        {items.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            onClick={onNavigate}
            className="block rounded-xl px-3 py-3 text-sm text-gray-300 transition hover:bg-gray-800/70 hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <>
      {items.map((item) =>
        item.children && item.children.length > 0 ? (
          <div key={item.id} className="relative group">
            <button
              type="button"
              className="px-2 lg:px-4 py-2 text-xs lg:text-sm hover:text-blue-400 transition flex items-center gap-1 whitespace-nowrap"
            >
              {item.label}
              <ChevronDown size={14} />
            </button>
            <div className="absolute left-0 top-full w-52 bg-slate-800 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              {item.children.map((child) => (
                <Link key={child.id} href={child.href} onClick={onNavigate}>
                  <div className="px-4 py-3 text-sm hover:bg-blue-600">
                    {child.label}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <Link
            key={item.id}
            href={item.href}
            onClick={onNavigate}
            className="px-2 lg:px-4 py-2 text-xs lg:text-sm hover:text-blue-400 transition whitespace-nowrap"
          >
            {item.label}
          </Link>
        )
      )}
    </>
  );
}
