"use client";

import type { ReactNode } from "react";

interface AdminCrudLayoutProps {
  title: string;
  description?: string;
  form?: ReactNode;
  children: ReactNode;
  fullWidth?: boolean;
}

export function AdminFormPanel({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="xl:col-span-1 rounded-2xl bg-[#0b1329]/60 border border-slate-800/80 p-5 backdrop-blur-xl sticky top-6 shadow-xl space-y-5 self-start">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export default function AdminCrudLayout({
  title,
  description,
  form,
  children,
  fullWidth = false,
}: AdminCrudLayoutProps) {
  return (
    <div className="bg-[#030712] text-slate-100 selection:bg-blue-500/30 antialiased">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-xl font-bold text-slate-100">{title}</h1>
          {description && (
            <p className="mt-1 text-sm text-slate-400">{description}</p>
          )}
        </div>

        {form && !fullWidth ? (
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
            {form}
            {children}
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}
