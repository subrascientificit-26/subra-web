"use client";

import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaImage } from "react-icons/fa";
import ConfirmDialog from "@/components/ConfirmDialog";

export default function CategoryPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [errorId, setErrorId] = useState(0);
  const [successId, setSuccessId] = useState(0);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const load = async () => {
    try {
      const res = await fetch("/api/category");
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      setError("Failed to load categories");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setName("");
    setDescription("");
    setImage(null);
    setImagePreview(null);
    setEditingId(null);
    setError("");
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const showError = (msg: string) => {
    setError(msg);
    const id = Date.now();
    setErrorId(id);
    setTimeout(() => {
      if (errorId === id) setError("");
    }, 3000);
  };

  const showSuccess = (msg: string) => {
    setSuccess(msg);
    const id = Date.now();
    setSuccessId(id);
    setTimeout(() => {
      if (successId === id) setSuccess("");
    }, 3000);
  };

  const handleSave = async () => {
    setError("");
    setSuccess("");

    if (!name.trim()) {
      showError("Category name is required");
      return;
    }

    if (name.trim().length < 3) {
      showError("Category name must be at least 3 characters");
      return;
    }

    if (name.trim().length > 50) {
      showError("Category name must not exceed 50 characters");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      if (editingId) formData.append("id", String(editingId));
      if (image) formData.append("image", image);

      const res = await fetch("/api/category", {
        method: editingId ? "PUT" : "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        showError(data.error || "Failed to save category");
        setLoading(false);
        return;
      }

      showSuccess(editingId ? "Category updated!" : "Category created!");
      resetForm();
      load();
    } catch (err: any) {
      showError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (cat: any) => {
    setEditingId(cat.id);
    setName(cat.name);
    setDescription(cat.description || "");
    setImagePreview(cat.image || null);
  };

  const handleDelete = (id: number) => {
    setConfirmDeleteId(id);
  };

  const handleConfirmDelete = async () => {
    if (confirmDeleteId === null) return;

    try {
      const res = await fetch(`/api/category?id=${confirmDeleteId}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        showError(data.error || "Failed to delete");
        setConfirmDeleteId(null);
        return;
      }

      showSuccess("Category deleted!");
      setConfirmDeleteId(null);
      load();
    } catch (err: any) {
      showError(err.message || "Failed to delete");
      setConfirmDeleteId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Categories</h1>
          <p className="text-slate-400">Manage your product categories</p>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-4 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-200">
            ⚠ {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-4 bg-green-500/20 border border-green-500 rounded-lg text-green-200">
            ✓ {success}
          </div>
        )}

        <ConfirmDialog
          open={confirmDeleteId !== null}
          title="Delete category"
          description="This action will remove the category. You can still recreate it later if needed."
          confirmLabel="Delete"
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmDeleteId(null)}
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-4">
              {editingId ? "Edit Category" : "Add Category"}
            </h2>

            <div className="space-y-4">
              {/* Name */}
              <input
                placeholder="Category name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
              />

              {/* Description */}
              <textarea
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
              />

              {/* Image */}
              <div className="border-2 border-dashed border-slate-600 rounded-lg p-4">
                {imagePreview ? (
                  <div className="space-y-2">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-32 object-cover rounded"
                    />
                    <button
                      onClick={() => {
                        setImage(null);
                        setImagePreview(null);
                      }}
                      className="text-sm text-red-400 hover:text-red-300"
                    >
                      Remove image
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center gap-2 cursor-pointer">
                    <FaImage className="text-slate-500 text-2xl" />
                    <span className="text-sm text-slate-400">Click to upload image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold px-4 py-2 rounded transition"
                >
                  {loading ? "Saving..." : editingId ? "Update" : "Create"}
                </button>
                {editingId && (
                  <button
                    onClick={resetForm}
                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold px-4 py-2 rounded transition"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* List */}
          <div className="lg:col-span-2">
            <div className="space-y-3">
              {categories.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  No categories yet. Create one to get started!
                </div>
              ) : (
                categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="bg-slate-800 border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition"
                  >
                    <div className="flex gap-4">
                      {cat.image && (
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-20 h-20 rounded object-cover"
                        />
                      )}

                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white">{cat.name}</h3>
                        <p className="text-sm text-slate-400 mb-2">{cat.description}</p>
                        <div className="flex items-center gap-4">
                          <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-300">
                            {cat.subcategories?.length || 0} subcategories
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2 h-fit">
                        <button
                          onClick={() => handleEdit(cat)}
                          className="bg-yellow-600 hover:bg-yellow-700 text-white p-2 rounded transition"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(cat.id)}
                          className="bg-red-600 hover:bg-red-700 text-white p-2 rounded transition"
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}