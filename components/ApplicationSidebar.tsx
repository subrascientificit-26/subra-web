'use client';

import { useState } from 'react';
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
} from 'lucide-react';

const categories = [
  { icon: FlaskConical, label: 'All Applications', href: '#all' },
  { icon: Beaker, label: 'Analytical & Research', href: '#analytical' },
  { icon: FlaskConical, label: 'Chemical Synthesis', href: '#chemical' },
  { icon: Dna, label: 'Biotechnology', href: '#biotech' },
  { icon: Pill, label: 'Pharmaceutical', href: '#pharma' },
  { icon: Leaf, label: 'Environmental', href: '#env' },
  { icon: Wine, label: 'Food & Beverages', href: '#food' },
  { icon: Droplet, label: 'Petrochemical', href: '#petro' },
  { icon: PaletteIcon, label: 'Paints & Coatings', href: '#paints' },
  { icon: Droplets, label: 'Water Treatment', href: '#water' },
  { icon: Wheat, label: 'Agrochemical', href: '#agro' },
  { icon: BookOpen, label: 'Education & Institutes', href: '#edu' },
  { icon: Library, label: 'General Laboratory', href: '#general' },
];

export default function ApplicationSidebar() {
  const [activeCategory, setActiveCategory] = useState(
    'all-applications'
  );

  return (
    <aside className="w-full md:w-64 lg:w-72 flex-shrink-0">
      <div className="bg-[#071224]/90 border border-gray-700 rounded-xl overflow-hidden">

        <div className="px-4 py-4 border-b border-gray-700">
          <h3 className="text-sm lg:text-base font-bold text-blue-400 tracking-wide uppercase">
            Application Categories
          </h3>
        </div>

        <div>
          {categories.map((category, index) => {
            const Icon = category.icon;

            const categoryId = category.label
              .toLowerCase()
              .replace(/\s+/g, '-');

            const isActive = activeCategory === categoryId;

            return (
              <button
                key={index}
                onClick={() => setActiveCategory(categoryId)}
                className={`
                  w-full
                  flex items-center gap-3
                  px-4 lg:px-5
                  py-3.5
                  text-left
                  border-b border-gray-800
                  transition-all duration-200

                  ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'bg-transparent text-gray-300 hover:bg-[#0d1b2d]'
                  }
                `}
              >
                <Icon
                  size={18}
                  className={`flex-shrink-0 ${
                    isActive
                      ? 'text-white'
                      : 'text-gray-400'
                  }`}
                />

                <span className="text-xs sm:text-sm font-medium">
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}