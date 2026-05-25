'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  Filter,
  Grid3x3,
  List,
  Menu,
  Search,
  Upload,
  X,
} from 'lucide-react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductSidebar from '@/components/ProductSidebar';
import ProductCard from '@/components/ProductCard';

const ITEMS_PER_PAGE = 10;
const DEFAULT_IMAGE = '/noimage.jpg';

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [importing, setImporting] = useState(false);
  const [importMessage, setImportMessage] = useState('');
  const [importError, setImportError] = useState('');

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  const loadProducts = async (showLoader = false) => {
    if (showLoader) {
      setLoading(true);
    }

    try {
      const res = await fetch('/api/products');
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to load products');
      }

      const formattedProducts = (Array.isArray(data) ? data : []).map((product: any) => {
        const imageUrl =
          typeof product.images?.[0]?.imageUrl === 'string' &&
            product.images[0].imageUrl.trim().length > 0
            ? product.images[0].imageUrl
            : DEFAULT_IMAGE;

        const price = Number(product.price);

        return {
          id: product.id,
          name: product.name || 'Unnamed product',
          casNo: product.casNumber?.trim() || 'N/A',
          purity:
            product.specifications?.find(
              (spec: any) => spec.parameter?.toLowerCase() === 'purity'
            )?.value || 'N/A',
          packSize: product.packSizes?.[0]?.size || 'N/A',
          price: Number.isFinite(price) ? price : null,
          inStock: Number(product.stock) > 0,
          image: imageUrl,
          category: product.subCategory?.category?.name || 'N/A',
          subCategory: product.subCategory?.name || 'N/A',
          isFavorite: Boolean(product.isFavorite),
        };
      });

      setProducts(formattedProducts);
      setImportError('');
    } catch (error: any) {
      setImportError(error.message || 'Failed to load products');
    } finally {
      if (showLoader) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    loadProducts(true);
  }, []);

  const handleExcelImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setImporting(true);
    setImportError('');
    setImportMessage('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/products/import', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to import products');
      }

      setImportMessage(
        data.message || `Imported ${data.imported ?? 0} products successfully.`
      );
      await loadProducts();
    } catch (error: any) {
      setImportError(error.message || 'Could not import Excel file');
    } finally {
      setImporting(false);
      event.target.value = '';
    }
  };

  const sidebarCategories = useMemo(() => {
    const categories = products
      .map((product) => product.category)
      .filter((category) => typeof category === 'string' && category.trim() && category !== 'N/A');

    return Array.from(new Set(categories)).sort((a, b) => a.localeCompare(b));
  }, [products]);

  const filteredProducts = products.filter((product) => {
    const query = searchTerm.toLowerCase();
    const matchesCategory =
      selectedCategory === 'All Categories' || product.category === selectedCategory;

    return (
      matchesCategory &&
      (product.name.toLowerCase().includes(query) ||
        product.casNo.toLowerCase().includes(query))
    );
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') {
      return (a.price ?? 0) - (b.price ?? 0);
    }

    if (sortBy === 'price-high') {
      return (b.price ?? 0) - (a.price ?? 0);
    }

    return 0;
  });

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / ITEMS_PER_PAGE));
  const totalItems = sortedProducts.length;
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#020817] text-xl text-white">
        Loading products...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#020817]">
      <Navbar />

      <div className="flex-grow">
        <div className="mx-auto max-w-[1650px] px-3 py-4 sm:px-5 lg:px-6">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[280px_1fr]">
            <div className="lg:hidden">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="mb-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
              >
                {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
                {sidebarOpen ? 'Close Filters' : 'Open Filters'}
              </button>
            </div>

            <div className={`${sidebarOpen ? 'block' : 'hidden'} lg:block lg:sticky lg:top-5`}>
              <ProductSidebar
                categories={sidebarCategories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>

            <div className="min-w-0">
              <div className="relative mb-5 overflow-hidden rounded-2xl border border-gray-700 bg-[#071224]">
                <div className="grid grid-cols-1 lg:grid-cols-[50%_50%]">
                  <div className="z-10 p-6 lg:p-5">
                    <div className="mb-3 flex items-center gap-2 text-sm text-gray-400">
                      <Link href="/" className="transition hover:text-blue-400">
                        Home
                      </Link>

                      <ChevronRight size={15} />

                      <span className="text-gray-300">Products</span>
                    </div>

                    <h1 className="mb-3 text-2xl font-bold text-white sm:text-4xl">
                      Products
                    </h1>

                    <div className="mb-3 h-1 w-14 rounded-full bg-blue-500"></div>

                    <p className="max-w-xl text-sm leading-6 text-gray-300 sm:text-base">
                      Browse our complete range of high-quality chemicals, reagents,
                      instruments and lab consumables.
                    </p>
                  </div>

                  <div className="relative h-[240px] min-h-[170px] sm:h-[300px] lg:h-full">
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#071224_0%,rgba(7,18,36,0.95)_10%,rgba(7,18,36,0.7)_20%,transparent_45%)]" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(2,8,23,0.4)_0%,transparent_20%,transparent_80%,rgba(2,8,23,0.4)_100%)]" />
                  </div>
                </div>
              </div>

              <div className="mb-5 flex items-center gap-2 rounded-lg border border-gray-700 bg-gray-900/50 px-4 py-3">
                <Search size={16} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by product name or CAS No..."
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  className="flex-1 bg-transparent text-sm text-white placeholder-gray-400 outline-none"
                />
              </div>

              <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-gray-700 bg-gray-900/50 px-4 py-2 text-sm text-gray-300 transition hover:border-blue-500">
                    <Upload size={16} />
                    <span>{importing ? 'Importing…' : 'Import Excel'}</span>
                    <input
                      type="file"
                      accept=".xlsx,.xls"
                      className="hidden"
                      onChange={handleExcelImport}
                      disabled={importing}
                    />
                  </label>

                  <button className="flex items-center gap-2 rounded-lg border border-gray-700 bg-gray-900/50 px-4 py-2 text-sm text-gray-300 transition hover:border-blue-500">
                    <Filter size={16} />
                    <span className="hidden sm:inline">Filter</span>
                  </button>

                  <select className="rounded-lg border border-gray-700 bg-gray-900/50 px-3 py-2 text-sm text-gray-300">
                    <option>Brand</option>
                  </select>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                    className="rounded-lg border border-gray-700 bg-gray-900/50 px-3 py-2 text-sm text-gray-300"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>

                  <button
                    onClick={() => setViewMode('grid')}
                    className={`rounded p-2 transition ${viewMode === 'grid'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-900/50 text-gray-400'
                      }`}
                  >
                    <Grid3x3 size={18} />
                  </button>

                  <button
                    onClick={() => setViewMode('list')}
                    className={`rounded p-2 transition ${viewMode === 'list'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-900/50 text-gray-400'
                      }`}
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>

              {(importMessage || importError) && (
                <div className="mb-4 rounded-lg border px-4 py-3 text-sm">
                  {importMessage && (
                    <p className="text-emerald-300">{importMessage}</p>
                  )}
                  {importError && <p className="text-rose-300">{importError}</p>}
                </div>
              )}

              <div className="mb-4 text-sm text-gray-400">
                {totalItems === 0
                  ? 'Showing 0 of 0 products'
                  : `Showing ${startIndex + 1} to ${Math.min(startIndex + ITEMS_PER_PAGE, totalItems)} of ${totalItems} products`}
              </div>

              <div
                className={`mb-8 grid gap-4 ${viewMode === 'grid'
                    ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
                    : 'grid-cols-1'
                  }`}
              >
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    {...product}
                    onFavoriteToggle={async () => {
                      await loadProducts();
                    }}
                  />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
                  <button
                    onClick={() => setCurrentPage((previous) => Math.max(1, previous - 1))}
                    disabled={currentPage === 1}
                    className="rounded border border-gray-700 px-3 py-2 text-sm text-gray-300"
                  >
                    ← Prev
                  </button>

                  {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`rounded px-3 py-2 text-sm ${currentPage === page
                          ? 'bg-blue-600 text-white'
                          : 'border border-gray-700 text-gray-300'
                        }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage((previous) => Math.min(totalPages, previous + 1))}
                    disabled={currentPage === totalPages}
                    className="rounded border border-gray-700 px-3 py-2 text-sm text-gray-300"
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
