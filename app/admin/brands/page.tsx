"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Award,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { TableColumn } from "react-data-table-component";

import ConfirmDialog from "@/components/ConfirmDialog";
import AdminListLayout from "@/components/admin/AdminListLayout";
import AdminTableSection from "@/components/admin/AdminTableSection";
import AdminActionButtons from "@/components/admin/AdminActionButtons";
import { ToastContainer } from "@/components/Toast";
import { RequiredMark } from "@/components/ui/FieldLabel";
import { useToast } from "@/lib/useToast";
import { useLiveUpdates } from "@/lib/hooks/useLiveUpdates";
import {
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
  ADMIN_SECONDARY_BTN_CLASS,
} from "@/lib/admin/formStyles";
import type { BrandRecord } from "@/lib/brands";

interface FormState {
  name: string;
  description: string;
  url: string;
}

const EMPTY_FORM: FormState = {
  name: "",
  description: "",
  url: "",
};

export default function AdminBrandsPage() {
  const [brands, setBrands] = useState<BrandRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const { toasts, removeToast, showError, showSuccess } = useToast();

  const [search, setSearch] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [viewItem, setViewItem] = useState<BrandRecord | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<BrandRecord | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [removeExistingImage, setRemoveExistingImage] = useState(false);

  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [removeExistingPdf, setRemoveExistingPdf] = useState(false);

  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const loadBrands = useCallback(async () => {
    try {
      const res = await fetch("/api/brands", {
        credentials: "include",
        cache: "no-store",
      });
      const data = await res.json();

      if (!res.ok) {
        showError(data.error || "Failed to load brands");
        return;
      }

      setBrands(Array.isArray(data) ? data : []);
    } catch {
      showError("Network error while loading brands");
    } finally {
      setLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const res = await fetch("/api/brands", {
          credentials: "include",
          cache: "no-store",
        });
        const data = await res.json();
        if (!active) return;
        if (!res.ok) {
          showError(data.error || "Failed to load brands");
          return;
        }
        setBrands(Array.isArray(data) ? data : []);
      } catch {
        if (active) showError("Network error while loading brands");
      } finally {
        if (active) setLoading(false);
      }
    };
    void init();
    return () => {
      active = false;
    };
  }, [showError]);

  // Realtime updates
  useLiveUpdates(["brands"], () => {
    loadBrands();
  });

  const openCreateModal = () => {
    setEditingItem(null);
    setForm(EMPTY_FORM);
    setImageFile(null);
    setImagePreview(null);
    setRemoveExistingImage(false);
    setPdfFile(null);
    setRemoveExistingPdf(false);
    setFormErrors([]);
    setFormOpen(true);
  };

  const openEditModal = (item: BrandRecord) => {
    setEditingItem(item);
    setForm({
      name: item.name,
      description: item.description || "",
      url: item.url || "",
    });
    setImageFile(null);
    setImagePreview(item.image || null);
    setRemoveExistingImage(false);
    setPdfFile(null);
    setRemoveExistingPdf(false);
    setFormErrors([]);
    setFormOpen(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!/\.(jpe?g|png|webp|svg|gif)$/i.test(file.name)) {
        setFormErrors(["Image must be JPG, PNG, WEBP, SVG, or GIF."]);
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setFormErrors(["Image must be 5 MB or smaller."]);
        return;
      }
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setRemoveExistingImage(false);
      setFormErrors([]);
    }
  };

  const handlePdfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!/\.pdf$/i.test(file.name)) {
        setFormErrors(["Document must be a PDF file."]);
        return;
      }
      if (file.size > 30 * 1024 * 1024) {
        setFormErrors(["PDF must be 30 MB or smaller."]);
        return;
      }
      setPdfFile(file);
      setRemoveExistingPdf(false);
      setFormErrors([]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    if (!form.name.trim()) {
      setFormErrors(["Brand name is required."]);
      return;
    }

    setSaving(true);
    setFormErrors([]);

    try {
      const formData = new FormData();
      if (editingItem) {
        formData.append("id", String(editingItem.id));
      }
      formData.append("name", form.name.trim());
      formData.append("description", form.description.trim());
      formData.append("url", form.url.trim());

      if (imageFile) {
        formData.append("image", imageFile);
      } else if (removeExistingImage) {
        formData.append("removeImage", "true");
      }

      if (pdfFile) {
        formData.append("pdf", pdfFile);
      } else if (removeExistingPdf) {
        formData.append("removePdf", "true");
      }

      const method = editingItem ? "PUT" : "POST";
      const res = await fetch("/api/brands", {
        method,
        credentials: "include",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setFormErrors(data.errors || [data.error || "Failed to save brand"]);
        return;
      }

      showSuccess(
        editingItem ? "Brand updated successfully!" : "Brand created successfully!"
      );
      setFormOpen(false);
      loadBrands();
    } catch {
      setFormErrors(["An unexpected error occurred while saving."]);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDeleteId || deleting) return;
    setDeleting(true);

    try {
      const res = await fetch(`/api/brands/${confirmDeleteId}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json();

      if (!res.ok) {
        showError(data.error || "Failed to delete brand");
        return;
      }

      showSuccess("Brand deleted successfully!");
      setConfirmDeleteId(null);
      loadBrands();
    } catch {
      showError("Network error while deleting brand");
    } finally {
      setDeleting(false);
    }
  };

  const filteredBrands = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return brands;
    return brands.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        (b.description && b.description.toLowerCase().includes(q)) ||
        (b.url && b.url.toLowerCase().includes(q))
    );
  }, [brands, search]);

  const columns: TableColumn<BrandRecord>[] = useMemo(
    () => [
      {
        name: "Logo / Image",
        width: "110px",
        cell: (row) => (
          <div className="py-2">
            {row.image ? (
              <div className="relative h-12 w-16 overflow-hidden rounded-md border border-border bg-surface-elevated flex items-center justify-center p-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={row.image}
                  alt={row.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ) : (
              <div className="h-12 w-16 rounded-md border border-border bg-surface-elevated flex items-center justify-center text-muted">
                <Award size={20} className="text-muted/60" />
              </div>
            )}
          </div>
        ),
      },
      {
        name: "Brand Name",
        selector: (row) => row.name,
        sortable: true,
        width: "200px",
        cell: (row) => (
          <div className="font-semibold text-foreground py-1">{row.name}</div>
        ),
      },
      {
        name: "Description",
        selector: (row) => row.description || "",
        sortable: true,
        cell: (row) => (
          <div className="text-sm text-muted line-clamp-2 max-w-md py-1">
            {row.description || <span className="text-muted/50 italic">No description</span>}
          </div>
        ),
      },
      {
        name: "Website URL",
        width: "200px",
        cell: (row) =>
          row.url ? (
            <a
              href={row.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline max-w-[180px] truncate"
              title={row.url}
            >
              <ExternalLink size={13} className="shrink-0" />
              <span className="truncate">{row.url.replace(/^https?:\/\//i, "")}</span>
            </a>
          ) : (
            <span className="text-xs text-muted/50 italic">—</span>
          ),
      },
      {
        name: "Brochure (PDF)",
        width: "140px",
        cell: (row) =>
          row.pdf ? (
            <a
              href={row.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md bg-primary/10 border border-primary/20 px-2 py-1 text-xs font-medium text-primary hover:bg-primary/20 transition"
              title="View PDF Brochure"
            >
              <FileText size={13} />
              <span>PDF</span>
            </a>
          ) : (
            <span className="text-xs text-muted/50 italic">—</span>
          ),
      },
      {
        name: "Actions",
        width: "130px",
        cell: (row) => (
          <AdminActionButtons
            onView={() => setViewItem(row)}
            onEdit={() => openEditModal(row)}
            onDelete={() => setConfirmDeleteId(row.id)}
          />
        ),
      },
    ],
    []
  );

  return (
    <AdminListLayout
      title="Brands Management"
      description="Manage brand partners, logos, official websites, and PDF brochures."
      totalCount={brands.length}
      onCreateClick={openCreateModal}
      createButtonLabel="Add Brand"
    >
      <ToastContainer toasts={toasts} onClose={removeToast} />

      <AdminTableSection
        columns={columns}
        data={filteredBrands}
        loading={loading}
        search={{
          value: search,
          onChange: setSearch,
          placeholder: "Search brands by name, description...",
        }}
        noDataMessage="No brands found. Click 'Add Brand' to create one."
        fullWidth
      />

      {/* CREATE / EDIT MODAL */}
      {formOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-xl rounded-xl border border-border bg-surface shadow-2xl overflow-hidden my-8">
            <div className="flex items-center justify-between border-b border-border px-6 py-4 bg-surface-elevated">
              <h2 className="text-lg font-bold text-foreground">
                {editingItem ? "Edit Brand" : "Add New Brand"}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="text-muted hover:text-foreground transition p-1"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {formErrors.length > 0 && (
                <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400 space-y-1">
                  {formErrors.map((err, i) => (
                    <div key={i}>• {err}</div>
                  ))}
                </div>
              )}

              <div>
                <label className={ADMIN_LABEL_CLASS}>
                  Brand Name <RequiredMark />
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Sigma Aldrich, Merck, Qualigens"
                  className={ADMIN_INPUT_CLASS}
                />
              </div>

              <div>
                <label className={ADMIN_LABEL_CLASS}>
                  Website URL <span className="text-xs text-muted font-normal">(opens in new tab)</span>
                </label>
                <input
                  type="text"
                  value={form.url}
                  onChange={(e) => setForm({ ...form, url: e.target.value })}
                  placeholder="https://www.brandwebsite.com"
                  className={ADMIN_INPUT_CLASS}
                />
              </div>

              <div>
                <label className={ADMIN_LABEL_CLASS}>Description</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Brief overview or description of the brand..."
                  className={`${ADMIN_INPUT_CLASS} resize-none`}
                />
              </div>

              {/* IMAGE UPLOAD */}
              <div>
                <label className={ADMIN_LABEL_CLASS}>Brand Logo / Image</label>
                <div className="mt-1 flex items-start gap-4">
                  {imagePreview && !removeExistingImage ? (
                    <div className="relative h-20 w-28 shrink-0 rounded-lg border border-border bg-surface-elevated p-1 flex items-center justify-center overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="max-h-full max-w-full object-contain"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImageFile(null);
                          setImagePreview(null);
                          setRemoveExistingImage(true);
                        }}
                        className="absolute top-1 right-1 rounded-full bg-red-600 p-1 text-white hover:bg-red-700 shadow-sm"
                        title="Remove image"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ) : (
                    <div className="h-20 w-28 shrink-0 rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center text-muted/60">
                      <ImageIcon size={24} />
                      <span className="text-[10px] mt-1">No image</span>
                    </div>
                  )}

                  <div className="flex-1 space-y-1">
                    <input
                      type="file"
                      id="brand-image-upload"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                    <label
                      htmlFor="brand-image-upload"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface-elevated px-3 py-2 text-xs font-medium text-foreground hover:bg-surface-elevated/80 transition"
                    >
                      <Upload size={14} />
                      {imagePreview ? "Change Logo" : "Upload Logo"}
                    </label>
                    <p className="text-[11px] text-muted">
                      Recommended: PNG, JPG, WEBP, or SVG under 5 MB.
                    </p>
                  </div>
                </div>
              </div>

              {/* PDF UPLOAD */}
              <div>
                <label className={ADMIN_LABEL_CLASS}>Catalog / Brochure (PDF)</label>
                <div className="mt-1 space-y-2">
                  {editingItem?.pdf && !removeExistingPdf && !pdfFile && (
                    <div className="flex items-center justify-between rounded-lg border border-border bg-surface-elevated px-3 py-2 text-xs">
                      <a
                        href={editingItem.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-primary hover:underline truncate max-w-xs"
                      >
                        <FileText size={14} className="shrink-0" />
                        <span className="truncate">Current PDF: {editingItem.pdf.split("/").pop()}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setRemoveExistingPdf(true)}
                        className="text-red-500 hover:text-red-600 p-1 text-xs"
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  {pdfFile && (
                    <div className="flex items-center justify-between rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-xs text-primary">
                      <div className="inline-flex items-center gap-1.5 truncate max-w-xs">
                        <FileText size={14} className="shrink-0" />
                        <span className="truncate">Selected: {pdfFile.name}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setPdfFile(null)}
                        className="text-muted hover:text-foreground p-1 text-xs"
                      >
                        Cancel
                      </button>
                    </div>
                  )}

                  <div className="flex items-center gap-3">
                    <input
                      type="file"
                      id="brand-pdf-upload"
                      accept="application/pdf"
                      onChange={handlePdfChange}
                      className="hidden"
                    />
                    <label
                      htmlFor="brand-pdf-upload"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface-elevated px-3 py-2 text-xs font-medium text-foreground hover:bg-surface-elevated/80 transition"
                    >
                      <Upload size={14} />
                      {pdfFile || (editingItem?.pdf && !removeExistingPdf)
                        ? "Replace PDF"
                        : "Upload PDF Brochure"}
                    </label>
                    <span className="text-[11px] text-muted">
                      Max file size: 30 MB.
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className={`px-4 py-2 ${ADMIN_SECONDARY_BTN_CLASS}`}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition disabled:opacity-60"
                >
                  {saving ? "Saving..." : editingItem ? "Update Brand" : "Create Brand"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW MODAL */}
      {viewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-xl border border-border bg-surface shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-border px-6 py-4 bg-surface-elevated">
              <h2 className="text-lg font-bold text-foreground">Brand Details</h2>
              <button
                type="button"
                onClick={() => setViewItem(null)}
                className="text-muted hover:text-foreground transition p-1"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-center p-4 bg-surface-elevated rounded-lg border border-border">
                {viewItem.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={viewItem.image}
                    alt={viewItem.name}
                    className="max-h-24 max-w-full object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-muted py-4">
                    <Award size={40} className="text-muted/50 mb-1" />
                    <span className="text-xs">No Logo Uploaded</span>
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground">{viewItem.name}</h3>
                {viewItem.url && (
                  <a
                    href={viewItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-primary hover:underline mt-1"
                  >
                    <ExternalLink size={14} />
                    <span>{viewItem.url}</span>
                  </a>
                )}
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                  Description
                </h4>
                <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                  {viewItem.description || "No description provided."}
                </p>
              </div>

              {viewItem.pdf && (
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
                    Catalog / Brochure
                  </h4>
                  <a
                    href={viewItem.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary/10 border border-primary/20 px-3 py-2 text-sm font-medium text-primary hover:bg-primary/20 transition"
                  >
                    <FileText size={16} />
                    <span>Download Brochure (PDF)</span>
                    <ExternalLink size={13} className="ml-1" />
                  </a>
                </div>
              )}

              <div className="pt-3 border-t border-border flex justify-end">
                <button
                  type="button"
                  onClick={() => setViewItem(null)}
                  className={`px-4 py-2 ${ADMIN_SECONDARY_BTN_CLASS}`}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRM DELETE DIALOG */}
      <ConfirmDialog
        open={confirmDeleteId !== null}
        title="Delete Brand"
        description="Are you sure you want to delete this brand? Any uploaded logo and PDF brochure will also be removed."
        confirmLabel={deleting ? "Deleting..." : "Delete"}
        cancelLabel="Cancel"
        confirmTone="danger"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDeleteId(null)}
      />
    </AdminListLayout>
  );
}
