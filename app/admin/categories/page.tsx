"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import DataTable from "react-data-table-component";
import { useRouter } from "next/navigation";
import { z } from "zod";

import {
  FaEdit,
  FaTrash,
  FaImage,
  FaSearch,
  FaTimes,
  FaFolder,
} from "react-icons/fa";
import ConfirmDialog from "@/components/ConfirmDialog";
import { ToastContainer } from "@/components/Toast";
import { useToast } from "@/lib/useToast";
import AdminListLayout from "@/components/admin/AdminListLayout";
import { Package } from "lucide-react";

// =========================
// VALIDATION SCHEMAS
// =========================
const categoryFormSchema = z.object({
  name: z
    .string()
    .min(2, "Category name must be at least 2 characters")
    .max(40, "Category name cannot exceed 40 characters")
    .trim(),
  description: z
    .string()
    .max(160, "Description cannot exceed 160 characters")
    .trim()
    .optional()
    .or(z.literal("")),
});

export default function CategoryPage() {
  const router = useRouter();

  // Core Data States
  const [categories, setCategories] = useState<any[]>([]);

  // Form States
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // UI Flow States
  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(true);
  const { toasts, removeToast, showError, showSuccess } = useToast();
  const [success, setSuccess] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  // =========================
  // DATA SYNC LOGIC
  // =========================
  const loadCategories = useCallback(async () => {
    try {
      setTableLoading(true);
      const res = await fetch("/api/category", { cache: "no-store" });
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch {
      showError("Failed to synchronize category engine registry.");
    } finally {
      setTableLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  // =========================
  // MUTATION HANDLERS
  // =========================
  const handleSave = async () => {
    setSuccess("");
    setFormErrors({});

    // Client-side Validation Execution
    const validation = categoryFormSchema.safeParse({ name, description });

    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      const flattenedErrors = validation.error.flatten().fieldErrors;

      Object.entries(flattenedErrors).forEach(([key, messages]) => {
        if (messages && messages[0]) {
          fieldErrors[key] = messages[0];
        }
      });

      setFormErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      if (editingId) formData.append("id", String(editingId));
      formData.append("name", name.trim());
      formData.append("description", description.trim());
      if (image) formData.append("image", image);

      const res = await fetch("/api/category", {
        method: editingId ? "PUT" : "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok)
        throw new Error(data.error || "Failed to commit modifications.");

      setSuccess(
        editingId
          ? "Category updated successfully"
          : "Category created successfully",
      );
      showSuccess(
        editingId
          ? "Category updated successfully"
          : "Category created successfully",
      );
      resetForm();
      loadCategories();
    } catch (err: any) {
      showError(err.message || "An unexpected system anomaly occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDeleteId) return;
    try {
      const res = await fetch(`/api/category?id=${confirmDeleteId}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (!res.ok)
        throw new Error(data.error || "Database drop instruction failed.");

      setSuccess("Category dropped from root node successfully");
      showSuccess("Category dropped from root node successfully");
      setConfirmDeleteId(null);
      loadCategories();
    } catch (err: any) {
      showError(err.message);
    }
  };

  // =========================
  // UTILITIES & WORKFLOWS
  // =========================
  const resetForm = () => {
    setName("");
    setDescription("");
    setImage(null);
    setImagePreview(null);
    setEditingId(null);
    setFormErrors({});
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImage(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const populateEditForm = (item: any) => {
    setEditingId(item.id);
    setName(item.name);
    setDescription(item.description || "");
    setImagePreview(item.image || null);
    setImage(null);
    setFormErrors({});
  };

  const filteredCategories = useMemo(() => {
    const query = search.toLowerCase().trim();
    if (!query) return categories;
    return categories.filter((cat) =>
      [cat.name, cat.description]
        .filter(Boolean)
        .some((val) => val.toString().toLowerCase().includes(query)),
    );
  }, [categories, search]);

  // =========================
  // DATATABLE CONFIGURATION
  // =========================
  const columns = [
    {
      name: "Image",
      width: "90px",
      cell: (row: any) => (
        <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-slate-800/80 bg-slate-950 flex items-center justify-center shadow-inner">
          {row.image ? (
            <img
              src={row.image}
              alt=""
              className="w-full h-full object-cover"
            />
          ) : (
            <FaFolder className="text-slate-700" size={14} />
          )}
        </div>
      ),
    },
    {
      name: "Category Name",
      grow: 2,
      sortable: true,
      selector: (row: any) => row.name,
      cell: (row: any) => (
        <div className="py-2">
          <div className="font-semibold text-slate-200 text-sm tracking-wide">
            {row.name}
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
            UUID/ID: {row.id}
          </div>
        </div>
      ),
    },
    {
      name: "Category Summary",
      grow: 2,
      cell: (row: any) => (
        <span className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
          {row.description || "—"}
        </span>
      ),
    },
    {
      name: "Subcategories",
      width: "140px",
      sortable: true,
      center: true,
      selector: (row: any) => row.subcategories?.length,
      cell: (row: any) => (
        <span
          className={`px-2.5 py-0.5 text-xs font-semibold rounded-full font-mono ${
            row.subcategories?.length
              ? "bg-indigo-500/10 border border-indigo-500/20 text-indigo-400"
              : "bg-slate-800/50 border border-slate-700/30 text-slate-500"
          }`}
        >
          {row.subcategories?.length || 0} nodes
        </span>
      ),
    },
    {
      name: "Actions",
      width: "140px",
      center: true,
      cell: (row: any) => (
        <div className="flex gap-1.5">
          <button
            onClick={() => populateEditForm(row)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-blue-500/30 text-slate-400 hover:text-blue-400 transition-all shadow-sm"
            title="Inline Form Mutate"
          >
            <FaEdit size={12} />
          </button>
          <button
            onClick={() => setConfirmDeleteId(row.id)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-red-500/30 text-slate-400 hover:text-red-400 transition-all shadow-sm"
            title="Drop Structure"
          >
            <FaTrash size={12} />
          </button>
        </div>
      ),
    },
  ];

  const customTableStyles = {
    table: { style: { backgroundColor: "transparent" } },
    rows: {
      style: {
        backgroundColor: "#0b1329",
        color: "#f1f5f9",
        minHeight: "68px",
        borderBottomColor: "#1e293b",
        "&:hover": { backgroundColor: "#111c40" },
      },
    },
    headCells: {
      style: {
        backgroundColor: "#111a36",
        color: "#94a3b8",
        fontWeight: "700",
        fontSize: "11px",
        textTransform: "uppercase",
        letterSpacing: "0.05em",
      },
    },
    pagination: {
      style: {
        backgroundColor: "#0b1329",
        color: "#94a3b8",
        borderTop: "1px solid #1e293b",
      },
      pageButtonsStyle: {
        borderRadius: "8px",
        color: "#3b82f6", // arrow color
        fill: "#3b82f6", // svg arrow color
        backgroundColor: "transparent",

        "&:hover:not(:disabled)": {
          backgroundColor: "#1e40af",
          color: "#ffffff",
        },

        "&:disabled": {
          color: "#475569",
          fill: "#475569",
        },
      },
    },
  };

  return (
    <AdminListLayout>
      <h2 className="text-xl font-bold text-slate-100 mb-3">Category</h2>
      <div className="bg-[#030712] text-slate-100 p-4 lg:p-0 selection:bg-blue-500/30 antialiased">
        <div className="max-w-7xl mx-auto space-y-6">
          <ToastContainer toasts={toasts} onClose={removeToast} />

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
            {/* MANIFEST CONTROL REGISTRY (FORM) */}
            <div className="xl:col-span-1 rounded-2xl bg-[#0b1329]/60 border border-slate-800/80 p-5 backdrop-blur-xl sticky top-6 shadow-xl space-y-5">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Category Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Industrial Hardware"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`w-full h-11 rounded-xl bg-slate-950 border ${formErrors.name ? "border-red-500/50 focus:border-red-500" : "border-slate-800 focus:border-blue-500"} px-3.5 text-sm text-slate-200 outline-none transition-all`}
                  />
                  {formErrors.name && (
                    <p className="text-[11px] text-red-400 mt-1.5 flex items-center gap-1 font-medium">
                      {formErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Category Summary
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe the category..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className={`w-full rounded-xl bg-slate-950 border ${formErrors.description ? "border-red-500/50 focus:border-red-500" : "border-slate-800 focus:border-blue-500"} p-3.5 text-sm text-slate-200 outline-none transition-all resize-none`}
                  />
                  {formErrors.description && (
                    <p className="text-[11px] text-red-400 mt-1.5 font-medium">
                      {formErrors.description}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Image
                  </label>
                  <label className="h-18 rounded-xl border border-dashed border-slate-800 bg-slate-950 hover:border-blue-500/50 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all relative overflow-hidden group">
                    {imagePreview ? (
                      <>
                        <img
                          src={imagePreview}
                          alt="Uploaded Resource Mapping"
                          className="w-full h-full object-cover opacity-40 group-hover:opacity-20 transition-all"
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/20">
                          <FaImage className="text-blue-400 mb-1" />
                          <span className="text-[11px] text-slate-300 font-medium">
                            Replace Matrix Graphic
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <FaImage
                          className="text-slate-600 group-hover:text-blue-400 transition-colors"
                          size={16}
                        />
                        <span className="text-[11px] text-slate-500">
                          Upload metadata thumbnail asset
                        </span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <button
                    onClick={handleSave}
                    disabled={loading}
                    className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm disabled:opacity-40 transition-all shadow-lg shadow-blue-600/10"
                  >
                    {loading
                      ? "Processing Payload..."
                      : editingId
                        ? "Update Category"
                        : "Create Category"}
                  </button>
                  {editingId && (
                    <button
                      onClick={resetForm}
                      className="w-full h-11 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 font-medium text-sm hover:bg-slate-800 hover:text-slate-200 transition-all"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* MASTER METADATA DATAGRID PIPELINE */}
            <div className="xl:col-span-3 space-y-4">
              {/* <div className="flex items-center justify-between gap-4 bg-[#0b1329]/40 border border-slate-800/80 p-3.5 rounded-2xl"> */}
              <div className="relative flex-1 max-w-md">
                <FaSearch
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                  size={12}
                />
                <input
                  type="text"
                  placeholder="Search Categories"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-10 pl-10 pr-8 rounded-xl bg-slate-950 border border-slate-800/80 text-xs text-white placeholder:text-slate-600 outline-none focus:border-slate-700 transition-all"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400"
                  >
                    <FaTimes size={10} />
                  </button>
                )}
              </div>
              {/* <button onClick={loadCategories} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-slate-400 hover:text-white transition-colors" title="Force Sync Mapping Matrix">
                <RefreshCw size={14} className={tableLoading ? "animate-spin" : ""} />
              </button> */}
              {/* </div> */}

              <div className="rounded-2xl border border-slate-800/80 overflow-hidden shadow-2xl bg-[#0b1329]/30 backdrop-blur-md">
                {tableLoading ? (
                  <table className="w-full">
                    <thead>
                      <tr style={{ backgroundColor: "#111a36" }}>
                        <th className="px-4 py-3 text-left">
                          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                            Image
                          </div>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                            Category Name
                          </div>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                            Category Summary
                          </div>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                            Subcategories
                          </div>
                        </th>
                        <th className="px-4 py-3 text-left">
                          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                            Actions
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...Array(5)].map((_, idx) => (
                        <tr
                          key={idx}
                          style={{
                            backgroundColor: "#0b1329",
                            borderBottomColor: "#1e293b",
                            borderBottomWidth: "1px",
                            minHeight: "68px",
                          }}
                        >
                          <td className="px-4 py-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-900 animate-pulse" />
                          </td>
                          <td className="px-4 py-3">
                            <div className="space-y-2">
                              <div className="h-4 bg-slate-800 rounded animate-pulse w-32" />
                              <div className="h-3 bg-slate-900 rounded animate-pulse w-24" />
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="h-4 bg-slate-800 rounded animate-pulse w-40" />
                          </td>
                          <td className="px-4 py-3">
                            <div className="h-6 bg-slate-800 rounded-full animate-pulse w-24" />
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <div className="w-8 h-8 bg-slate-800 rounded-lg animate-pulse" />
                              <div className="w-8 h-8 bg-slate-800 rounded-lg animate-pulse" />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <DataTable
                    columns={columns}
                    data={filteredCategories}
                    keyField="id"
                    pagination
                    paginationPerPage={5}
                    paginationRowsPerPageOptions={[5]}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
                    responsive
                    highlightOnHover
                    customStyles={customTableStyles}
                    noDataComponent={
                      <div className="w-full py-20 text-center text-slate-400 text-xs font-medium tracking-wide bg-[#090f1c]">
                        No categories found. Try adjusting your search criteria.
                      </div>
                    }
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        <ConfirmDialog
          open={confirmDeleteId !== null}
          title="Execute Destructive Drops"
          description="Proceeding will un-bind and sever downstream child subcategory records mapping links directly attached to this index context. Are you sure?"
          confirmLabel="Drop Element Pipeline"
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmDeleteId(null)}
        />
      </div>
    </AdminListLayout>
  );
}
