"use client";

import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaImage } from "react-icons/fa";
import ConfirmDialog from "@/components/ConfirmDialog";

export default function SubCategoryPage() {
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [errorId, setErrorId] = useState(0);
  const [successId, setSuccessId] = useState(0);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  // LOAD SUBCATEGORIES
  const load = async () => {
    try {
      const res = await fetch("/api/subcategory");
      setSubcategories(await res.json());
    } catch (err) {
      setError("Failed to load subcategories");
    }
  };

  // LOAD CATEGORIES
  const loadCategories = async () => {
    try {
      const res = await fetch("/api/category");
      setCategories(await res.json());
    } catch (err) {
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

  // SAVE (CREATE / UPDATE)
  const handleSave = async () => {
    setError("");
    setSuccess("");

    if (!name.trim()) {
      showError("Subcategory name is required");
      return;
    }

    if (name.trim().length < 3) {
      showError("Subcategory name must be at least 3 characters");
      return;
    }

    if (name.trim().length > 50) {
      showError("Subcategory name must not exceed 50 characters");
      return;
    }

    if (!categoryId) {
      showError("Please select a category");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      if (editingId) formData.append("id", String(editingId));
      formData.append("name", name);
      formData.append("description", description);
      formData.append("categoryId", categoryId);
      if (image) formData.append("image", image);

      const res = await fetch("/api/subcategory", {
        method: editingId ? "PUT" : "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        showError(data.error || "Failed to save subcategory");
        setLoading(false);
        return;
      }

      showSuccess(editingId ? "Subcategory updated!" : "Subcategory created!");
      resetForm();
      load();
      loadCategories();
    } catch (err: any) {
      showError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  // EDIT
  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setName(item.name);
    setDescription(item.description || "");
    setCategoryId(String(item.categoryId));
    setImagePreview(item.image || null);
  };

  // DELETE
  const handleDelete = (id: number) => {
    setConfirmDeleteId(id);
  };

  const handleConfirmDelete = async () => {
    if (confirmDeleteId === null) return;

    try {
      const res = await fetch(`/api/subcategory?id=${confirmDeleteId}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        showError(data.error || "Failed to delete");
        setConfirmDeleteId(null);
        return;
      }

      showSuccess("Subcategory deleted!");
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
          <h1 className="text-4xl font-bold text-white mb-2">Subcategories</h1>
          <p className="text-slate-400">Manage subcategories and organize your products</p>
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
          title="Delete subcategory"
          description="Deleting this subcategory will remove it from the catalog until you add it again."
          confirmLabel="Delete"
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmDeleteId(null)}
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-4">
              {editingId ? "Edit Subcategory" : "Add Subcategory"}
            </h2>

            <div className="space-y-4">
              {/* Category Select */}
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
              >
                <option value="">Select Category</option>
                {categories.map((c: any) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              {/* Name */}
              <input
                placeholder="Subcategory name"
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
              {subcategories.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  No subcategories yet. Create one to get started!
                </div>
              ) : (
                subcategories.map((sub) => (
                  <div
                    key={sub.id}
                    className="bg-slate-800 border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition"
                  >
                    <div className="flex gap-4">
                      {sub.image && (
                        <img
                          src={sub.image}
                          alt={sub.name}
                          className="w-20 h-20 rounded object-cover"
                        />
                      )}

                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white">{sub.name}</h3>
                        <p className="text-sm text-slate-400 mb-2">{sub.description}</p>
                        <div className="flex items-center gap-4">
                          <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-300">
                            Category: {sub.category?.name}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2 h-fit">
                        <button
                          onClick={() => handleEdit(sub)}
                          className="bg-yellow-600 hover:bg-yellow-700 text-white p-2 rounded transition"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(sub.id)}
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