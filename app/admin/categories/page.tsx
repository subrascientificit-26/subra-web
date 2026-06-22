"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";

import { FaImage } from "react-icons/fa";
import { RequiredMark } from "@/components/ui/FieldLabel";
import ConfirmDialog from "@/components/ConfirmDialog";
import { ToastContainer } from "@/components/Toast";
import { useToast } from "@/lib/useToast";
import AdminListLayout from "@/components/admin/AdminListLayout";
import AdminTableSection from "@/components/admin/AdminTableSection";
import AdminActionButtons from "@/components/admin/AdminActionButtons";
import { DescriptionCell, ImageCell } from "@/components/admin/DetailCells";
import type { TableColumn } from "react-data-table-component";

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
  const columns: TableColumn<any>[] = [
    {
      name: "Image",
      width: "90px",
      cell: (row) => <ImageCell src={row.image} alt={row.name} />,
    },
    {
      name: "Category Name",
      grow: 2,
      sortable: true,
      selector: (row) => row.name,
      cell: (row) => (
        <div className="py-2">
          <div className="font-semibold text-slate-200 text-sm tracking-wide">
            {row.name}
          </div>
        </div>
      ),
    },
    {
      name: "Description",
      grow: 2,
      cell: (row) => <DescriptionCell text={row.description} />,
    },
    {
      name: "Subcategories",
      width: "140px",
      sortable: true,
      center: true,
      selector: (row) => row.subcategories?.length,
      cell: (row) => (
        <span
          className={`px-2.5 py-0.5 text-xs font-semibold rounded-full font-mono ${
            row.subcategories?.length
              ? "bg-indigo-500/10 border border-indigo-500/20 text-indigo-400"
              : "bg-slate-800/50 border border-slate-700/30 text-slate-500"
          }`}
        >
          {row.subcategories?.length || 0}
        </span>
      ),
    },
    {
      name: "Products",
      width: "120px",
      sortable: true,
      center: true,
      selector: (row) => row.productCount ?? 0,
      cell: (row) => (
        <span
          className={`px-2.5 py-0.5 text-xs font-semibold rounded-full font-mono ${
            row.productCount
              ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
              : "bg-slate-800/50 border border-slate-700/30 text-slate-500"
          }`}
        >
          {row.productCount ?? 0}
        </span>
      ),
    },
    {
      name: "Actions",
      width: "140px",
      center: true,
      cell: (row) => (
        <AdminActionButtons
          onEdit={() => populateEditForm(row)}
          onDelete={() => setConfirmDeleteId(row.id)}
        />
      ),
    },
  ];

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
                    <RequiredMark />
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
            <AdminTableSection
              columns={columns}
              data={filteredCategories}
              loading={tableLoading}
              search={{
                value: search,
                onChange: setSearch,
                placeholder: "Search categories...",
              }}
              noDataMessage="No categories found. Try adjusting your search criteria."
            />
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
