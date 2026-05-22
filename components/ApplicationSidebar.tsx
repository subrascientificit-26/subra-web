"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FlaskConical,
  Beaker,
  Dna,
  Pill,
  Leaf,
  Wine,
  Droplet,
  PaletteIcon,
  Droplets,
  Wheat,
  BookOpen,
  Library,
} from "lucide-react";

export default function ApplicationSidebar() {
  const [activeCategory, setActiveCategory] = useState("all-applications");
  const [isAdmin, setIsAdmin] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);

  // 🔥 LOAD CATEGORIES FROM DB
  const loadCategories = async () => {
    try {
      const res = await fetch("/api/category");
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.log("Error loading categories", err);
    }
  };

 useEffect(() => {
  loadCategories();

  const token = localStorage.getItem("token");

  if (!token) return;

  try {
    const base64Payload = token.split(".")[1];

    // safer decoding (handles URL-safe JWT)
    const decodedPayload = JSON.parse(
      decodeURIComponent(
        atob(base64Payload)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      )
    );

    if (decodedPayload?.role === "admin") {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  } catch (err) {
    console.log("Invalid token format", err);
    setIsAdmin(false);
  }
}, []);

  const adminLinks = [
    { label: "Category Management", href: "/admin/categories" },
  ];

  return (
    <aside className="w-full md:w-64 lg:w-72 flex-shrink-0">
      <div className="bg-[#071224]/90 border border-gray-700 rounded-xl overflow-hidden">

        {/* HEADER */}
        <div className="px-4 py-4 border-b border-gray-700">
          <h3 className="text-sm lg:text-base font-bold text-blue-400 uppercase">
            Application Categories
          </h3>
        </div>

        {/* ADMIN PANEL */}
        {isAdmin && (
          <>
            <div className="px-4 py-3 border-b border-gray-700">
              <h3 className="text-xs font-bold text-red-400 uppercase">
                Admin Panel
              </h3>
            </div>

            {adminLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.href}
                className="block px-4 py-3 text-sm text-gray-300 hover:bg-[#0d1b2d] border-b border-gray-800"
              >
                {link.label}
              </Link>
            ))}
          </>
        )}

        {/* DYNAMIC CATEGORY LIST */}
        <div>
          {categories.map((category: any) => {
            const isActive =
              activeCategory === category.name.toLowerCase();

            return (
              <button
                key={category.id}
                onClick={() =>
                  setActiveCategory(category.name.toLowerCase())
                }
                className={`w-full flex items-center gap-3 px-4 py-3.5 text-left border-b border-gray-800 transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-[#0d1b2d]"
                }`}
              >
                <span className="text-sm font-medium">
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}