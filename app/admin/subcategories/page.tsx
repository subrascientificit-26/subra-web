"use client";

import { useEffect, useState } from "react";

import {
  FaEdit,
  FaTrash,
  FaImage,
  FaPlus,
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

  // LOAD SUBCATEGORIES

  const load = async () => {
    try {
      const res = await fetch(
        "/api/subcategory"
      );

      setSubcategories(await res.json());
    } catch {
      setError(
        "Failed to load subcategories"
      );
    }
  };

  // LOAD CATEGORIES

  const loadCategories = async () => {
    try {
      const res = await fetch(
        "/api/category"
      );

      setCategories(await res.json());
    } catch {
      setError("Failed to load categories");
    }
  };

  useEffect(() => {
    load();

    loadCategories();
  }, []);

  const resetForm = () => {
    setName("");

    setDescription("");

    setCategoryId("");

    setImage(null);

    setImagePreview(null);

    setEditingId(null);

    setError("");
  };

  const showError = (msg: string) => {
    setError(msg);

    setTimeout(() => {
      setError("");
    }, 3000);
  };

  const showSuccess = (msg: string) => {
    setSuccess(msg);

    setTimeout(() => {
      setSuccess("");
    }, 3000);
  };

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      setImage(file);

      const reader = new FileReader();

      reader.onloadend = () => {
        setImagePreview(
          reader.result as string
        );
      };

      reader.readAsDataURL(file);
    }
  };

  // SAVE

  const handleSave = async () => {
    setError("");

    setSuccess("");

    if (!categoryId) {
      showError("Please select category");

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
      const formData = new FormData();

      if (editingId) {
        formData.append(
          "id",
          String(editingId)
        );
      }

      formData.append("name", name);

      formData.append(
        "description",
        description
      );

      formData.append(
        "categoryId",
        categoryId
      );

      if (image) {
        formData.append("image", image);
      }

      const res = await fetch(
        "/api/subcategory",
        {
          method: editingId
            ? "PUT"
            : "POST",
          body: formData,
        }
      );

      const data = await res.json();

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

  // EDIT

  const handleEdit = (item: any) => {
    setEditingId(item.id);

    setName(item.name);

    setDescription(
      item.description || ""
    );

    setCategoryId(
      String(item.categoryId)
    );

    setImagePreview(item.image || null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // DELETE

  const handleDelete = (id: number) => {
    setConfirmDeleteId(id);
  };

  const handleConfirmDelete = async () => {
    if (confirmDeleteId === null)
      return;

    try {
      const res = await fetch(
        `/api/subcategory?id=${confirmDeleteId}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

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

      setConfirmDeleteId(null);

      load();
    } catch (err: any) {
      showError(
        err.message ||
          "Delete failed"
      );
    }
  };

  const inputClass =
    "w-full h-11 rounded-xl bg-[#0f172a] border border-[#1e293b] px-4 text-sm text-white placeholder:text-[#64748b] outline-none focus:border-[#2563eb]";

  const textareaClass =
    "w-full rounded-xl bg-[#0f172a] border border-[#1e293b] px-4 py-3 text-sm text-white placeholder:text-[#64748b] outline-none focus:border-[#2563eb]";

  return (
    <div className="min-h-screen bg-[#020817] p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}

        <div
          className="
            flex flex-col lg:flex-row
            lg:items-center lg:justify-between
            gap-4 mb-6
          "
        >
          <div>
            <h1
              className="
                text-2xl lg:text-3xl
                font-bold text-white
              "
            >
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
              size={17}
              className="text-[#94a3b8]"
            />

            <span className="text-[#94a3b8] text-sm">
              Total :
            </span>

            <span className="text-white font-semibold text-sm">
              {subcategories.length}
            </span>
          </div>
        </div>

        {/* ERROR */}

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

        {/* SUCCESS */}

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

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          {/* FORM */}

          <div
            className="
              xl:col-span-1
              h-fit
              rounded-2xl
              bg-[#0b1220]
              border border-[#1e293b]
              p-5
              sticky top-5
            "
          >
            <div className="flex items-center gap-2 mb-5">
              <FolderTree
                size={18}
                className="text-[#38bdf8]"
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
                <label className="block text-sm text-[#cbd5e1] mb-2">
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
                <label className="block text-sm text-[#cbd5e1] mb-2">
                  Subcategory Name
                </label>

                <input
                  placeholder="Enter subcategory name"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  className={inputClass}
                />
              </div>

              {/* DESCRIPTION */}

              <div>
                <label className="block text-sm text-[#cbd5e1] mb-2">
                  Description
                </label>

                <textarea
                  rows={4}
                  placeholder="Enter description"
                  value={description}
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
                <label className="block text-sm text-[#cbd5e1] mb-2">
                  Image
                </label>

                {imagePreview ? (
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="
                        w-full
                        h-44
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
                        absolute top-2 right-2
                        h-8 w-8
                        rounded-lg
                        bg-red-600
                        text-white
                        flex items-center justify-center
                      "
                    >
                      <FaTrash size={12} />
                    </button>
                  </div>
                ) : (
                  <label
                    className="
                      flex flex-col items-center justify-center
                      gap-2
                      rounded-xl
                      border border-dashed border-[#334155]
                      bg-[#0f172a]
                      py-8
                      cursor-pointer
                      hover:border-[#2563eb]
                      transition
                    "
                  >
                    <FaImage
                      size={28}
                      className="text-[#64748b]"
                    />

                    <p className="text-sm text-[#94a3b8]">
                      Upload Image
                    </p>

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

              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="
                    flex-1
                    h-11
                    rounded-xl
                    bg-[#2563eb]
                    hover:bg-[#1d4ed8]
                    text-white
                    text-sm
                    font-medium
                    transition-all duration-300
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
                    onClick={resetForm}
                    className="
                      flex-1
                      h-11
                      rounded-xl
                      bg-[#0f172a]
                      border border-[#1e293b]
                      hover:border-[#334155]
                      text-white
                      text-sm
                      font-medium
                      transition-all duration-300
                    "
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* LIST */}

          <div className="xl:col-span-2">
            {subcategories.length === 0 ? (
              <div
                className="
                  rounded-2xl
                  border border-[#1e293b]
                  bg-[#0b1220]
                  py-20
                  text-center
                "
              >
                <h3 className="text-white text-lg font-semibold">
                  No subcategories found
                </h3>

                <p className="text-[#94a3b8] text-sm mt-2">
                  Create your first subcategory
                </p>
              </div>
            ) : (
              <div
                className="
                  grid
                  grid-cols-1
                  md:grid-cols-2
                  gap-4
                "
              >
                {subcategories.map(
                  (sub: any) => (
                    <div
                      key={sub.id}
                      className="
                        rounded-2xl
                        overflow-hidden
                        bg-[#0b1220]
                        border border-[#1e293b]
                        hover:border-[#2563eb]
                        transition-all duration-300
                      "
                    >
                      {/* IMAGE */}

                      <div className="h-44 bg-[#020617]">
                        <img
                          src={
                            sub.image ||
                            "/no-image.png"
                          }
                          alt={sub.name}
                          className="
                            h-full
                            w-full
                            object-cover
                          "
                        />
                      </div>

                      {/* CONTENT */}

                      <div className="p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3
                              className="
                                text-white
                                font-semibold
                                text-lg
                                line-clamp-1
                              "
                            >
                              {sub.name}
                            </h3>

                            <p
                              className="
                                text-sm
                                text-[#94a3b8]
                                mt-1
                                line-clamp-2
                              "
                            >
                              {sub.description ||
                                "No description"}
                            </p>
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() =>
                                handleEdit(
                                  sub
                                )
                              }
                              className="
                                h-9 w-9
                                rounded-lg
                                bg-[#2563eb]
                                hover:bg-[#1d4ed8]
                                text-white
                                flex items-center justify-center
                              "
                            >
                              <FaEdit
                                size={12}
                              />
                            </button>

                            <button
                              onClick={() =>
                                handleDelete(
                                  sub.id
                                )
                              }
                              className="
                                h-9 w-9
                                rounded-lg
                                bg-red-600
                                hover:bg-red-700
                                text-white
                                flex items-center justify-center
                              "
                            >
                              <FaTrash
                                size={12}
                              />
                            </button>
                          </div>
                        </div>

                        {/* CATEGORY */}

                        <div className="mt-4">
                          <span
                            className="
                              inline-flex items-center
                              rounded-lg
                              bg-[#172033]
                              px-3 py-1
                              text-xs
                              text-[#cbd5e1]
                            "
                          >
                            {
                              sub.category
                                ?.name
                            }
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}