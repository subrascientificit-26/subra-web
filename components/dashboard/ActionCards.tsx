'use client';

import {
  Plus,
  UserPlus,
  ShoppingCart,
  BarChart3,
  Settings,
  ChevronRight,
} from 'lucide-react';

export default function ActionCards() {
  const actions = [
    {
      title: 'Add New Product',
      desc: 'Add a new product',
      icon: Plus,
    },
    {
      title: 'Add New User',
      desc: 'Create new user',
      icon: UserPlus,
    },
    {
      title: 'Manage Orders',
      desc: 'View all orders',
      icon: ShoppingCart,
    },
    {
      title: 'View Reports',
      desc: 'Analytics & reports',
      icon: BarChart3,
    },
    {
      title: 'Site Settings',
      desc: 'General settings',
      icon: Settings,
    },
  ];

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2
      xl:grid-cols-5 gap-3 mt-4"
    >
      {actions.map((item, index) => {
        const Icon = item.icon;

        return (
          <button
            key={index}
            className="bg-[#041427]
            border border-[#17345f]
            rounded-xl px-4 py-3
            hover:border-[#2563eb]
            transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-[42px] h-[42px]
                  rounded-xl bg-[#0b5cff20]
                  text-[#0b5cff]
                  flex items-center justify-center"
                >
                  <Icon size={18} />
                </div>

                <div className="text-left">
                  <p className="text-[13px] font-semibold">
                    {item.title}
                  </p>

                  <span className="text-[11px] text-[#9fb0c7]">
                    {item.desc}
                  </span>
                </div>
              </div>

              <ChevronRight
                size={14}
                className="text-[#0b5cff]"
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}