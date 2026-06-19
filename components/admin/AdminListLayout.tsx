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
    <div className="bg-[#020817] p-3">
      <div className="max-w-7xl mx-auto w-full">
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

        {/* CONTENT */}
        {children}
      </div>
    </div>
  );
}
