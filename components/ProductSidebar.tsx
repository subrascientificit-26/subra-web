'use client';

import { useState } from 'react';
import {
  Headphones,
  Package,
  Beaker,
  Droplet,
  FlaskConical,
  Microscope,
  BookOpen,
  Settings,
  Grid3x3,
} from 'lucide-react';

import Link from 'next/link';

const categories = [
  {
    icon: Package,
    label: 'All Categories',
    href: '/products',
  },
  {
    icon: Beaker,
    label: 'Analytical Reagents',
    href: '/products?category=analytical',
  },
  {
    icon: FlaskConical,
    label: 'Laboratory Chemicals',
    href: '/products?category=laboratory',
  },
  {
    icon: Droplet,
    label: 'Solvents & Reagents',
    href: '/products?category=solvents',
  },
  {
    icon: Beaker,
    label: 'Indicators & Dyes',
    href: '/products?category=indicators',
  },
  {
    icon: FlaskConical,
    label: 'Buffer Solutions',
    href: '/products?category=buffer',
  },
  {
    icon: Microscope,
    label: 'Microbiology',
    href: '/products?category=microbiology',
  },
  {
    icon: Package,
    label: 'Lab Consumables',
    href: '/products?category=consumables',
  },
  {
    icon: Grid3x3,
    label: 'Glassware',
    href: '/products?category=glassware',
  },
  {
    icon: Package,
    label: 'Safety Products',
    href: '/products?category=safety',
  },
  {
    icon: Settings,
    label: 'Instruments',
    href: '/products?category=instruments',
  },
  {
    icon: BookOpen,
    label: 'General Laboratory',
    href: '/products?category=general',
  },
  {
    icon: FlaskConical,
    label: 'Custom Products',
    href: '/products?category=custom',
  },
];

export default function ProductSidebar() {
  const [activeCategory, setActiveCategory] =
    useState('all-categories');

  return (
    <aside className="w-full md:w-56 lg:w-64 flex-shrink-0 space-y-5">

      {/* CATEGORY BOX */}
      <div className="overflow-hidden rounded-2xl border border-gray-700 bg-[#071224]/90 shadow-lg">

        {/* Header */}
        <div className="border-b border-gray-700 px-4 py-4">
          <h3 className="text-sm font-bold uppercase tracking-wide text-blue-400 lg:text-base">
            Categories
          </h3>
        </div>

        {/* Category List */}
        <div className="p-2">

          {categories.map((category, index) => {
            const Icon = category.icon;

            const categoryId = category.label
              .toLowerCase()
              .replace(/\s+/g, '-');

            const isActive =
              activeCategory === categoryId;

            return (
              <Link
                key={index}
                href={category.href}
                onClick={() =>
                  setActiveCategory(categoryId)
                }
                className={`mb-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-200 ${
                  index === 0
                    ? 'bg-blue-600 text-white'
                    : isActive
                    ? 'bg-blue-600/80 text-white'
                    : 'text-gray-300 hover:bg-gray-800/70 hover:text-white'
                }`}
              >
                <Icon
                  size={18}
                  className="flex-shrink-0"
                />

                <span className="line-clamp-1 font-medium">
                  {category.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* SUPPORT BOX */}
      <div className="rounded-2xl border border-gray-700 bg-[#071224]/90 p-5 shadow-lg">

        {/* Support Header */}
        <div className="mb-4 flex items-center gap-2">

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600/20">
            <Headphones
              size={18}
              className="text-blue-400"
            />
          </div>

          <div>
            <h4 className="text-sm font-bold text-white">
              Need Assistance?
            </h4>

            <p className="text-xs text-gray-400">
              We are here to help
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="mb-4 text-sm leading-6 text-gray-400">
          Contact our support team for product
          inquiries, quotations and technical help.
        </p>

        {/* Button */}
        <button className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700">
          Contact Support
        </button>
      </div>
    </aside>
  );
}