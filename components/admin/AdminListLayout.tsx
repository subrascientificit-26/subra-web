'use client';

import React from 'react';
import { Plus } from 'lucide-react';

interface AdminListLayoutProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  onCreateClick?: () => void;
  createButtonLabel?: string;
  totalCount?: number;
  icon?: React.ReactNode;
  error?: string;
  success?: string;
}

export default function AdminListLayout({
  title,
  description,
  children,
  onCreateClick,
  createButtonLabel = 'Create',
  totalCount,
  icon,
  error,
  success,
}: AdminListLayoutProps) {
  return (
    <div className="min-h-screen bg-[#020817] p-4 md:p-6 lg:p-8">
      <div className="w-full">
        {/* ALERTS */}
        {error && (
          <div className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400">
            {success}
          </div>
        )}

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            {icon && <div className="text-2xl">{icon}</div>}
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">
                {title}
              </h1>
              {description && (
                <p className="text-[#94a3b8] mt-1 text-sm">
                  {description}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {onCreateClick && (
              <button
                onClick={onCreateClick}
                className="
                  h-10 px-4
                  rounded-lg
                  bg-[#2563eb] hover:bg-[#1d4ed8]
                  text-white text-sm
                  font-medium
                  flex items-center gap-2
                  transition-all duration-200
                  cursor-pointer
                "
              >
                <Plus size={16} />
                {createButtonLabel}
              </button>
            )}

            {totalCount !== undefined && (
              <div className="
                bg-[#0f172a]
                border border-[#1e293b]
                rounded-lg
                px-4 py-2
                text-sm text-[#94a3b8]
              ">
                <span>Total: </span>
                <span className="text-white font-semibold">{totalCount}</span>
              </div>
            )}
          </div>
        </div>

        {/* CONTENT */}
        {children}
      </div>
    </div>
  );
}
