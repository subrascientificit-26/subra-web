"use client";

import { useEffect, useState, useMemo } from "react";
import DataTable from "react-data-table-component";
import { useRouter } from "next/navigation";

import {
  FaEdit,
  FaTrash,
  FaImage,
  FaSearch,
  FaEye,
} from "react-icons/fa";

import {
  FolderTree,
  Layers3,
} from "lucide-react";

import ConfirmDialog from "@/components/ConfirmDialog";

export default function SubCategoryPage() {
  const [subcategories, setSubcategories] =
    useState<any[]>([]);

  const [categories, setCategories] =
    useState<any[]>([]);

  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [name, setName] = useState("");

  const [description, setDescription] =
    useState("");

  const [categoryId, setCategoryId] =
    useState("");

  const [image, setImage] =
    useState<File | null>(null);

  const [imagePreview, setImagePreview] =
    useState<string | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const [confirmDeleteId, setConfirmDeleteId] =
    useState<number | null>(null);

  const [search, setSearch] =
    useState("");

  const router = useRouter();

  // =========================
  // LOAD SUBCATEGORIES
  // =========================

  const load = async () => {
    try {
      const res = await fetch("/api/subcategory");

      const data = await res.json();

      console.log("SUBCATEGORY DATA", data);

      setSubcategories(
        Array.isArray(data) ? data : []
      );
    } catch {
      setError("Failed to load subcategories");
    }
  };

  // =========================
  // LOAD CATEGORIES
  // =========================

  const loadCategories =
    async () => {
      try {
        const res = await fetch(
          "/api/category"
        );

        const data =
          await res.json();

        setCategories(
          Array.isArray(data)
            ? data
            : []
        );
      } catch {
        setError(
          "Failed to load categories"
        );
      }
    };

  useEffect(() => {
    load();
    loadCategories();
  }, []);

  // =========================
  // SEARCH FILTER
  // =========================

  const filteredSubcategories =
    useMemo(() => {
      return subcategories.filter(
        (sub) =>
          [
            sub.name,
            sub.description,
            sub.category?.name,
          ]
            .filter(Boolean)
            .some((value) =>
              value
                .toString()
                .toLowerCase()
                .includes(
                  search.toLowerCase()
                )
            )
      );
    }, [subcategories, search]);

  // =========================
  // DATATABLE COLUMNS
  // =========================

  const columns = [
  {
    id: "image",
    name: "Image",
    width: "90px",
    cell: (row: any) => (
      <img
        src={row.image || "/noimage.jpg"}
        alt={row.name}
        className="w-12 h-12 rounded-lg object-cover"
      />
    ),
  },

  {
    id: "sub-id",
    name: "ID",
    selector: (row: any) => row.id,
    sortable: true,
    width: "80px",
  },

  {
    id: "sub-name",
    name: "Subcategory",
    selector: (row: any) => row.name,
    sortable: true,
  },

  {
    id: "category-name",
    name: "Category",
    selector: (row: any) => row.category?.name || "-",
    sortable: true,
  },

  {
    id: "description",
    name: "Description",
    selector: (row: any) => row.description || "-",
    grow: 2,
  },

  {
    id: "actions",
    name: "Actions",
    center: true,
    cell: (row: any) => (
      <div className="flex gap-2">
        ...
      </div>
    ),
  },
];

  // =========================
  // TABLE STYLES
  // =========================

  const customStyles = {
    rows: {
      style: {
        backgroundColor:
          "#0b1220",
        color: "#fff",
        minHeight: "65px",
      },
    },

    headCells: {
      style: {
        backgroundColor:
          "#111827",
        color: "#94a3b8",
        fontWeight: "700",
        fontSize: "14px",
      },
    },

    cells: {
      style: {
        color: "#fff",
      },
    },

    pagination: {
      style: {
        backgroundColor:
          "#0b1220",
        color: "#fff",
        borderTop:
          "1px solid #1e293b",
      },
    },
  };
  // =========================
  // RESET FORM
  // =========================

  const resetForm = () => {
    setName("");
    setDescription("");
    setCategoryId("");
    setImage(null);
    setImagePreview(null);
    setEditingId(null);
    setError("");
  };

  // =========================
  // ALERT HELPERS
  // =========================

  const showError = (
    msg: string
  ) => {
    setError(msg);

    setTimeout(() => {
      setError("");
    }, 3000);
  };

  const showSuccess = (
    msg: string
  ) => {
    setSuccess(msg);

    setTimeout(() => {
      setSuccess("");
    }, 3000);
  };

  // =========================
  // IMAGE CHANGE
  // =========================

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file =
      e.target.files?.[0];

    if (!file) return;

    setImage(file);

    const reader =
      new FileReader();

    reader.onloadend = () => {
      setImagePreview(
        reader.result as string
      );
    };

    reader.readAsDataURL(file);
  };

  // =========================
  // SAVE
  // =========================

  const handleSave =
    async () => {
      setError("");
      setSuccess("");

      if (!categoryId) {
        showError(
          "Please select category"
        );

        return;
      }

      if (!name.trim()) {
        showError(
          "Subcategory name is required"
        );

        return;
      }

      setLoading(true);

      try {
        const formData =
          new FormData();

        if (editingId) {
          formData.append(
            "id",
            String(editingId)
          );
        }

        formData.append(
          "name",
          name
        );

        formData.append(
          "description",
          description
        );

        formData.append(
          "categoryId",
          categoryId
        );

        if (image) {
          formData.append(
            "image",
            image
          );
        }

        const res =
          await fetch(
            "/api/subcategory",
            {
              method: editingId
                ? "PUT"
                : "POST",
              body: formData,
            }
          );

        const data =
          await res.json();

        if (!res.ok) {
          showError(
            data.error ||
            "Failed to save subcategory"
          );

          return;
        }

        showSuccess(
          editingId
            ? "Subcategory updated successfully"
            : "Subcategory created successfully"
        );

        resetForm();

        load();
      } catch (err: any) {
        showError(
          err.message ||
          "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

  // =========================
  // EDIT
  // =========================

  const handleEdit = (
    item: any
  ) => {
    router.push(
      `/admin/subcategories/edit/${item.id}`,
      {
        scroll: false,
      }
    );
  };

  const handleView = (
    item: any
  ) => {
    router.push(
      `/admin/subcategories/view/${item.id}`,
      {
        scroll: false,
      }
    );
  };

  // =========================
  // DELETE
  // =========================

  const handleDelete = (
    id: number
  ) => {
    setConfirmDeleteId(id);
  };

  const handleConfirmDelete =
    async () => {
      if (
        confirmDeleteId === null
      )
        return;

      try {
        const res =
          await fetch(
            `/api/subcategory?id=${confirmDeleteId}`,
            {
              method: "DELETE",
            }
          );

        const data =
          await res.json();

        if (!res.ok) {
          showError(
            data.error ||
            "Failed to delete"
          );

          return;
        }

        showSuccess(
          "Subcategory deleted successfully"
        );

        setConfirmDeleteId(
          null
        );

        load();
      } catch (err: any) {
        showError(
          err.message ||
          "Delete failed"
        );
      }
    };

  // =========================
  // INPUT STYLES
  // =========================

  const inputClass =
    `
    w-full
    h-10
    rounded-xl
    bg-[#0f172a]
    border border-[#1e293b]
    px-3
    text-sm
    text-white
    placeholder:text-[#64748b]
    outline-none
    focus:border-[#2563eb]
  `;

  const textareaClass =
    `
    w-full
    rounded-xl
    bg-[#0f172a]
    border border-[#1e293b]
    px-4 py-3
    text-sm
    text-white
    placeholder:text-[#64748b]
    outline-none
    focus:border-[#2563eb]
  `;
  return (
    <div className="min-h-screen bg-[#020817] p-3">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-4">
          <div>
            <h1 className="text-3xl font-bold text-white">
              Subcategories
            </h1>

            <p className="text-[#94a3b8] mt-1">
              Manage your subcategories
            </p>
          </div>

          <div
            className="
              bg-[#0f172a]
              border border-[#1e293b]
              rounded-xl
              px-4 py-3
              flex items-center gap-3
            "
          >
            <Layers3
              size={18}
              className="text-cyan-400"
            />

            <div>
              <p className="text-xs text-[#94a3b8]">
                Total
              </p>

              <h3 className="text-white font-semibold">
                {subcategories.length}
              </h3>
            </div>
          </div>
        </div>

        {/* ALERTS */}

        {error && (
          <div
            className="
              mb-4
              rounded-xl
              border border-red-500/30
              bg-red-500/10
              px-4 py-3
              text-red-300
              text-sm
            "
          >
            {error}
          </div>
        )}

        {success && (
          <div
            className="
              mb-4
              rounded-xl
              border border-green-500/30
              bg-green-500/10
              px-4 py-3
              text-green-300
              text-sm
            "
          >
            {success}
          </div>
        )}

        {/* DELETE DIALOG */}

        <ConfirmDialog
          open={confirmDeleteId !== null}
          title="Delete Subcategory"
          description="Are you sure want to delete this subcategory?"
          confirmLabel="Delete"
          onConfirm={handleConfirmDelete}
          onCancel={() =>
            setConfirmDeleteId(null)
          }
        />

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">

          {/* LEFT FORM */}

          <div
            className="
              xl:col-span-1
              rounded-2xl
              bg-[#0b1220]
              border border-[#1e293b]
              p-4
              h-fit
              sticky top-5
            "
          >
            <div className="flex items-center gap-2 mb-4">
              <FolderTree
                size={18}
                className="text-cyan-400"
              />

              <h2 className="text-white font-semibold">
                {editingId
                  ? "Edit Subcategory"
                  : "Create Subcategory"}
              </h2>
            </div>

            <div className="space-y-4">

              {/* CATEGORY */}

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Category
                </label>

                <select
                  value={categoryId}
                  onChange={(e) =>
                    setCategoryId(
                      e.target.value
                    )
                  }
                  className={inputClass}
                >
                  <option value="">
                    Select Category
                  </option>

                  {categories.map(
                    (cat: any) => (
                      <option
                        key={cat.id}
                        value={cat.id}
                      >
                        {cat.name}
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* NAME */}

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Name
                </label>

                <input
                  value={name}
                  placeholder="Enter name"
                  onChange={(e) =>
                    setName(
                      e.target.value
                    )
                  }
                  className={inputClass}
                />
              </div>

              {/* DESCRIPTION */}

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Description
                </label>

                <textarea
                  rows={3}
                  value={description}
                  placeholder="Description"
                  onChange={(e) =>
                    setDescription(
                      e.target.value
                    )
                  }
                  className={textareaClass}
                />
              </div>

              {/* IMAGE */}

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  Image
                </label>

                {imagePreview ? (
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="
                        w-full
                        h-40
                        rounded-xl
                        object-cover
                        border border-[#1e293b]
                      "
                    />

                    <button
                      onClick={() => {
                        setImage(null);
                        setImagePreview(
                          null
                        );
                      }}
                      className="
                        absolute
                        top-2
                        right-2
                        h-8
                        w-8
                        rounded-lg
                        bg-red-600
                        text-white
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <FaTrash
                        size={12}
                      />
                    </button>
                  </div>
                ) : (
                  <label
                    className="
                      flex
                      flex-col
                      items-center
                      justify-center
                      gap-2
                      py-6
                      rounded-xl
                      border
                      border-dashed
                      border-[#334155]
                      bg-[#0f172a]
                      cursor-pointer
                    "
                  >
                    <FaImage
                      size={18}
                      className="text-slate-500"
                    />

                    <span className="text-sm text-slate-400">
                      Upload Image
                    </span>

                    <input
                      type="file"
                      accept="image/*"
                      onChange={
                        handleImageChange
                      }
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* BUTTONS */}

              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="
                    flex-1
                    h-10
                    rounded-xl
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    font-medium
                    disabled:opacity-50
                  "
                >
                  {loading
                    ? "Saving..."
                    : editingId
                      ? "Update"
                      : "Create"}
                </button>

                {editingId && (
                  <button
                    onClick={
                      resetForm
                    }
                    className="
                      flex-1
                      h-10
                      rounded-xl
                      bg-slate-800
                      border
                      border-slate-700
                      text-white
                    "
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}

          <div className="xl:col-span-3">

            {/* SEARCH */}

            <div className="mb-4">
              <div className="relative">
                <FaSearch
                  className="
                    absolute
                    left-3
                    top-1/2
                    -translate-y-1/2
                    text-slate-500
                  "
                />

                <input
                  type="text"
                  placeholder="Search subcategories..."
                  value={search}
                  onChange={(e) =>
                    setSearch(
                      e.target.value
                    )
                  }
                  className="
                    w-full
                    h-11
                    pl-10
                    pr-4
                    rounded-xl
                    bg-[#0f172a]
                    border
                    border-[#1e293b]
                    text-white
                    placeholder:text-slate-500
                    outline-none
                  "
                />
              </div>
            </div>

            {/* TABLE */}

            <div
              className="
                rounded-2xl
                border
                border-[#1e293b]
                overflow-hidden
                bg-[#0b1220]
              "
            >
              <DataTable
                columns={columns}
                data={filteredSubcategories.map(
                  (item, index) => ({
                    ...item,
                    uniqueKey: `${item.id}-${index}`,
                  })
                )}
                keyField="uniqueKey"
                pagination
                responsive
                customStyles={customStyles}
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}