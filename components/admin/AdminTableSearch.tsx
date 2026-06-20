"use client";

import { FaSearch, FaTimes } from "react-icons/fa";

interface AdminTableSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function AdminTableSearch({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
}: AdminTableSearchProps) {
  return (
    <div className={`relative flex-1 max-w-md ${className}`}>
      <FaSearch
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
        size={12}
      />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full h-10 pl-10 pr-8 rounded-xl bg-slate-950 border border-slate-800/80 text-xs text-white placeholder:text-slate-600 outline-none focus:border-slate-700 transition-all"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400"
          aria-label="Clear search"
        >
          <FaTimes size={10} />
        </button>
      )}
    </div>
  );
}
