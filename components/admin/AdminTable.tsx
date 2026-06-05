'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Column {
  key: string;
  label: string;
  width?: string;
  sortable?: boolean;
  render?: (value: any, row: any) => React.ReactNode;
}

interface AdminTableProps {
  columns: Column[];
  data: any[];
  isLoading?: boolean;
  itemsPerPage?: number;
  onRowClick?: (row: any) => void;
}

export default function AdminTable({
  columns,
  data,
  isLoading = false,
  itemsPerPage = 10,
  onRowClick,
}: AdminTableProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = data.slice(startIndex, startIndex + itemsPerPage);

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  if (isLoading) {
    return (
      <div className="
        bg-[#0f172a]
        border border-[#1e293b]
        rounded-xl
        p-8
        text-center text-[#94a3b8]
      ">
        Loading...
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="
        bg-[#0f172a]
        border border-[#1e293b]
        rounded-xl
        p-8
        text-center text-[#94a3b8]
      ">
        No data available
      </div>
    );
  }

  return (
    <div className="
      bg-[#0f172a]
      border border-[#1e293b]
      rounded-xl
      overflow-hidden
    ">
      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1e293b]">
              {columns.map((column) => (
                <th
                  key={column.key}
                  style={{ width: column.width }}
                  className="
                    px-6 py-4
                    text-left
                    text-[#94a3b8]
                    text-sm
                    font-semibold
                    bg-[#111827]
                    cursor-default
                  "
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, idx) => (
              <tr
                key={idx}
                onClick={() => onRowClick?.(row)}
                className="
                  border-b border-[#1e293b]
                  hover:bg-[#172033]
                  transition-colors duration-200
                  cursor-pointer
                "
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="
                      px-6 py-4
                      text-[#e2e8f0]
                      text-sm
                    "
                  >
                    {column.render
                      ? column.render(row[column.key], row)
                      : row[column.key] || '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="
          border-t border-[#1e293b]
          px-6 py-4
          flex items-center justify-between
          bg-[#111827]
        ">
          <div className="text-sm text-[#94a3b8]">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, data.length)} of {data.length}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevious}
              disabled={currentPage === 1}
              className="
                p-2
                rounded-lg
                bg-[#0f172a] hover:bg-[#1e293b]
                disabled:bg-[#0a0f1a] disabled:cursor-not-allowed
                border border-[#1e293b]
                text-[#94a3b8] hover:text-white
                disabled:text-[#4b5563]
                transition-all duration-200
              "
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`
                  w-8 h-8
                  rounded-lg
                  text-sm
                  font-medium
                  transition-all duration-200
                  ${
                    currentPage === page
                      ? 'bg-[#2563eb] text-white'
                      : 'bg-[#0f172a] hover:bg-[#1e293b] border border-[#1e293b] text-[#94a3b8] hover:text-white'
                  }
                `}
              >
                {page}
              </button>
            ))}

            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className="
                p-2
                rounded-lg
                bg-[#0f172a] hover:bg-[#1e293b]
                disabled:bg-[#0a0f1a] disabled:cursor-not-allowed
                border border-[#1e293b]
                text-[#94a3b8] hover:text-white
                disabled:text-[#4b5563]
                transition-all duration-200
              "
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
