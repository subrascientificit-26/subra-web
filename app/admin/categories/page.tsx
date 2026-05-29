"use client";

import { useEffect, useState } from "react";

import {
  FaEdit,
  FaTrash,
  FaImage,
} from "react-icons/fa";

import {
  ArrowUpDown,
  Layers3,
  Plus,
} from "lucide-react";

import ConfirmDialog from "@/components/ConfirmDialog";

export default function CategoryPage() {
  const [categories, setCategories] =
    useState<any[]>([]);

  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [name, setName] = useState("");

  const [description, setDescription] =
    useState("");

  const [image, setImage] =
    useState<File | null>(null);

  const [imagePreview, setImagePreview] =
    useState<string | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] =
    useState("");

  const [confirmDeleteId, setConfirmDeleteId] =
    useState<number | null>(null);

  // LOAD

  const load = async () => {
    try {
      const res = await fetch("/api/category", {
        cache: "no-store",
      });

      const data = await res.json();

      setCategories(
        Array.isArray(data) ? data : []
      );
    } catch {
      setError("Failed to load categories");
    }
  };

  useEffect(() => {
    load();
  }, []);

  // RESET

  const resetForm = () => {
    setName("");
    setDescription("");
    setImage(null);
    setImagePreview(null);
    setEditingId(null);
  };

  // IMAGE

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      setImage(file);

      const reader = new FileReader();

      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };

      reader.readAsDataURL(file);
    }
  };

  // ALERT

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

  // SAVE

  const handleSave = async () => {
    setError("");
    setSuccess("");

    if (!name.trim()) {
      showError("Category name is required");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("name", name);

      formData.append(
        "description",
        description
      );

      if (editingId) {
        formData.append(
          "id",
          String(editingId)
        );
      }

      if (image) {
        formData.append("image", image);
      }

      const res = await fetch("/api/category", {
        method: editingId ? "PUT" : "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        showError(
          data.error || "Failed to save category"
        );

        return;
      }

      showSuccess(
        editingId
          ? "Category updated successfully"
          : "Category created successfully"
      );

      resetForm();

      load();
    } catch (err: any) {
      showError(
        err.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  // EDIT

  const handleEdit = (cat: any) => {
    setEditingId(cat.id);

    setName(cat.name);

    setDescription(cat.description || "");

    setImagePreview(cat.image || null);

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
    if (!confirmDeleteId) return;

    try {
      const res = await fetch(
        `/api/category?id=${confirmDeleteId}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (!res.ok) {
        showError(
          data.error || "Delete failed"
        );

        return;
      }

      showSuccess(
        "Category deleted successfully"
      );

      setConfirmDeleteId(null);

      load();
    } catch (err: any) {
      showError(
        err.message || "Delete failed"
      );
    }
  };

  const inputClass =
    "w-full bg-[#0f172a] border border-[#1e293b] rounded-xl h-11 px-4 text-white placeholder:text-[#64748b] outline-none focus:border-[#2563eb] text-sm";

  return (
    <div className="min-h-screen bg-[#020817] p-4 lg:p-6">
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
            Categories
          </h1>

          <p className="text-[#94a3b8] mt-1">
            Manage your categories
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
            className="text-[#60a5fa]"
          />

          <div>
            <p className="text-xs text-[#94a3b8]">
              Total
            </p>

            <h3 className="text-white font-semibold">
              {categories.length}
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
          "
        >
          {success}
        </div>
      )}

      {/* DELETE */}

      <ConfirmDialog
        open={confirmDeleteId !== null}
        title="Delete Category"
        description="Are you sure want to delete this category?"
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() =>
          setConfirmDeleteId(null)
        }
      />

      {/* FORM */}

      <div
        className="
          mb-6
          bg-[#0b1220]
          border border-[#1e293b]
          rounded-2xl
          p-5
        "
      >
        <div className="grid lg:grid-cols-3 gap-4">
          {/* NAME */}

          <div>
            <label className="block text-sm text-[#cbd5e1] mb-2">
              Category Name
            </label>

            <input
              type="text"
              placeholder="Enter category name"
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

            <input
              type="text"
              placeholder="Enter description"
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              className={inputClass}
            />
          </div>

          {/* IMAGE */}

          <div>
            <label className="block text-sm text-[#cbd5e1] mb-2">
              Category Image
            </label>

            <label
              className="
                h-11
                rounded-xl
                border border-dashed border-[#334155]
                bg-[#0f172a]
                hover:border-[#2563eb]
                px-4
                flex items-center gap-3
                cursor-pointer
                transition
              "
            >
              <FaImage className="text-[#64748b]" />

              <span className="text-sm text-[#94a3b8]">
                {image
                  ? image.name
                  : "Upload image"}
              </span>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* PREVIEW */}

        {imagePreview && (
          <div className="mt-4">
            <img
              src={imagePreview}
              alt="Preview"
              className="
                h-32 w-32
                rounded-xl
                object-cover
                border border-[#1e293b]
              "
            />
          </div>
        )}

        {/* ACTIONS */}

        <div className="flex gap-2 mt-5">
          <button
            onClick={handleSave}
            disabled={loading}
            className="
              h-10
              px-5
              rounded-xl
              bg-[#2563eb]
              hover:bg-[#1d4ed8]
              disabled:opacity-50
              text-white
              text-sm
              font-medium
              transition
              inline-flex items-center gap-2
            "
          >
            <Plus size={14} />

            {loading
              ? "Saving..."
              : editingId
              ? "Update Category"
              : "Create Category"}
          </button>

          {editingId && (
            <button
              onClick={resetForm}
              className="
                h-10
                px-5
                rounded-xl
                bg-[#172033]
                border border-[#1e293b]
                text-white
                text-sm
                hover:border-[#334155]
              "
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* LIST */}

      {categories.length === 0 ? (
        <div
          className="
            bg-[#0b1220]
            border border-[#1e293b]
            rounded-2xl
            p-12
            text-center
            text-[#94a3b8]
          "
        >
          No categories found
        </div>
      ) : (
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
            gap-4
          "
        >
          {categories.map((cat: any) => (
            <div
              key={cat.id}
              className="
                bg-[#0b1220]
                border border-[#1e293b]
                rounded-2xl
                overflow-hidden
                hover:border-[#2563eb]
                transition-all duration-300
              "
            >
              {/* IMAGE */}

              <div className="h-[170px] bg-[#020617]">
                <img
                  src={
                    cat.image ||
                    "/no-image.png"
                  }
                  alt={cat.name}
                  className="
                    w-full h-full
                    object-cover
                  "
                />
              </div>

              {/* CONTENT */}

              <div className="p-4">
                <h2
                  className="
                    text-white
                    font-semibold
                    text-lg
                    line-clamp-1
                  "
                >
                  {cat.name}
                </h2>

                <p
                  className="
                    text-sm
                    text-[#94a3b8]
                    mt-2
                    line-clamp-2
                    min-h-[40px]
                  "
                >
                  {cat.description ||
                    "No description"}
                </p>

                {/* SUB CATEGORY */}

                <div className="mt-3">
                  <span
                    className="
                      text-xs
                      bg-[#172033]
                      text-[#cbd5e1]
                      px-3 py-1
                      rounded-full
                    "
                  >
                    {cat.subcategories
                      ?.length || 0}{" "}
                    Subcategories
                  </span>
                </div>

                {/* BUTTONS */}

                <div className="mt-4 flex gap-2">
                  {/* EDIT */}

                  <button
                    onClick={() =>
                      handleEdit(cat)
                    }
                    className="
                      flex-1
                      h-9
                      rounded-xl
                      bg-[#2563eb]
                      hover:bg-[#1d4ed8]
                      text-white
                      flex items-center
                      justify-center
                      gap-2
                      text-sm
                      transition-all duration-300
                    "
                  >
                    <FaEdit size={12} />
                    Edit
                  </button>

                  {/* DELETE */}

                  <button
                    onClick={() =>
                      handleDelete(cat.id)
                    }
                    className="
                      flex-1
                      h-9
                      rounded-xl
                      bg-[#dc2626]
                      hover:bg-[#b91c1c]
                      text-white
                      flex items-center
                      justify-center
                      gap-2
                      text-sm
                      transition-all duration-300
                    "
                  >
                    <FaTrash size={12} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}