"use client";

import { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import ConfirmDialog from "@/components/ConfirmDialog";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [applications, setApplications] = useState("");
  const [safetyInfo, setSafetyInfo] = useState("");
  const [casNumber, setCasNumber] = useState("");
  const [molecularFormula, setMolecularFormula] = useState("");
  const [molecularWeight, setMolecularWeight] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [subCategoryId, setSubCategoryId] = useState("");
  const [specifications, setSpecifications] = useState<Array<any>>([]);
  const [documents, setDocuments] = useState<Array<any>>([]);
  const [imagesFiles, setImagesFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [errorId, setErrorId] = useState(0);
  const [successId, setSuccessId] = useState(0);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  const filteredSubcategories = categoryId
    ? subcategories.filter((sc: any) => sc.categoryId === parseInt(categoryId))
    : subcategories;

  // LOAD PRODUCTS
  const loadProducts = async () => {
    try {
      const res = await fetch("/api/products");
      if (!res.ok) throw new Error("Failed to load products");
      setProducts(await res.json());
    } catch (err: any) {
      showError(err.message || "Failed to load products");
    }
  };

  // LOAD CATEGORIES
  const loadCategories = async () => {
    try {
      const res = await fetch("/api/category");
      if (!res.ok) throw new Error("Failed to load categories");
      setCategories(await res.json());
    } catch (err: any) {
      showError(err.message || "Failed to load categories");
    }
  };

  // LOAD SUBCATEGORIES
  const loadSubcategories = async () => {
    try {
      const res = await fetch("/api/subcategory");
      if (!res.ok) throw new Error("Failed to load subcategories");
      setSubcategories(await res.json());
    } catch (err: any) {
      showError(err.message || "Failed to load subcategories");
    }
  };

  useEffect(() => {
    loadProducts();
    loadCategories();
    loadSubcategories();
  }, []);

  const resetForm = () => {
    setName("");
    setDescription("");
    setShortDescription("");
    setApplications("");
    setSafetyInfo("");
    setCasNumber("");
    setMolecularFormula("");
    setMolecularWeight("");
    setPrice("");
    setStock("");
    setCategoryId("");
    setSubCategoryId("");
    setEditingId(null);
    setError("");
    setImagesFiles([]);
    setImagePreviews([]);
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

  // SAVE (CREATE / UPDATE)
  const handleSave = async () => {
    setError("");
    setSuccess("");

    if (!name.trim()) {
      showError("Product name is required");
      return;
    }

    if (name.trim().length < 3) {
      showError("Product name must be at least 3 characters");
      return;
    }

    if (!subCategoryId) {
      showError("Please select a subcategory");
      return;
    }

    if (!price || isNaN(parseFloat(price))) {
      showError("Please enter a valid price");
      return;
    }

    if (!stock || isNaN(parseInt(stock))) {
      showError("Please enter a valid stock quantity");
      return;
    }

    if (specifications.some((spec) => !spec.parameter?.trim() || !spec.value?.trim())) {
      showError("Every specification requires a parameter and value");
      return;
    }

    if (documents.some((doc) => !doc.name?.trim() || !doc.fileUrl?.trim())) {
      showError("Every document requires a name and file URL");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        id: editingId,
        name,
        shortDescription,
        description,
        applications,
        safetyInfo,
        casNumber,
        molecularFormula,
        molecularWeight,
        price: parseFloat(price),
        stock: parseInt(stock),
        subCategoryId: parseInt(subCategoryId),
        specifications,
        documents,
      };

      let res;

      if (imagesFiles.length > 0) {
        const formData = new FormData();
        formData.append('id', String(payload.id ?? ''));
        formData.append('name', payload.name);
        formData.append('shortDescription', payload.shortDescription || '');
        formData.append('description', payload.description || '');
        formData.append('applications', payload.applications || '');
        formData.append('safetyInfo', payload.safetyInfo || '');
        formData.append('casNumber', payload.casNumber || '');
        formData.append('molecularFormula', payload.molecularFormula || '');
        formData.append('molecularWeight', String(payload.molecularWeight || ''));
        formData.append('price', String(payload.price));
        formData.append('stock', String(payload.stock));
        formData.append('subCategoryId', String(payload.subCategoryId));
        formData.append('specifications', JSON.stringify(payload.specifications || []));
        formData.append('documents', JSON.stringify(payload.documents || []));

        imagesFiles.forEach((file) => formData.append('images', file));

        res = await fetch('/api/products', {
          method: editingId ? 'PUT' : 'POST',
          body: formData,
        });
      } else {
        res = await fetch('/api/products', {
          method: editingId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json();

      if (!res.ok) {
        showError(data.error || 'Failed to save product');
        return;
      }

      showSuccess(editingId ? 'Product updated!' : 'Product created!');
      resetForm();
      loadProducts();
    } catch (err: any) {
      showError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  // EDIT
  const handleEdit = (item: any) => {
    setEditingId(item.id);
    setName(item.name);
    setDescription(item.description || "");
    setShortDescription(item.shortDescription || "");
    setApplications(item.applications || "");
    setSafetyInfo(item.safetyInfo || "");
    setCasNumber(item.casNumber || "");
    setMolecularFormula(item.molecularFormula || "");
    setMolecularWeight(item.molecularWeight || "");
    setPrice(String(item.price));
    setStock(String(item.stock));
    setSubCategoryId(String(item.subCategoryId));
    setSpecifications(item.specifications || []);
    setDocuments(item.documents || []);
    setImagePreviews((item.images || []).map((img: any) => img.imageUrl));
    setImagesFiles([]);
    // Load category from subcategory
    const subCat = subcategories.find((sc: any) => sc.id === item.subCategoryId);
    if (subCat) setCategoryId(String(subCat.categoryId));
  };

  // DELETE
  const handleDelete = (id: number) => {
    setConfirmDeleteId(id);
  };

  const handleConfirmDelete = async () => {
    if (confirmDeleteId === null) return;

    try {
      const res = await fetch(`/api/products?id=${confirmDeleteId}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        showError(data.error || "Failed to delete");
        setConfirmDeleteId(null);
        return;
      }

      showSuccess("Product deleted!");
      setConfirmDeleteId(null);
      loadProducts();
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
          <h1 className="text-4xl font-bold text-white mb-2">Products</h1>
          <p className="text-slate-400">Manage your products</p>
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
          title="Delete product"
          description="This will remove the product from the catalog. You can add it again later if needed."
          confirmLabel="Delete"
          onConfirm={handleConfirmDelete}
          onCancel={() => setConfirmDeleteId(null)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="bg-slate-800 rounded-lg p-4 md:p-6 border border-slate-700 h-fit">
            <h2 className="text-xl font-bold text-white mb-4">
              {editingId ? "Edit Product" : "Add Product"}
            </h2>

            <div className="space-y-2 md:space-y-3">
              {/* Name */}
              <input
                placeholder="Product name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm"
              />

              {/* Short Description */}
              <textarea
                placeholder="Short description"
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                rows={2}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm"
              />

              {/* Full Description */}
              <textarea
                placeholder="Full description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm"
              />

              {/* CAS Number */}
              <input
                placeholder="CAS Number"
                value={casNumber}
                onChange={(e) => setCasNumber(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm"
              />

              {/* Molecular Formula */}
              <input
                placeholder="Molecular Formula"
                value={molecularFormula}
                onChange={(e) => setMolecularFormula(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm"
              />

              {/* Molecular Weight */}
              <input
                placeholder="Molecular Weight"
                type="number"
                value={molecularWeight}
                onChange={(e) => setMolecularWeight(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm"
              />

              {/* Applications */}
              <textarea
                placeholder="Applications (brief)"
                value={applications}
                onChange={(e) => setApplications(e.target.value)}
                rows={2}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm"
              />

              {/* Safety Information */}
              <textarea
                placeholder="Safety information"
                value={safetyInfo}
                onChange={(e) => setSafetyInfo(e.target.value)}
                rows={2}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm"
              />

              {/* Category Select */}
              <select
                value={categoryId}
                onChange={(e) => {
                  setCategoryId(e.target.value);
                  setSubCategoryId(''); // Reset subcategory when category changes
                }}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500 text-sm"
              >
                <option value="">Select Category</option>
                {categories.map((cat: any) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>

              {/* Subcategory Select */}
              <select
                value={subCategoryId}
                onChange={(e) => setSubCategoryId(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500 text-sm"
              >
                <option value="">Select Subcategory</option>
                {filteredSubcategories.map((sc: any) => (
                  <option key={sc.id} value={sc.id}>
                    {sc.name}
                  </option>
                ))}
              </select>

              {/* Specifications (dynamic) */}
              <div className="space-y-2">
                <label className="text-sm text-slate-400">Specifications</label>
                {specifications.map((s, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      placeholder="Parameter"
                      value={s.parameter}
                      onChange={(e) => {
                        const copy = [...specifications];
                        copy[idx].parameter = e.target.value;
                        setSpecifications(copy);
                      }}
                      className="flex-1 bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white text-sm"
                    />
                    <input
                      placeholder="Value"
                      value={s.value}
                      onChange={(e) => {
                        const copy = [...specifications];
                        copy[idx].value = e.target.value;
                        setSpecifications(copy);
                      }}
                      className="flex-1 bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white text-sm"
                    />
                    <button
                      onClick={() => setSpecifications(specifications.filter((_, i) => i !== idx))}
                      className="bg-red-600 px-3 rounded text-white"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => setSpecifications([...specifications, { parameter: "", value: "" }])}
                  className="mt-1 bg-slate-700 hover:bg-slate-600 px-3 py-1 rounded text-sm text-white"
                >
                  + Add specification
                </button>
              </div>

              {/* Documents (dynamic: name + fileUrl) */}
              <div className="space-y-2 pt-2">
                <label className="text-sm text-slate-400">Documents</label>
                {documents.map((d, idx) => (
                  <div key={idx} className="flex flex-wrap gap-2">
                    <input
                      placeholder="Document name"
                      value={d.name}
                      onChange={(e) => {
                        const copy = [...documents];
                        copy[idx].name = e.target.value;
                        setDocuments(copy);
                      }}
                      className="flex-1 min-w-[160px] bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white text-sm"
                    />
                    <input
                      placeholder="File URL"
                      value={d.fileUrl}
                      onChange={(e) => {
                        const copy = [...documents];
                        copy[idx].fileUrl = e.target.value;
                        setDocuments(copy);
                      }}
                      className="flex-1 min-w-[160px] bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white text-sm"
                    />
                    <select
                      value={d.type || "OTHER"}
                      onChange={(e) => {
                        const copy = [...documents];
                        copy[idx].type = e.target.value;
                        setDocuments(copy);
                      }}
                      className="w-32 bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white text-sm"
                    >
                      <option value="COA">COA</option>
                      <option value="SDS">SDS</option>
                      <option value="OTHER">OTHER</option>
                    </select>
                    <button
                      onClick={() => setDocuments(documents.filter((_, i) => i !== idx))}
                      className="bg-red-600 px-3 rounded text-white"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => setDocuments([...documents, { name: "", fileUrl: "", type: "OTHER" }])}
                  className="mt-1 bg-slate-700 hover:bg-slate-600 px-3 py-1 rounded text-sm text-white"
                >
                  + Add document
                </button>
              </div>

              {/* Images Upload */}
              <div className="pt-2">
                <label className="text-sm text-slate-400">Product Images</label>

                {imagePreviews.length > 0 && (
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {imagePreviews.map((p, i) => (
                      <div key={i} className="w-24 h-24 rounded overflow-hidden bg-slate-700">
                        <img src={p} alt={`preview-${i}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}

                <label className="flex items-center gap-2 mt-2 cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      setImagesFiles(files);
                      setImagePreviews(files.map((f) => URL.createObjectURL(f)));
                    }}
                    className=""
                  />
                  <span className="text-sm text-slate-400">Select images (multiple allowed)</span>
                </label>
              </div>

              {/* Price */}
              <input
                placeholder="Price"
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm"
              />

              {/* Stock */}
              <input
                placeholder="Stock"
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 text-sm"
              />

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold px-4 py-2 rounded transition text-sm"
                >
                  {loading ? "Saving..." : editingId ? "Update" : "Create"}
                </button>
                {editingId && (
                  <button
                    onClick={resetForm}
                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold px-4 py-2 rounded transition text-sm"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* List */}
          <div className="md:col-span-2 lg:col-span-2">
            <div className="space-y-3">
              {products.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  No products yet. Create one to get started!
                </div>
              ) : (
                products.map((product) => (
                  <div
                    key={product.id}
                    className="bg-slate-800 border border-slate-700 rounded-lg p-4 hover:border-slate-600 transition"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-white truncate">
                          {product.name}
                        </h3>
                        <p className="text-sm text-slate-400 mb-2 line-clamp-2">
                          {product.shortDescription || product.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="bg-slate-700 px-2 py-1 rounded text-slate-300">
                            Category: {product.subCategory?.category?.name || "N/A"}
                          </span>
                          <span className="bg-slate-700 px-2 py-1 rounded text-slate-300">
                            Subcategory: {product.subCategory?.name || "N/A"}
                          </span>
                          <span className="bg-slate-700 px-2 py-1 rounded text-slate-300">
                            ₹ {product.price}
                          </span>
                          <span className="bg-slate-700 px-2 py-1 rounded text-slate-300">
                            Stock: {product.stock}
                          </span>
                          {product.casNumber && (
                            <span className="bg-slate-700 px-2 py-1 rounded text-slate-300">
                              CAS: {product.casNumber}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-2 h-fit flex-shrink-0">
                        <button
                          onClick={() => handleEdit(product)}
                          className="bg-yellow-600 hover:bg-yellow-700 text-white p-2 rounded transition"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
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
