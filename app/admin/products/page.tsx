'use client';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  FaEdit,
  FaTrash,
  FaEye,
} from 'react-icons/fa';
import { Package } from 'lucide-react';

import ConfirmDialog from '@/components/ConfirmDialog';
import AdminListLayout from '@/components/admin/AdminListLayout';
import AdminTable from '@/components/admin/AdminTable';

export default function ProductsPage() {
  const router = useRouter();

  const [products, setProducts] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState('');

  const [success, setSuccess] =
    useState('');

  const [search, setSearch] =
    useState('');

  // const [sortBy, setSortBy] =
  //   useState('latest');

  const [
    confirmDeleteId,
    setConfirmDeleteId,
  ] = useState<number | null>(
    null
  );

  // LOAD PRODUCTS

  const loadProducts = async (
    showLoader = true
  ) => {
    try {
      if (showLoader) {
        setLoading(true);
      }

      setError('');

      const res = await fetch(
        '/api/products',
        {
          cache: 'force-cache',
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
        Array.isArray(data)
          ? data
          : []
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
    if (products.length === 0) {
      loadProducts(true);
    } else {
      loadProducts(false);
    }
  }, []);

  // FILTER + SORT

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchValue = search.toLowerCase();

      return [
        product.name,
        product.shortDescription,
        product.subCategory?.name,
        product.subCategory?.category?.name,
      ]
        .filter(Boolean)
        .some((value) =>
          value
            .toString()
            .toLowerCase()
            .includes(searchValue)
        );
    });
  }, [products, search]);

  const tableColumns = useMemo(
    () => [
      {
        key: 'id',
        label: 'ID',
        width: '80px',
      },
      {
        key: 'name',
        label: 'Product Name',
        render: (value: any) => (
          <span className="font-medium">{value}</span>
        ),
      },
      {
        key: 'subCategory',
        label: 'Category',
        render: (value: any, row: any) => (
          <div className="text-sm">
            <div>{row.subCategory?.category?.name || 'N/A'}</div>
            <div className="text-[#64748b]">{row.subCategory?.name || 'N/A'}</div>
          </div>
        ),
      },
      {
        key: 'price',
        label: 'Price',
        render: (value: any) => (
          <span className="font-semibold text-green-400">₹{value || 0}</span>
        ),
      },
      {
        key: 'stock',
        label: 'Stock',
        render: (value: any) => (
          <span className={value > 0 ? 'text-green-400' : 'text-red-400'}>
            {value || 0}
          </span>
        ),
      },
      {
        key: 'actions',
        label: 'Actions',
        width: '150px',
        render: (_: any, row: any) => (
          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleView(row);
              }}
              className="
                p-2 rounded-lg
                bg-cyan-500/10 hover:bg-cyan-500/20
                text-cyan-400
                transition-colors duration-200
                cursor-pointer
              "
              title="View"
            >
              <FaEye size={14} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleEdit(row);
              }}
              className="
                p-2 rounded-lg
                bg-yellow-500/10 hover:bg-yellow-500/20
                text-yellow-400
                transition-colors duration-200
                cursor-pointer
              "
              title="Edit"
            >
              <FaEdit size={14} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDelete(row.id);
              }}
              className="
                p-2 rounded-lg
                bg-red-500/10 hover:bg-red-500/20
                text-red-400
                transition-colors duration-200
                cursor-pointer
              "
              title="Delete"
            >
              <FaTrash size={14} />
            </button>
          </div>
        ),
      },
    ],
    []
  );
  // DELETE

  const handleDelete = (
    id: number
  ) => {
    setConfirmDeleteId(id);
  };

  const handleConfirmDelete =
    async () => {
      if (!confirmDeleteId)
        return;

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
            'Failed to delete product'
          );

          return;
        }

        setSuccess(
          'Product moved to trash successfully'
        );

        setProducts((prev) =>
          prev.filter(
            (item) =>
              item.id !==
              confirmDeleteId
          )
        );

        setConfirmDeleteId(
          null
        );
      } catch (err: any) {
        setError(
          err.message ||
          'Delete failed'
        );
      }
    };

  // EDIT

  const handleEdit = (
    product: any
  ) => {
    router.push(
      `/admin/products/edit/${product.id}`,
      {
        scroll: false,
      }
    );
  };

  // VIEW

  const handleView = (
    product: any
  ) => {
    router.push(
      `/admin/products/view/${product.id}`,
      {
        scroll: false,
      }
    );
  };

  return (
    <AdminListLayout
      title="Products"
      description="Manage all your products"
      icon={<Package />}
      onCreateClick={() => router.push('/admin/products/create')}
      createButtonLabel="Create Product"
      totalCount={filteredProducts.length}
      error={error}
      success={success}
    >
      {/* SEARCH */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by name, description, or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full
              bg-[#0f172a]
              border border-[#1e293b]
              rounded-lg
              h-11
              pl-4 pr-4
              text-white
              placeholder:text-[#64748b]
              outline-none
              focus:border-[#2563eb]
              transition-colors duration-200
            "
          />
        </div>
      </div>

      {/* TABLE */}
      <AdminTable
        columns={tableColumns}
        data={filteredProducts}
        isLoading={loading && products.length === 0}
        itemsPerPage={10}
      />

      {/* DELETE CONFIRM DIALOG */}
      <ConfirmDialog
        open={confirmDeleteId !== null}
        title="Move Product to Trash"
        description="Are you sure you want to move this product to trash?"
        confirmLabel="Move to Trash"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmDeleteId(null)}
      />
    </AdminListLayout>
  );
}