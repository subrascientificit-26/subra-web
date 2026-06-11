"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { FaEdit, FaTrash, FaEye, FaSearch } from "react-icons/fa";
import {
  Package,
  Filter,
  SlidersHorizontal,
  Trash2,
  AlertCircle,
} from "lucide-react";

import ConfirmDialog from "@/components/ConfirmDialog";
import AdminListLayout from "@/components/admin/AdminListLayout";
import DataTable from "react-data-table-component";
import { ToastContainer } from "@/components/Toast";
import { useToast } from "@/lib/useToast";

export default function ProductsPage() {
  const router = useRouter();

  // Core API Operational States
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toasts, removeToast, showError, showSuccess } = useToast();
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");

  // Active Filter Vectors
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState("");
  const [stockFilter, setStockFilter] = useState("all");
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  // FETCH CONTROLLER
  const loadProducts = async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);

      const res = await fetch("/api/products", {
        cache: "no-store", // Always pull fresh data for administration contexts
      });
      const data = await res.json();

      if (!res.ok) {
        showError(data.error || "Failed to sync product registry schema");
        return;
      }

      setProducts(Array.isArray(data) ? data : []);
    } catch (err: any) {
      showError(err.message || "Execution error during network sync cascade");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts(true);
  }, []);

  // STATE-DRIVEN SYSTEM TRANSFORMERS (Deduplication validation mappings)
  const categories = useMemo(() => {
    return Array.from(
      new Set(
        products.map((p: any) => p.subCategory?.category?.name).filter(Boolean),
      ),
    );
  }, [products]);

  const subcategories = useMemo(() => {
    return Array.from(
      new Set(products.map((p: any) => p.subCategory?.name).filter(Boolean)),
    );
  }, [products]);

  // DELETION OPERATIONS
  const handleDelete = (id: number) => {
    setConfirmDeleteId(id);
  };

  const handleConfirmDelete = async () => {
    if (!confirmDeleteId) return;

    try {
      setSuccess("");
      const res = await fetch(`/api/products?id=${confirmDeleteId}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (!res.ok) {
        showError(data.error || "Pipeline request dropped by host wrapper");
        return;
      }

      setSuccess("Target inventory item securely cleared to archive");
      setProducts((prev) => prev.filter((item) => item.id !== confirmDeleteId));
      setConfirmDeleteId(null);

      setTimeout(() => setSuccess(""), 4000);
    } catch (err: any) {
      showError(err.message || "Server stack handling mutation crash");
    }
  };

  // ROUTING SLOTS
  const handleEdit = (product: any) => {
    router.push(`/admin/products/edit/${product.id}`, { scroll: false });
  };

  const handleView = (product: any) => {
    router.push(`/admin/products/view/${product.id}`, { scroll: false });
  };

  // RUNTIME COMPUTATIONAL SEARCH BLOCK
  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();

    return products.filter((product) => {
      // 1. Direct Constraints Enforcements
      if (
        selectedCategory &&
        product.subCategory?.category?.name !== selectedCategory
      )
        return false;
      if (
        selectedSubcategory &&
        product.subCategory?.name !== selectedSubcategory
      )
        return false;

      const parsedStock = Number(product.stock) || 0;
      if (stockFilter === "in" && parsedStock <= 0) return false;
      if (stockFilter === "out" && parsedStock > 0) return false;

      // 2. Query Fallback Parsing
      if (!query) return true;
      return [
        product.id?.toString(),
        product.name,
        product.shortDescription,
        product.subCategory?.name,
        product.subCategory?.category?.name,
        product.casNumber,
      ]
        .filter(Boolean)
        .some((val) => val.toString().toLowerCase().includes(query));
    });
  }, [products, search, selectedCategory, selectedSubcategory, stockFilter]);

  // DATA RE-ARCHITECTED DATA TABLE COLUMNS
  const dtColumns = [
    {
      name: "ID",
      selector: (row: any) => row.id,
      width: "80px",
      sortable: true,
      cell: (row: any) => (
        <span className="font-mono text-xs text-slate-500 font-bold">
          #{row.id}
        </span>
      ),
    },
    {
      name: "Product Details",
      selector: (row: any) => row.name,
      sortable: true,
      wrap: true,
      grow: 2,
      cell: (row: any) => (
        <div className="py-2">
          <div
            className="font-semibold text-slate-100 text-sm tracking-tight hover:text-blue-400 transition-colors cursor-pointer"
            onClick={() => handleView(row)}
          >
            {row.name || "Unnamed Chemical Template"}
          </div>
          {row.casNumber && (
            <span className="inline-block mt-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400">
              CAS: {row.casNumber}
            </span>
          )}
        </div>
      ),
    },
    {
      name: "Taxonomy Matrix",
      selector: (row: any) => row.subCategory?.category?.name || "",
      sortable: true,
      cell: (row: any) => (
        <div className="text-xs">
          <div className="font-medium text-slate-300 uppercase tracking-wider text-[10px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-md inline-block">
            {row.subCategory?.category?.name || "Unclassified"}
          </div>
          <div className="text-slate-500 font-medium mt-1 pl-1 border-l border-slate-800">
            {row.subCategory?.name || "Base Segment"}
          </div>
        </div>
      ),
    },
    {
      name: "Unit Price",
      selector: (row: any) => Number(row.price) || 0,
      sortable: true,
      width: "120px",
      cell: (row: any) => (
        <span className="font-mono font-bold text-emerald-400 text-sm">
          ₹
          {(Number(row.price) || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
          })}
        </span>
      ),
    },
    {
      name: "Inventory Status",
      selector: (row: any) => Number(row.stock) || 0,
      sortable: true,
      width: "140px",
      cell: (row: any) => {
        const amt = Number(row.stock) || 0;
        return amt > 0 ? (
          <div className="flex flex-col gap-1">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 w-fit">
              Active Stock
            </span>
            <span className="text-xs font-mono text-slate-400 font-semibold pl-1">
              {amt} units left
            </span>
          </div>
        ) : (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20">
            Depleted Out
          </span>
        );
      },
    },
    {
      name: "Actions Operations",
      width: "160px",
      right: true,
      cell: (row: any) => (
        <div className="flex items-center gap-1.5 justify-end w-full">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleView(row);
            }}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-400 hover:text-cyan-400 transition-all"
            title="Inspect Payload"
          >
            <FaEye size={13} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleEdit(row);
            }}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-slate-400 hover:text-amber-400 transition-all"
            title="Modify Fields"
          >
            <FaEdit size={13} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(row.id);
            }}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:bg-rose-500/10 hover:border-rose-500/40 text-slate-400 hover:text-rose-500 transition-all"
            title="Archive Component"
          >
            <FaTrash size={12} />
          </button>
        </div>
      ),
    },
  ];

  // CENTRAL THEME SKINNING ARRAYS
  const customStyles = {
    table: { style: { backgroundColor: "transparent" } },
    rows: {
      style: {
        backgroundColor: "#090f1c",
        color: "#cbd5e1",
        minHeight: "70px",
        borderBottom: "1px solid #1e293b",
        "&:hover": { backgroundColor: "#0f172a !important" },
      },
    },
    headRow: {
      style: {
        backgroundColor: "#111827",
        borderBottom: "1px solid #1e293b",
        borderRadius: "12px 12px 0 0",
      },
    },
    headCells: {
      style: {
        color: "#94a3b8",
        fontWeight: "700",
        fontSize: "11px",
        textTransform: "uppercase" as const,
        trackingLetter: "0.05em",
      },
    },
    cells: { style: { fontSize: "13px" } },
    pagination: {
      style: {
        backgroundColor: "#090f1c",
        color: "#94a3b8",
        borderTop: "1px solid #1e293b",
        borderBottomLeftRadius: "16px",
        borderBottomRightRadius: "16px",
      },
    },
  };

  return (
    <AdminListLayout
      // title="Chemical Catalog Matrix"
      // description="System monitoring control node for deployed inventory items, tracking, and pricing layers."
      // icon={<Package className="text-blue-500" />}
      // onCreateClick={() => router.push('/admin/products/create')}
      // createButtonLabel="Create New Product"
      error={""}
      success={success}
    >
      <ToastContainer toasts={toasts} onClose={removeToast} />
      {/* FILTER & LOOKUP CORE GRID BLOCK */}

      <div className="flex items-center gap-3 mb-5">
        {/* Search */}
        <div className="relative flex-1">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
          <input
            type="text"
            placeholder="Search Product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-slate-100"
          />
        </div>

        {/* Category */}
        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setSelectedSubcategory("");
          }}
          className="h-11 w-44 rounded-xl bg-slate-950/80 border border-slate-800 px-3 text-sm text-slate-300"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Sub Category */}
        <select
          value={selectedSubcategory}
          onChange={(e) => setSelectedSubcategory(e.target.value)}
          className="h-11 w-44 rounded-xl bg-slate-950/80 border border-slate-800 px-3 text-sm text-slate-300"
        >
          <option value="">All Sub Categories</option>
          {subcategories.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        {/* Stock */}
        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
          className="h-11 w-40 rounded-xl bg-slate-950/80 border border-slate-800 px-3 text-sm text-slate-300"
        >
          <option value="all">All Stock</option>
          <option value="in">In Stock</option>
          <option value="out">Out Of Stock</option>
        </select>

        {/* Create Button */}
        <button
          onClick={() => router.push("/admin/products/create")}
          className="h-11 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap"
        >
          Create Product
        </button>
      </div>

      {/* RE-FILTER FOOTER MATRIX */}

      {/* CORE WRAPPED DATA VIEW TABLE */}
      <div className="rounded-2xl border border-slate-800 bg-[#090f1c] shadow-2xl overflow-hidden">
        <DataTable
          columns={dtColumns}
          data={filtered}
          pagination
          responsive
          progressPending={loading}
          progressComponent={
            <div className="py-20 flex flex-col items-center justify-center gap-3 bg-[#090f1c]">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-800 border-t-blue-500" />
              <span className="text-xs text-slate-500 tracking-wider font-mono">
                Syncing Database Matrix...
              </span>
            </div>
          }
          highlightOnHover
          persistTableHead
          customStyles={customStyles}
          paginationPerPage={10}
          paginationRowsPerPageOptions={[10, 25, 50, 100]}
          noDataComponent={
            <div className="py-16 text-center flex flex-col items-center justify-center gap-2 bg-[#090f1c]">
              <AlertCircle size={24} className="text-slate-600 mb-1" />
              <div className="text-sm font-semibold text-slate-400">
                No Registry Signatures Found
              </div>
              <div className="text-xs text-slate-600 max-w-xs">
                Adjust your search criteria parameters or deploy a completely
                new item schema configuration flag.
              </div>
            </div>
          }
        />
      </div>

      {/* RE-ARCHIVED STRUCTURAL DELETE MODAL */}
      <ConfirmDialog
        open={confirmDeleteId !== null}
        title="Archive Target Material Entity"
        description="Are you certain you want to shift this entity into the archive pool sequence? Active listings across client-facing layout interfaces will be systematically closed out."
        confirmLabel="Confirm Relocation"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmDeleteId(null)}
      />
    </AdminListLayout>
  );
}
