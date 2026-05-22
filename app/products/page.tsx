'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  Filter,
  Grid3x3,
  List,
  Menu,
  X,
  Search,
} from 'lucide-react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductSidebar from '@/components/ProductSidebar';
import ProductCard from '@/components/ProductCard';

const ITEMS_PER_PAGE = 10;

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  /* =========================
     LOAD PRODUCTS
  ========================= */
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);

      const res = await fetch('/api/products');

      const data = await res.json();

      if (!res.ok) {
        console.log(data.error);
        return;
      }

      const formattedProducts = data.map((product: any) => ({
        id: product.id,
        name: product.name,

        casNo: product.casNumber || 'N/A',

        purity:
          product.specifications?.find(
            (s: any) =>
              s.parameter.toLowerCase() === 'purity'
          )?.value || 'N/A',

        packSize:
          product.packSizes?.[0]?.size || 'N/A',

        price: product.price,

        inStock: product.stock > 0,

        image:
          product.images?.[0]?.imageUrl ||
          '/Lab-test.jpg',
      }));

      setProducts(formattedProducts);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     FILTER PRODUCTS
  ========================= */
  const filteredProducts = products.filter(
    (product) =>
      product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      product.casNo
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  /* =========================
     SORT PRODUCTS
  ========================= */
  const sortedProducts = [...filteredProducts].sort(
    (a, b) => {
      if (sortBy === 'price-low') {
        return a.price - b.price;
      }

      if (sortBy === 'price-high') {
        return b.price - a.price;
      }

      return 0;
    }
  );

  /* =========================
     PAGINATION
  ========================= */
  const totalPages = Math.ceil(
    sortedProducts.length / ITEMS_PER_PAGE
  );

  const startIndex =
    (currentPage - 1) * ITEMS_PER_PAGE;

  const paginatedProducts = sortedProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  /* =========================
     LOADING
  ========================= */
  if (loading) {
    return (
      <div className="min-h-screen bg-[#020817] flex items-center justify-center text-white text-xl">
        Loading products...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#020817]">
      <Navbar />

      <div className="flex-grow">
        <div className="max-w-[1650px] mx-auto px-3 sm:px-5 lg:px-6 py-4">

          {/* Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 items-start">

            {/* Mobile Sidebar Button */}
            <div className="lg:hidden">
              <button
                onClick={() =>
                  setSidebarOpen(!sidebarOpen)
                }
                className="mb-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
              >
                {sidebarOpen ? (
                  <X size={18} />
                ) : (
                  <Menu size={18} />
                )}

                {sidebarOpen
                  ? 'Close Filters'
                  : 'Open Filters'}
              </button>
            </div>

            {/* Sidebar */}
            <div
              className={`${
                sidebarOpen ? 'block' : 'hidden'
              } lg:block lg:sticky lg:top-5`}
            >
              <ProductSidebar />
            </div>

            {/* Main Content */}
            <div className="min-w-0">

              {/* Header */}
              <div className="relative mb-5 overflow-hidden rounded-2xl border border-gray-700 bg-[#071224]">

                <div className="grid grid-cols-1 lg:grid-cols-[50%_50%]">

                  {/* Text */}
                  <div className="z-10 p-6 lg:p-5">

                    <div className="mb-3 flex items-center gap-2 text-sm text-gray-400">
                      <Link
                        href="/"
                        className="transition hover:text-blue-400"
                      >
                        Home
                      </Link>

                      <ChevronRight size={15} />

                      <span className="text-gray-300">
                        Products
                      </span>
                    </div>

                    <h1 className="mb-3 text-2xl font-bold text-white sm:text-4xl">
                      Products
                    </h1>

                    <div className="mb-3 h-1 w-14 rounded-full bg-blue-500"></div>

                    <p className="max-w-xl text-sm leading-6 text-gray-300 sm:text-base">
                      Browse our complete range of
                      high-quality chemicals,
                      reagents, instruments and lab
                      consumables.
                    </p>
                  </div>

                  {/* Banner */}
                  <div className="relative h-[240px] min-h-[170px] sm:h-[300px] lg:h-full">
                    <div className="absolute inset-0 bg-black/40" />

                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#071224_0%,rgba(7,18,36,0.95)_10%,rgba(7,18,36,0.7)_20%,transparent_45%)]" />

                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(2,8,23,0.4)_0%,transparent_20%,transparent_80%,rgba(2,8,23,0.4)_100%)]" />
                  </div>
                </div>
              </div>

              {/* Search */}
              <div className="mb-5 flex items-center gap-2 rounded-lg border border-gray-700 bg-gray-900/50 px-4 py-3">
                <Search
                  size={16}
                  className="text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Search by product name or CAS No..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(
                      e.target.value
                    );

                    setCurrentPage(1);
                  }}
                  className="flex-1 bg-transparent text-sm text-white placeholder-gray-400 outline-none"
                />
              </div>

              {/* Filter Bar */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

                <div className="flex flex-wrap items-center gap-2">

                  <button className="flex items-center gap-2 rounded-lg border border-gray-700 bg-gray-900/50 px-4 py-2 text-sm text-gray-300 transition hover:border-blue-500">
                    <Filter size={16} />
                    <span className="hidden sm:inline">
                      Filter
                    </span>
                  </button>

                  <select className="rounded-lg border border-gray-700 bg-gray-900/50 px-3 py-2 text-sm text-gray-300">
                    <option>Brand</option>
                  </select>
                </div>

                <div className="flex items-center gap-3">

                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(
                        e.target.value
                      )
                    }
                    className="rounded-lg border border-gray-700 bg-gray-900/50 px-3 py-2 text-sm text-gray-300"
                  >
                    <option value="relevance">
                      Relevance
                    </option>

                    <option value="price-low">
                      Price: Low to High
                    </option>

                    <option value="price-high">
                      Price: High to Low
                    </option>
                  </select>

                  <button
                    onClick={() =>
                      setViewMode('grid')
                    }
                    className={`rounded p-2 transition ${
                      viewMode === 'grid'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-900/50 text-gray-400'
                    }`}
                  >
                    <Grid3x3 size={18} />
                  </button>

                  <button
                    onClick={() =>
                      setViewMode('list')
                    }
                    className={`rounded p-2 transition ${
                      viewMode === 'list'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-900/50 text-gray-400'
                    }`}
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>

              {/* Product Count */}
              <div className="mb-4 text-sm text-gray-400">
                Showing {startIndex + 1} to{' '}
                {Math.min(
                  startIndex +
                    ITEMS_PER_PAGE,
                  sortedProducts.length
                )}{' '}
                of {sortedProducts.length}{' '}
                products
              </div>

              {/* Product Grid */}
              <div
                className={`mb-8 grid gap-4 ${
                  viewMode === 'grid'
                    ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
                    : 'grid-cols-1'
                }`}
              >
                {paginatedProducts.map(
                  (product) => (
                    <ProductCard
                      key={product.id}
                      {...product}
                    />
                  )
                )}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mb-8 flex flex-wrap items-center justify-center gap-2">

                  <button
                    onClick={() =>
                      setCurrentPage((prev) =>
                        Math.max(
                          1,
                          prev - 1
                        )
                      )
                    }
                    disabled={
                      currentPage === 1
                    }
                    className="rounded border border-gray-700 px-3 py-2 text-sm text-gray-300"
                  >
                    ← Prev
                  </button>

                  {Array.from(
                    { length: totalPages },
                    (_, i) => i + 1
                  ).map((page) => (
                    <button
                      key={page}
                      onClick={() =>
                        setCurrentPage(page)
                      }
                      className={`rounded px-3 py-2 text-sm ${
                        currentPage === page
                          ? 'bg-blue-600 text-white'
                          : 'border border-gray-700 text-gray-300'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() =>
                      setCurrentPage((prev) =>
                        Math.min(
                          totalPages,
                          prev + 1
                        )
                      )
                    }
                    disabled={
                      currentPage === totalPages
                    }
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