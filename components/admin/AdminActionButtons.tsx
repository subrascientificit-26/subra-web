"use client";

import Link from "next/link";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function AdminActionButtons({
  onEdit,
  editHref,
  onDelete,
}: {
  onEdit?: () => void;
  editHref?: string;
  onDelete: () => void;
}) {
  return (
    <div className="flex gap-1.5">
      {editHref ? (
        <Link
          href={editHref}
          className="p-2 rounded-lg bg-surface-elevated border border-border hover:border-primary/50 text-muted hover:text-primary transition-all shadow-sm inline-flex items-center justify-center"
          title="Edit"
        >
          <FaEdit size={12} />
        </Link>
      ) : (
        <button
          type="button"
          onClick={onEdit}
          className="p-2 rounded-lg bg-surface-elevated border border-border hover:border-primary/50 text-muted hover:text-primary transition-all shadow-sm"
          title="Edit"
        >
          <FaEdit size={12} />
        </button>
      )}
      <button
        type="button"
        onClick={onDelete}
        className="p-2 rounded-lg bg-surface-elevated border border-border hover:border-red-500/50 text-muted hover:text-red-600 theme-dark:hover:text-red-400 transition-all shadow-sm"
        title="Delete"
      >
        <FaTrash size={12} />
      </button>
    </div>
  );
}
