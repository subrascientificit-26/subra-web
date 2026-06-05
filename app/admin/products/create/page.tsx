'use client';

import { useEffect, useState } from 'react';

import { useParams, usePathname, useRouter } from 'next/navigation';

import Link from 'next/link';

import {
  ArrowLeft,
  Plus,
  Trash2,
  UploadCloud,
  Eye,
  Save,
} from 'lucide-react';

export default function ProductFormPage() {
  const router = useRouter();

  const pathname = usePathname();

  const params = useParams();

  const id = params?.id;

  // MODE

  const isCreate =
    pathname === '/admin/products/create';

  const isEdit =
    pathname.includes('/edit/');

  const isView =
    pathname.includes('/view/');

  // STATES

  const [categories, setCategories] =
    useState<any[]>([]);

  const [subcategories, setSubcategories] =
    useState<any[]>([]);

  const [pageLoading, setPageLoading] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState('');

  const [success, setSuccess] =
    useState('');

  // FORM

  const [name, setName] =
    useState('');

  const [description, setDescription] =
    useState('');

  const [
    shortDescription,
    setShortDescription,
  ] = useState('');

  const [applications, setApplications] =
    useState('');

  const [safetyInfo, setSafetyInfo] =
    useState('');

  const [casNumber, setCasNumber] =
    useState('');

  const [
    molecularFormula,
    setMolecularFormula,
  ] = useState('');

  const [
    molecularWeight,
    setMolecularWeight,
  ] = useState('');

  const [price, setPrice] =
    useState('');

  const [stock, setStock] =
    useState('');

  const [categoryId, setCategoryId] =
    useState('');

  const [
    subCategoryId,
    setSubCategoryId,
  ] = useState('');

  const [
    specifications,
    setSpecifications,
  ] = useState<any[]>([]);

  const [documents, setDocuments] =
    useState<any[]>([]);

  const [imagesFiles, setImagesFiles] =
    useState<File[]>([]);

  const [imagePreviews, setImagePreviews] =
    useState<string[]>([]);

  const disabled = isView;

  // FILTER SUBCATEGORY

  const filteredSubcategories =
    categoryId
      ? subcategories.filter(
          (sc: any) =>
            sc.categoryId ===
            parseInt(categoryId)
        )
      : subcategories;

  // LOAD DATA

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setPageLoading(true);

      const [catRes, subRes] =
        await Promise.all([
          fetch('/api/category', {
            cache: 'force-cache',
          }),

          fetch('/api/subcategory', {
            cache: 'force-cache',
          }),
        ]);

      if (catRes.ok) {
        setCategories(await catRes.json());
      }

      if (subRes.ok) {
        setSubcategories(
          await subRes.json()
        );
      }

      // LOAD PRODUCT

      if ((isEdit || isView) && id) {
        const res = await fetch(
          `/api/products/${id}`,
          {
            cache: 'no-store',
          }
        );

        const product =
          await res.json();

        if (res.ok) {
          setName(
            product.name || ''
          );

          setDescription(
            product.description || ''
          );

          setShortDescription(
            product.shortDescription ||
              ''
          );

          setApplications(
            product.applications ||
              ''
          );

          setSafetyInfo(
            product.safetyInfo || ''
          );

          setCasNumber(
            product.casNumber || ''
          );

          setMolecularFormula(
            product.molecularFormula ||
              ''
          );

          setMolecularWeight(
            product.molecularWeight ||
              ''
          );

          setPrice(
            String(
              product.price || ''
            )
          );

          setStock(
            String(
              product.stock || ''
            )
          );

          setSubCategoryId(
            String(
              product.subCategoryId ||
                ''
            )
          );

          setCategoryId(
            String(
              product.subCategory
                ?.categoryId || ''
            )
          );

          setSpecifications(
            product.specifications ||
              []
          );

          setDocuments(
            product.documents || []
          );

          setImagePreviews(
            product.images?.map(
              (img: any) =>
                img.imageUrl
            ) || []
          );
        }
      }
    } catch {
      setError(
        'Failed to load data'
      );
    } finally {
      setPageLoading(false);
    }
  };

  // ERROR

  const showError = (
    msg: string
  ) => {
    setError(msg);

    setTimeout(() => {
      setError('');
    }, 3000);
  };

  // SAVE / UPDATE

  const handleSave =
    async () => {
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

      setLoading(true);

      try {
        const formData =
          new FormData();

        formData.append(
          'name',
          name
        );

        formData.append(
          'description',
          description
        );

        formData.append(
          'shortDescription',
          shortDescription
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

        formData.append(
          'price',
          price
        );

        formData.append(
          'stock',
          stock
        );

        formData.append(
          'subCategoryId',
          subCategoryId
        );

        formData.append(
          'specifications',
          JSON.stringify(
            specifications
          )
        );

        formData.append(
          'documents',
          JSON.stringify(
            documents
          )
        );

        imagesFiles.forEach(
          (file) => {
            formData.append(
              'images',
              file
            );
          }
        );

        let res;

        // CREATE

        if (isCreate) {
          res = await fetch(
            '/api/products',
            {
              method: 'POST',
              body: formData,
            }
          );
        }

        // UPDATE

        else {
          res = await fetch(
            `/api/products/${id}`,
            {
              method: 'PUT',
              body: formData,
            }
          );
        }

        const data =
          await res?.json();

        if (!res?.ok) {
          showError(
            data.error ||
              'Failed'
          );

          return;
        }

        setSuccess(
          isCreate
            ? 'Product created successfully'
            : 'Product updated successfully'
        );

        setTimeout(() => {
          router.push(
            '/admin/products'
          );
        }, 1000);
      } catch (err: any) {
        showError(
          err.message ||
            'Something went wrong'
        );
      } finally {
        setLoading(false);
      }
    };

  // STYLES

  const inputClass =
    'w-full h-10 rounded-lg bg-[#0f172a] border border-[#1e293b] px-3 text-sm text-white outline-none focus:border-[#2563eb] disabled:opacity-70';

  const textareaClass =
    'w-full rounded-lg bg-[#0f172a] border border-[#1e293b] px-3 py-2 text-sm text-white outline-none focus:border-[#2563eb] disabled:opacity-70';

  if (pageLoading) {
    return (
      <div
        className="
          min-h-screen
          bg-[#020817]
          flex items-center
          justify-center
          text-white
        "
      >
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-[#020817] p-2 md:p-3">
      <div className="w-full max-w-6xl mx-auto">

        {/* HEADER */}

        <div className="flex items-center justify-between mb-5">

          <div className="flex items-center gap-3">

            <Link
              href="/admin/products"
              className="
                h-10 w-10
                rounded-lg
                bg-[#0f172a]
                border border-[#1e293b]
                flex items-center justify-center
                text-white
              "
            >
              <ArrowLeft size={18} />
            </Link>

            <div>
              <h1 className="text-2xl font-bold text-white">

                {isCreate &&
                  'Create Product'}

                {isEdit &&
                  'Edit Product'}

                {isView &&
                  'View Product'}

              </h1>

              <p className="text-sm text-[#94a3b8]">

                {isCreate &&
                  'Add new product'}

                {isEdit &&
                  'Update product'}

                {isView &&
                  'Product details'}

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
              bg-red-500/10
              border border-red-500/20
              p-3
              text-red-300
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
              bg-green-500/10
              border border-green-500/20
              p-3
              text-green-300
            "
          >
            {success}
          </div>
        )}

        {/* FORM */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">

          {/* LEFT */}

          <div className="space-y-2">

            {/* BASIC */}

            <div className="rounded-xl bg-[#0b1220] border border-[#1e293b] p-3">

              <h2 className="text-white font-semibold mb-4">
                Basic Information
              </h2>

              <div className="space-y-3">

                <input
                  disabled={disabled}
                  placeholder="Product Name"
                  value={name}
                  onChange={(e) =>
                    setName(
                      e.target.value
                    )
                  }
                  className={inputClass}
                />

                <textarea
                  disabled={disabled}
                  rows={2}
                  placeholder="Short Description"
                  value={
                    shortDescription
                  }
                  onChange={(e) =>
                    setShortDescription(
                      e.target.value
                    )
                  }
                  className={
                    textareaClass
                  }
                />

                <textarea
                  disabled={disabled}
                  rows={3}
                  placeholder="Description"
                  value={description}
                  onChange={(e) =>
                    setDescription(
                      e.target.value
                    )
                  }
                  className={
                    textareaClass
                  }
                />

              </div>

            </div>

            {/* CHEMICAL */}

            <div className="rounded-xl bg-[#0b1220] border border-[#1e293b] p-3">

              <h2 className="text-white font-semibold mb-4">
                Chemical Information
              </h2>

              <div className="grid grid-cols-2 gap-3">

                <input
                  disabled={disabled}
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
                  disabled={disabled}
                  placeholder="Formula"
                  value={
                    molecularFormula
                  }
                  onChange={(e) =>
                    setMolecularFormula(
                      e.target.value
                    )
                  }
                  className={inputClass}
                />

                <input
                  disabled={disabled}
                  placeholder="Weight"
                  value={
                    molecularWeight
                  }
                  onChange={(e) =>
                    setMolecularWeight(
                      e.target.value
                    )
                  }
                  className={inputClass}
                />

                <input
                  disabled={disabled}
                  placeholder="Applications"
                  value={
                    applications
                  }
                  onChange={(e) =>
                    setApplications(
                      e.target.value
                    )
                  }
                  className={inputClass}
                />

              </div>

              <textarea
                disabled={disabled}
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

          </div>

          {/* RIGHT */}

          <div className="space-y-4">

            {/* CATEGORY */}

            <div className="rounded-xl bg-[#0b1220] border border-[#1e293b] p-3">

              <h2 className="text-white font-semibold mb-4">
                Category & Inventory
              </h2>

              <div className="space-y-3">

                <select
                  disabled={disabled}
                  value={categoryId}
                  onChange={(e) => {
                    setCategoryId(
                      e.target.value
                    );

                    setSubCategoryId(
                      ''
                    );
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
                  disabled={disabled}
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
                    disabled={disabled}
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) =>
                      setPrice(
                        e.target.value
                      )
                    }
                    className={inputClass}
                  />

                  <input
                    disabled={disabled}
                    type="number"
                    placeholder="Stock"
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

            <div className="rounded-xl bg-[#0b1220] border border-[#1e293b] p-4">

              <h2 className="text-white font-semibold mb-4">
                Product Images
              </h2>

              {imagePreviews.length >
                0 && (
                <div className="grid grid-cols-3 gap-2 mb-2">

                  {imagePreviews.map(
                    (
                      img,
                      idx
                    ) => (
                      <div
                        key={idx}
                        className="
                          h-16
                          rounded-lg
                          overflow-hidden
                          border border-[#1e293b]
                        "
                      >
                        <img
                          src={img}
                          alt=""
                          className="
                            h-full
                            w-full
                            object-cover
                          "
                        />
                      </div>
                    )
                  )}

                </div>
              )}

              {!isView && (
                <label
                  className="
                    flex flex-col
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border border-dashed
                    border-[#334155]
                    bg-[#0f172a]
                    py-4
                    cursor-pointer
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
                          e.target
                            .files ||
                            []
                        );

                      setImagesFiles(
                        files
                      );

                      setImagePreviews(
                        files.map(
                          (f) =>
                            URL.createObjectURL(
                              f
                            )
                        )
                      );
                    }}
                  />

                </label>
              )}

            </div>

          </div>

        </div>

        {/* ACTIONS */}

        <div className="flex justify-end gap-3 mt-0">

          {!isView && (
            <button
              onClick={
                handleSave
              }
              disabled={loading}
              className="
                h-10
                px-5
                rounded-lg
                bg-[#2563eb]
                hover:bg-[#1d4ed8]
                text-white
                text-sm
                font-medium
                flex items-center gap-2
              "
            >

              {isCreate ? (
                <Plus size={16} />
              ) : (
                <Save size={16} />
              )}

              {loading
                ? 'Saving...'
                : isCreate
                ? 'Create Product'
                : 'Update Product'}

            </button>
          )}

          {isView && (
            <button
              onClick={() =>
                router.push(
                  `/admin/products/edit/${id}`
                )
              }
              className="
                h-10
                px-5
                rounded-lg
                bg-[#2563eb]
                text-white
                flex items-center gap-2
              "
            >
              <Eye size={16} />
              Edit Product
            </button>
          )}

        </div>

      </div>
    </div>
  );
}