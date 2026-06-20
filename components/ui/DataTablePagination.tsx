"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PaginationComponentProps } from "react-data-table-component";
import { getVisiblePages } from "@/components/ui/Pagination";
import { PAGINATION_VISIBLE_PAGES } from "@/lib/admin/tableStyles";

export default function DataTablePagination({
  rowsPerPage,
  rowCount,
  currentPage,
  onChangePage,
}: PaginationComponentProps) {
  const totalPages = Math.max(1, Math.ceil(rowCount / rowsPerPage));

  if (totalPages <= 1) return null;

  const visiblePages = getVisiblePages(
    currentPage,
    totalPages,
    PAGINATION_VISIBLE_PAGES
  );
  const start = (currentPage - 1) * rowsPerPage + 1;
  const end = Math.min(currentPage * rowsPerPage, rowCount);

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 border-t border-slate-800"
      style={{ backgroundColor: "#0b1329", color: "#94a3b8" }}
    >
      <p className="text-xs font-medium">
        Showing {start} to {end} of {rowCount}
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChangePage(currentPage - 1, rowCount)}
          disabled={currentPage <= 1}
          className="rounded-lg border border-slate-700 p-2 text-slate-300 transition hover:border-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
        </button>

        {visiblePages.map((page) => {
          const isActive = currentPage === page;

          return (
            <button
              key={page}
              type="button"
              onClick={() => onChangePage(page, rowCount)}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "min-w-[34px] rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-blue-600/30"
                  : "min-w-[34px] rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-800/70 hover:text-slate-200"
              }
            >
              {page}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onChangePage(currentPage + 1, rowCount)}
          disabled={currentPage >= totalPages}
          className="rounded-lg border border-slate-700 p-2 text-slate-300 transition hover:border-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
