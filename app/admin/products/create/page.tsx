'use client';

import { useEffect, useState } from 'react';

import { useRouter } from 'next/navigation';

import Link from 'next/link';

import {
  ArrowLeft,
  Plus,
  Trash2,
  UploadCloud,
} from 'lucide-react';

export default function CreateProductPage() {
  const router = useRouter();

  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] =
    useState<any[]>([]);

  const [name, setName] = useState('');
  const [description, setDescription] =
    useState('');
  const [shortDescription, setShortDescription] =
    useState('');
  const [applications, setApplications] =
    useState('');
  const [safetyInfo, setSafetyInfo] =
    useState('');
  const [casNumber, setCasNumber] =
    useState('');
  const [molecularFormula, setMolecularFormula] =
    useState('');
  const [molecularWeight, setMolecularWeight] =
    useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [categoryId, setCategoryId] =
    useState('');
  const [subCategoryId, setSubCategoryId] =
    useState('');

  const [specifications, setSpecifications] =
    useState<any[]>([]);

  const [documents, setDocuments] =
    useState<any[]>([]);

  const [imagesFiles, setImagesFiles] =
    useState<File[]>([]);

  const [imagePreviews, setImagePreviews] =
    useState<string[]>([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] = useState('');
  const [success, setSuccess] =
    useState('');

  const filteredSubcategories = categoryId
    ? subcategories.filter(
        (sc: any) =>
          sc.categoryId ===
          parseInt(categoryId)
      )
    : subcategories;

  useEffect(() => {
    const loadData = async () => {
      try {
        const [catRes, subRes] =
          await Promise.all([
            fetch('/api/category'),
            fetch('/api/subcategory'),
          ]);

        if (catRes.ok) {
          setCategories(await catRes.json());
        }

        if (subRes.ok) {
          setSubcategories(
            await subRes.json()
          );
        }
      } catch {
        setError(
          'Failed to load categories'
        );
      }
    };

    loadData();
  }, []);

  const showError = (msg: string) => {
    setError(msg);

    setTimeout(() => {
      setError('');
    }, 3000);
  };

  const handleSave = async () => {
    setError('');
    setSuccess('');

    if (!name.trim()) {
      showError(
        'Product name is required'
      );

      return;
    }

    if (!subCategoryId) {
      showError(
        'Please select subcategory'
      );

      return;
    }

    if (!price) {
      showError('Please enter price');

      return;
    }

    if (!stock) {
      showError('Please enter stock');

      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();

      formData.append('name', name);
      formData.append(
        'shortDescription',
        shortDescription
      );
      formData.append(
        'description',
        description
      );
      formData.append(
        'applications',
        applications
      );
      formData.append(
        'safetyInfo',
        safetyInfo
      );
      formData.append(
        'casNumber',
        casNumber
      );
      formData.append(
        'molecularFormula',
        molecularFormula
      );
      formData.append(
        'molecularWeight',
        molecularWeight
      );
      formData.append('price', price);
      formData.append('stock', stock);
      formData.append(
        'subCategoryId',
        subCategoryId
      );

      formData.append(
        'specifications',
        JSON.stringify(specifications)
      );

      formData.append(
        'documents',
        JSON.stringify(documents)
      );

      imagesFiles.forEach((file) => {
        formData.append('images', file);
      });

      const res = await fetch(
        '/api/products',
        {
          method: 'POST',
          body: formData,
        }
      );

      const data = await res.json();

      if (!res.ok) {
        showError(
          data.error ||
            'Failed to create product'
        );

        return;
      }

      setSuccess(
        'Product created successfully'
      );

      setTimeout(() => {
        router.push('/admin/products');
      }, 1200);
    } catch (err: any) {
      showError(
        err.message || 'Something went wrong'
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full h-10 rounded-lg bg-[#0f172a] border border-[#1e293b] px-3 text-sm text-white placeholder:text-[#64748b] outline-none focus:border-[#2563eb]';

  const textareaClass =
    'w-full rounded-lg bg-[#0f172a] border border-[#1e293b] px-3 py-2 text-sm text-white placeholder:text-[#64748b] outline-none focus:border-[#2563eb]';

  return (
    <div className="min-h-screen bg-[#020817] p-3 md:p-5">
      <div className="w-full max-w-6xl mx-auto">
        {/* HEADER */}

        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/products"
              className="
                h-9 w-9
                rounded-lg
                bg-[#0f172a]
                border border-[#1e293b]
                flex items-center justify-center
                text-white
                hover:border-[#2563eb]
                transition
              "
            >
              <ArrowLeft size={18} />
            </Link>

            <div>
              <h1 className="text-xl md:text-2xl font-bold text-white">
                Create Product
              </h1>

              <p className="text-[#94a3b8] text-sm">
                Add new product
              </p>
            </div>
          </div>
        </div>

        {/* ERROR */}

        {error && (
          <div
            className="
              mb-4
              rounded-lg
              border border-red-500/30
              bg-red-500/10
              px-4 py-3
              text-sm text-red-300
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
              rounded-lg
              border border-green-500/30
              bg-green-500/10
              px-4 py-3
              text-sm text-green-300
            "
          >
            {success}
          </div>
        )}

        {/* FORM */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* LEFT */}

          <div className="space-y-4">
            {/* BASIC */}

            <div
              className="
                rounded-xl
                bg-[#0b1220]
                border border-[#1e293b]
                p-4
              "
            >
              <h2 className="text-white font-semibold mb-4">
                Basic Information
              </h2>

              <div className="space-y-3">
                <input
                  placeholder="Product Name"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  className={inputClass}
                />

                <textarea
                  rows={2}
                  placeholder="Short Description"
                  value={shortDescription}
                  onChange={(e) =>
                    setShortDescription(
                      e.target.value
                    )
                  }
                  className={textareaClass}
                />

                <textarea
                  rows={4}
                  placeholder="Description"
                  value={description}
                  onChange={(e) =>
                    setDescription(
                      e.target.value
                    )
                  }
                  className={textareaClass}
                />
              </div>
            </div>

            {/* CHEMICAL */}

            <div
              className="
                rounded-xl
                bg-[#0b1220]
                border border-[#1e293b]
                p-4
              "
            >
              <h2 className="text-white font-semibold mb-4">
                Chemical Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  placeholder="CAS Number"
                  value={casNumber}
                  onChange={(e) =>
                    setCasNumber(
                      e.target.value
                    )
                  }
                  className={inputClass}
                />

                <input
                  placeholder="Formula"
                  value={molecularFormula}
                  onChange={(e) =>
                    setMolecularFormula(
                      e.target.value
                    )
                  }
                  className={inputClass}
                />

                <input
                  placeholder="Weight"
                  value={molecularWeight}
                  onChange={(e) =>
                    setMolecularWeight(
                      e.target.value
                    )
                  }
                  className={inputClass}
                />

                <input
                  placeholder="Applications"
                  value={applications}
                  onChange={(e) =>
                    setApplications(
                      e.target.value
                    )
                  }
                  className={inputClass}
                />
              </div>

              <textarea
                rows={2}
                placeholder="Safety Information"
                value={safetyInfo}
                onChange={(e) =>
                  setSafetyInfo(
                    e.target.value
                  )
                }
                className={`${textareaClass} mt-3`}
              />
            </div>
            {/* DOCUMENTS */}

            <div
              className="
                rounded-xl
                bg-[#0b1220]
                border border-[#1e293b]
                p-4
              "
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-semibold">
                  Documents
                </h2>

                <button
                  onClick={() =>
                    setDocuments([
                      ...documents,
                      {
                        name: '',
                        fileUrl: '',
                        type: 'OTHER',
                      },
                    ])
                  }
                  className="
                    h-8 px-3
                    rounded-lg
                    bg-[#2563eb]
                    hover:bg-[#1d4ed8]
                    text-white
                    text-xs
                    flex items-center gap-1
                  "
                >
                  <Plus size={14} />
                  Add
                </button>
              </div>

              <div className="space-y-3">
                {documents.map(
                  (doc, idx) => (
                    <div
                      key={idx}
                      className="
                        rounded-lg
                        border border-[#1e293b]
                        p-3
                        space-y-2
                      "
                    >
                      <input
                        placeholder="Document Name"
                        value={doc.name}
                        onChange={(e) => {
                          const copy = [
                            ...documents,
                          ];

                          copy[idx].name =
                            e.target.value;

                          setDocuments(
                            copy
                          );
                        }}
                        className={inputClass}
                      />

                      <input
                        placeholder="File URL"
                        value={doc.fileUrl}
                        onChange={(e) => {
                          const copy = [
                            ...documents,
                          ];

                          copy[
                            idx
                          ].fileUrl =
                            e.target.value;

                          setDocuments(
                            copy
                          );
                        }}
                        className={inputClass}
                      />

                      <div className="flex gap-2">
                        <select
                          value={
                            doc.type
                          }
                          onChange={(e) => {
                            const copy = [
                              ...documents,
                            ];

                            copy[idx].type =
                              e.target.value;

                            setDocuments(
                              copy
                            );
                          }}
                          className={inputClass}
                        >
                          <option value="COA">
                            COA
                          </option>

                          <option value="SDS">
                            SDS
                          </option>

                          <option value="OTHER">
                            OTHER
                          </option>
                        </select>

                        <button
                          onClick={() =>
                            setDocuments(
                              documents.filter(
                                (
                                  _: any,
                                  i: number
                                ) =>
                                  i !== idx
                              )
                            )
                          }
                          className="
                            min-w-[42px]
                            h-10
                            rounded-lg
                            bg-red-600
                            text-white
                            flex items-center justify-center
                          "
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
            
          </div>

          {/* RIGHT */}

          <div className="space-y-4">
            {/* SPECIFICATIONS */}

            <div
              className="
                rounded-xl
                bg-[#0b1220]
                border border-[#1e293b]
                p-4
              "
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-semibold">
                  Specifications
                </h2>

                <button
                  onClick={() =>
                    setSpecifications([
                      ...specifications,
                      {
                        parameter: '',
                        value: '',
                      },
                    ])
                  }
                  className="
                    h-8 px-3
                    rounded-lg
                    bg-[#2563eb]
                    hover:bg-[#1d4ed8]
                    text-white
                    text-xs
                    flex items-center gap-1
                  "
                >
                  <Plus size={14} />
                  Add
                </button>
              </div>

              <div className="space-y-3">
                {specifications.map(
                  (spec, idx) => (
                    <div
                      key={idx}
                      className="flex gap-2"
                    >
                      <input
                        placeholder="Parameter"
                        value={spec.parameter}
                        onChange={(e) => {
                          const copy = [
                            ...specifications,
                          ];

                          copy[
                            idx
                          ].parameter =
                            e.target.value;

                          setSpecifications(
                            copy
                          );
                        }}
                        className={inputClass}
                      />

                      <input
                        placeholder="Value"
                        value={spec.value}
                        onChange={(e) => {
                          const copy = [
                            ...specifications,
                          ];

                          copy[idx].value =
                            e.target.value;

                          setSpecifications(
                            copy
                          );
                        }}
                        className={inputClass}
                      />

                      <button
                        onClick={() =>
                          setSpecifications(
                            specifications.filter(
                              (
                                _: any,
                                i: number
                              ) =>
                                i !== idx
                            )
                          )
                        }
                        className="
                          min-w-[40px]
                          h-10
                          rounded-lg
                          bg-red-600
                          text-white
                          flex items-center justify-center
                        "
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )
                )}
              </div>
            </div>
            {/* CATEGORY */}

            <div
              className="
                rounded-xl
                bg-[#0b1220]
                border border-[#1e293b]
                p-4
              "
            >
              <h2 className="text-white font-semibold mb-4">
                Category & Inventory
              </h2>

              <div className="space-y-3">
                <select
                  value={categoryId}
                  onChange={(e) => {
                    setCategoryId(
                      e.target.value
                    );

                    setSubCategoryId('');
                  }}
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

                <select
                  value={subCategoryId}
                  onChange={(e) =>
                    setSubCategoryId(
                      e.target.value
                    )
                  }
                  className={inputClass}
                >
                  <option value="">
                    Select Subcategory
                  </option>

                  {filteredSubcategories.map(
                    (sc: any) => (
                      <option
                        key={sc.id}
                        value={sc.id}
                      >
                        {sc.name}
                      </option>
                    )
                  )}
                </select>

                <div className="grid grid-cols-2 gap-3">
                  <input
                    placeholder="Price"
                    type="number"
                    value={price}
                    onChange={(e) =>
                      setPrice(
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />

                  <input
                    placeholder="Stock"
                    type="number"
                    value={stock}
                    onChange={(e) =>
                      setStock(
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            </div>


            {/* IMAGES */}

            <div
              className="
                rounded-xl
                bg-[#0b1220]
                border border-[#1e293b]
                p-4
              "
            >
              <h2 className="text-white font-semibold mb-4">
                Product Images
              </h2>

              {imagePreviews.length >
                0 && (
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {imagePreviews.map(
                    (img, idx) => (
                      <div
                        key={idx}
                        className="
                          aspect-square
                          overflow-hidden
                          rounded-lg
                          border border-[#1e293b]
                        "
                      >
                        <img
                          src={img}
                          alt=""
                          className="
                            h-full w-full
                            object-cover
                          "
                        />
                      </div>
                    )
                  )}
                </div>
              )}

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
                <UploadCloud
                  size={28}
                  className="text-[#64748b]"
                />

                <p className="text-sm text-[#94a3b8]">
                  Upload Images
                </p>

                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const files =
                      Array.from(
                        e.target.files || []
                      );

                    setImagesFiles(files);

                    setImagePreviews(
                      files.map((f) =>
                        URL.createObjectURL(
                          f
                        )
                      )
                    );
                  }}
                />
              </label>
            </div>
          </div>
            {/* ACTIONS */}

        <div className="flex items-center justify-end gap-2 mt-5">
          {/* CREATE BUTTON */}

          <button
            onClick={handleSave}
            disabled={loading}
            className="
              h-9
              px-4
              rounded-lg
              bg-[#2563eb]
              hover:bg-[#1d4ed8]
              text-white
              text-sm
              font-medium
              transition-all duration-200
              disabled:opacity-50
              inline-flex items-center gap-2
              shadow-lg shadow-blue-500/10
            "
          >
            <Plus size={15} />

            {loading ? 'Saving...' : 'Create'}
          </button>

          {/* CANCEL BUTTON */}

          <Link
            href="/admin/products"
            className="
              h-9
              px-4
              rounded-lg
              bg-[#0f172a]
              border border-[#1e293b]
              hover:border-[#334155]
              text-white
              text-sm
              font-medium
              transition-all duration-200
              inline-flex items-center justify-center
            "
          >
            Cancel
          </Link>
        </div>
        </div>
      </div>
    </div>
  );
}