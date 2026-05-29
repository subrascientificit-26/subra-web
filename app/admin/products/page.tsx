'use client';

import { useEffect, useMemo, useState } from 'react';

import {
  FaEdit,
  FaTrash,
  FaSearch,
} from 'react-icons/fa';

import {
  ArrowUpDown,
  Package,
  Plus,
} from 'lucide-react';

import ConfirmDialog from '@/components/ConfirmDialog';

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] = useState('');

  const [success, setSuccess] =
    useState('');

  const [search, setSearch] =
    useState('');

  const [sortBy, setSortBy] =
    useState('latest');

  const [confirmDeleteId, setConfirmDeleteId] =
    useState<number | null>(null);

  // LOAD PRODUCTS

  const loadProducts = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        '/api/products',
        {
          cache: 'no-store',
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(
          data.error ||
            'Failed to load products'
        );

        return;
      }

      setProducts(
        Array.isArray(data) ? data : []
      );
    } catch (err: any) {
      setError(
        err.message ||
          'Failed to load products'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // FILTER + SORT

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // SEARCH

    filtered = filtered.filter(
      (product) =>
        product.name
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

    // SORT

    switch (sortBy) {
      case 'name-asc':
        filtered.sort((a, b) =>
          a.name.localeCompare(
            b.name
          )
        );
        break;

      case 'name-desc':
        filtered.sort((a, b) =>
          b.name.localeCompare(
            a.name
          )
        );
        break;

      case 'price-low':
        filtered.sort(
          (a, b) =>
            a.price - b.price
        );
        break;

      case 'price-high':
        filtered.sort(
          (a, b) =>
            b.price - a.price
        );
        break;

      default:
        filtered.reverse();
        break;
    }

    return filtered;
  }, [products, search, sortBy]);

  // DELETE

  const handleDelete = (
    id: number
  ) => {
    setConfirmDeleteId(id);
  };

  const handleConfirmDelete =
    async () => {
      if (!confirmDeleteId) return;

      try {
        const res = await fetch(
          `/api/products?id=${confirmDeleteId}`,
          {
            method: 'DELETE',
          }
        );

        const data =
          await res.json();

        if (!res.ok) {
          setError(
            data.error ||
              'Failed to delete'
          );

          return;
        }

        setSuccess(
          'Product deleted successfully'
        );

        setProducts((prev) =>
          prev.filter(
            (item) =>
              item.id !==
              confirmDeleteId
          )
        );

        setConfirmDeleteId(null);
      } catch (err: any) {
        setError(
          err.message ||
            'Delete failed'
        );
      }
    };

  const handleEdit = (
    product: any
  ) => {
    console.log(
      'Edit Product:',
      product
    );
  };

  return (
    <div className="min-h-screen bg-[#020817] p-3 md:p-5">
      <div className="w-full max-w-[1600px] mx-auto">
        {/* HEADER */}

        <div
          className="
            flex flex-col lg:flex-row
            lg:items-center lg:justify-between
            gap-4 mb-5
          "
        >
          <div>
            <h1
              className="
                text-2xl lg:text-3xl
                font-bold text-white
              "
            >
              Products
            </h1>

            <p className="text-[#94a3b8] mt-1 text-sm">
              Manage your products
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
            <button
              onClick={() => {
                window.location.href =
                  '/admin/products/create';
              }}
              className="
                h-10
                px-4
                rounded-lg
                bg-[#2563eb]
                hover:bg-[#1d4ed8]
                text-white
                text-sm
                font-medium
                flex items-center gap-2
                transition-all
              "
            >
              <Plus size={16} />
              Create Product
            </button>

            <div className="flex items-center gap-2 text-sm text-[#94a3b8]">
              <Package size={16} />

              <span>Total :</span>

              <span className="text-white font-semibold">
                {
                  filteredProducts.length
                }
              </span>
            </div>
          </div>
        </div>

        {/* SEARCH + SORT */}

        <div
          className="
            mb-5
            flex flex-col lg:flex-row
            gap-3
          "
        >
          {/* SEARCH */}

          <div className="relative flex-1">
            <FaSearch
              className="
                absolute left-4 top-1/2
                -translate-y-1/2
                text-[#64748b]
                text-sm
              "
            />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="
                w-full
                bg-[#0f172a]
                border border-[#1e293b]
                rounded-xl
                h-11
                pl-11 pr-4
                text-white
                placeholder:text-[#64748b]
                outline-none
                focus:border-[#2563eb]
              "
            />
          </div>

          {/* SORT */}

          <div className="relative lg:w-[220px]">
            <ArrowUpDown
              size={16}
              className="
                absolute left-4 top-1/2
                -translate-y-1/2
                text-[#64748b]
              "
            />

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value
                )
              }
              className="
                w-full
                bg-[#0f172a]
                border border-[#1e293b]
                rounded-xl
                h-11
                pl-11 pr-4
                text-white
                outline-none
                focus:border-[#2563eb]
                appearance-none
              "
            >
              <option value="latest">
                Latest
              </option>

              <option value="name-asc">
                Name A-Z
              </option>

              <option value="name-desc">
                Name Z-A
              </option>

              <option value="price-low">
                Price Low - High
              </option>

              <option value="price-high">
                Price High - Low
              </option>
            </select>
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

        {/* DELETE CONFIRM */}

        <ConfirmDialog
          open={
            confirmDeleteId !== null
          }
          title="Delete Product"
          description="Are you sure want to delete this product?"
          confirmLabel="Delete"
          onConfirm={
            handleConfirmDelete
          }
          onCancel={() =>
            setConfirmDeleteId(
              null
            )
          }
        />

        {/* TABLE */}

        {loading ? (
          <div
            className="
              flex items-center justify-center
              h-[300px]
              text-[#94a3b8]
            "
          >
            Loading products...
          </div>
        ) : filteredProducts.length ===
          0 ? (
          <div
            className="
              bg-[#0f172a]
              border border-[#1e293b]
              rounded-2xl
              p-10
              text-center
              text-[#94a3b8]
            "
          >
            No products found
          </div>
        ) : (
          <div
            className="
              overflow-x-auto
              rounded-2xl
              border border-[#1e293b]
              bg-[#0b1220]
            "
          >
            <table className="w-full min-w-[1000px]">
              <thead>
                <tr
                  className="
                    bg-[#111827]
                    border-b border-[#1e293b]
                  "
                >
                  <th
                    className="
                      px-4 py-4
                      text-left
                      text-xs
                      font-semibold
                      text-[#94a3b8]
                    "
                  >
                    Product
                  </th>

                  <th
                    className="
                      px-4 py-4
                      text-left
                      text-xs
                      font-semibold
                      text-[#94a3b8]
                    "
                  >
                    Category
                  </th>

                  <th
                    className="
                      px-4 py-4
                      text-left
                      text-xs
                      font-semibold
                      text-[#94a3b8]
                    "
                  >
                    Price
                  </th>

                  <th
                    className="
                      px-4 py-4
                      text-left
                      text-xs
                      font-semibold
                      text-[#94a3b8]
                    "
                  >
                    Stock
                  </th>

                  <th
                    className="
                      px-4 py-4
                      text-left
                      text-xs
                      font-semibold
                      text-[#94a3b8]
                    "
                  >
                    Description
                  </th>

                  <th
                    className="
                      px-4 py-4
                      text-center
                      text-xs
                      font-semibold
                      text-[#94a3b8]
                    "
                  >
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map(
                  (
                    product: any
                  ) => (
                    <tr
                      key={product.id}
                      className="
                        border-b border-[#1e293b]
                        hover:bg-[#111827]
                        transition-all
                      "
                    >
                      {/* PRODUCT */}

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={
                              product
                                .images?.[0]
                                ?.imageUrl ||
                              '/no-image.png'
                            }
                            alt={
                              product.name
                            }
                            className="
                              h-14 w-14
                              rounded-lg
                              object-cover
                              border border-[#1e293b]
                            "
                          />

                          <div>
                            <h3
                              className="
                                text-sm
                                font-semibold
                                text-white
                              "
                            >
                              {
                                product.name
                              }
                            </h3>

                            <p
                              className="
                                text-xs
                                text-[#64748b]
                              "
                            >
                              ID :
                              {
                                product.id
                              }
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* CATEGORY */}

                      <td className="px-4 py-4">
                        <span
                          className="
                            inline-flex
                            rounded-md
                            bg-[#172033]
                            px-3 py-1
                            text-xs
                            text-[#cbd5e1]
                          "
                        >
                          {product
                            .subCategory
                            ?.name ||
                            'No Category'}
                        </span>
                      </td>

                      {/* PRICE */}

                      <td className="px-4 py-4">
                        <span
                          className="
                            text-[#38bdf8]
                            font-semibold
                            text-sm
                          "
                        >
                          ₹{' '}
                          {
                            product.price
                          }
                        </span>
                      </td>

                      {/* STOCK */}

                      <td className="px-4 py-4">
                        <span
                          className="
                            text-[#22c55e]
                            font-semibold
                            text-sm
                          "
                        >
                          {
                            product.stock
                          }
                        </span>
                      </td>

                      {/* DESCRIPTION */}

                      <td className="px-4 py-4 max-w-[300px]">
                        <p
                          className="
                            text-sm
                            text-[#94a3b8]
                            line-clamp-2
                          "
                        >
                          {product.shortDescription ||
                            'No description'}
                        </p>
                      </td>

                      {/* ACTIONS */}

                      <td className="px-4 py-4">
                        <div className="flex items-center justify-center gap-2">
                          {/* EDIT */}

                          <button
                            onClick={() =>
                              handleEdit(
                                product
                              )
                            }
                            className="
                              h-9 w-9
                              rounded-lg
                              bg-[#2563eb]
                              hover:bg-[#1d4ed8]
                              text-white
                              flex items-center justify-center
                              transition-all
                            "
                          >
                            <FaEdit
                              size={13}
                            />
                          </button>

                          {/* DELETE */}

                          <button
                            onClick={() =>
                              handleDelete(
                                product.id
                              )
                            }
                            className="
                              h-9 w-9
                              rounded-lg
                              bg-[#dc2626]
                              hover:bg-[#b91c1c]
                              text-white
                              flex items-center justify-center
                              transition-all
                            "
                          >
                            <FaTrash
                              size={13}
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}