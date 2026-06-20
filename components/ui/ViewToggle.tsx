"use client";

import { Grid3x3, List } from "lucide-react";

interface ViewToggleProps {
  viewMode: "grid" | "list";
  onChange: (mode: "grid" | "list") => void;
}

export default function ViewToggle({ viewMode, onChange }: ViewToggleProps) {
  return (
    <div className="flex items-center gap-1 rounded-lg border border-gray-700 bg-gray-900/50 p-1">
      <button
        type="button"
        onClick={() => onChange("grid")}
        className={`rounded p-2 transition ${
          viewMode === "grid"
            ? "bg-blue-600 text-white"
            : "text-gray-400 hover:text-white"
        }`}
        aria-label="Grid view"
      >
        <Grid3x3 size={18} />
      </button>
      <button
        type="button"
        onClick={() => onChange("list")}
        className={`rounded p-2 transition ${
          viewMode === "list"
            ? "bg-blue-600 text-white"
            : "text-gray-400 hover:text-white"
        }`}
        aria-label="List view"
      >
        <List size={18} />
      </button>
    </div>
  );
}
