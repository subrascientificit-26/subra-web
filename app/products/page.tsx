'use client';

import { useState } from 'react';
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

const allProducts = [
  {
    id: '1',
    name: 'Acetone',
    casNo: '67-64-1',
    purity: '99.5% (LR Grade)',
    packSize: '500 ml',
    price: 350,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '2',
    name: 'Sodium Hydroxide',
    casNo: '1310-73-2',
    purity: '98% (AR Grade)',
    packSize: '500 gm',
    price: 280,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '3',
    name: 'Hydrochloric Acid',
    casNo: '7647-01-0',
    purity: '37% (AR Grade)',
    packSize: '500 ml',
    price: 180,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '4',
    name: 'Ethanol Absolute',
    casNo: '64-17-5',
    purity: '99.8% (AR Grade)',
    packSize: '500 ml',
    price: 180,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '5',
    name: 'Silver Nitrate',
    casNo: '7761-88-8',
    purity: '98% (AR Grade)',
    packSize: '100 gm',
    price: 650,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '6',
    name: 'Potassium Permanganate',
    casNo: '7722-64-7',
    purity: '99% (AR Grade)',
    packSize: '500 gm',
    price: 410,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '7',
    name: 'Ammonium Hydroxide',
    casNo: '1336-21-6',
    purity: '25% (AR Grade)',
    packSize: '500 ml',
    price: 210,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '8',
    name: 'Glacial Acetic Acid',
    casNo: '64-19-7',
    purity: '99% (AR Grade)',
    packSize: '500 ml',
    price: 240,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '9',
    name: 'Sodium Chloride',
    casNo: '7647-14-5',
    purity: '99.5% (AR Grade)',
    packSize: '500 gm',
    price: 90,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '10',
    name: 'Sulfuric Acid',
    casNo: '7664-93-9',
    purity: '98% (AR Grade)',
    packSize: '500 ml',
    price: 220,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '11',
    name: 'Copper Sulphate',
    casNo: '7758-99-8',
    purity: '99% (AR Grade)',
    packSize: '500 gm',
    price: 310,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '12',
    name: 'Ferric Chloride',
    casNo: '7705-08-0',
    purity: '99% (AR Grade)',
    packSize: '500 gm',
    price: 260,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '13',
    name: 'Methanol',
    casNo: '67-56-1',
    purity: '99.8% (AR Grade)',
    packSize: '500 ml',
    price: 160,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '14',
    name: 'Isopropanol',
    casNo: '67-63-0',
    purity: '99% (AR Grade)',
    packSize: '500 ml',
    price: 190,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '15',
    name: 'Acetonitrile',
    casNo: '75-05-8',
    purity: '99.9% (AR Grade)',
    packSize: '500 ml',
    price: 480,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '16',
    name: 'Benzene',
    casNo: '71-43-2',
    purity: '99% (AR Grade)',
    packSize: '500 ml',
    price: 320,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '17',
    name: 'Toluene',
    casNo: '108-88-3',
    purity: '99% (AR Grade)',
    packSize: '500 ml',
    price: 280,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '18',
    name: 'Chloroform',
    casNo: '67-66-3',
    purity: '99% (AR Grade)',
    packSize: '500 ml',
    price: 520,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '19',
    name: 'Carbon Tetrachloride',
    casNo: '56-23-5',
    purity: '99% (AR Grade)',
    packSize: '500 ml',
    price: 610,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '20',
    name: 'Diethyl Ether',
    casNo: '60-29-7',
    purity: '99% (AR Grade)',
    packSize: '500 ml',
    price: 290,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '21',
    name: 'Acetone Dimethyl Acetal',
    casNo: '100-99-2',
    purity: '99% (AR Grade)',
    packSize: '500 ml',
    price: 450,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '22',
    name: 'Dimethyl Sulfoxide',
    casNo: '67-68-5',
    purity: '99% (AR Grade)',
    packSize: '500 ml',
    price: 380,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '23',
    name: 'Pyridine',
    casNo: '110-86-1',
    purity: '99% (AR Grade)',
    packSize: '500 ml',
    price: 340,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '24',
    name: 'N,N-Dimethylformamide',
    casNo: '68-12-2',
    purity: '99% (AR Grade)',
    packSize: '500 ml',
    price: 360,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '25',
    name: 'Tetrahydrofuran',
    casNo: '109-99-9',
    purity: '99% (AR Grade)',
    packSize: '500 ml',
    price: 320,
    inStock: true,
    image: '/Lab-test.jpg',
  },
  {
    id: '26',
    name: 'Dioxane',
    casNo: '123-91-1',
    purity: '99% (AR Grade)',
    packSize: '500 ml',
    price: 370,
    inStock: true,
    image: '/products/dioxane.jpg',
  },
];

const ITEMS_PER_PAGE = 10;

export default function ProductsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = allProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.casNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(
    filteredProducts.length / ITEMS_PER_PAGE
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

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
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="mb-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
              >
                {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
                {sidebarOpen ? 'Close Filters' : 'Open Filters'}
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
                      Browse our complete range of high-quality
                      chemicals, reagents, instruments and lab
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
                <Search size={16} className="text-gray-400" />

                <input
                  type="text"
                  placeholder="Search by product name or CAS No..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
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

                  <select className="rounded-lg border border-gray-700 bg-gray-900/50 px-3 py-2 text-sm text-gray-300 transition hover:border-blue-500">
                    <option>Brand</option>
                  </select>

                  <select className="hidden rounded-lg border border-gray-700 bg-gray-900/50 px-3 py-2 text-sm text-gray-300 transition hover:border-blue-500 sm:block">
                    <option>Pack Size</option>
                  </select>

                  <select className="hidden rounded-lg border border-gray-700 bg-gray-900/50 px-3 py-2 text-sm text-gray-300 transition hover:border-blue-500 sm:block">
                    <option>Purity</option>
                  </select>
                </div>

                <div className="flex items-center gap-3">

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded-lg border border-gray-700 bg-gray-900/50 px-3 py-2 text-sm text-gray-300 transition hover:border-blue-500"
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
                    onClick={() => setViewMode('grid')}
                    className={`rounded p-2 transition ${
                      viewMode === 'grid'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-900/50 text-gray-400 hover:text-white'
                    }`}
                  >
                    <Grid3x3 size={18} />
                  </button>

                  <button
                    onClick={() => setViewMode('list')}
                    className={`rounded p-2 transition ${
                      viewMode === 'list'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-900/50 text-gray-400 hover:text-white'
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
                  startIndex + ITEMS_PER_PAGE,
                  filteredProducts.length
                )}{' '}
                of {filteredProducts.length} products
              </div>

              {/* Product Grid */}
              <div
                className={`mb-8 grid gap-4 ${
                  viewMode === 'grid'
                    ? 'grid-cols-3 sm:grid-cols-4 lg:grid-cols-5'
                    : 'grid-cols-1'
                }`}
              >
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    {...product}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mb-8 flex flex-wrap items-center justify-center gap-2">

                  <button
                    onClick={() =>
                      setCurrentPage((prev) =>
                        Math.max(1, prev - 1)
                      )
                    }
                    disabled={currentPage === 1}
                    className="rounded border border-gray-700 px-3 py-2 text-sm text-gray-300 transition hover:border-blue-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    ← Prev
                  </button>

                  {/* Page Numbers with Smart Pagination */}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                    const showPage =
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1);

                    if (!showPage && page === 2 && currentPage > 3) {
                      return (
                        <span key="ellipsis-start" className="px-2 text-gray-400">
                          ...
                        </span>
                      );
                    }

                    if (!showPage && page === totalPages - 1 && currentPage < totalPages - 2) {
                      return (
                        <span key="ellipsis-end" className="px-2 text-gray-400">
                          ...
                        </span>
                      );
                    }

                    if (!showPage) return null;

                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`rounded px-3 py-2 text-sm transition ${
                          currentPage === page
                            ? 'border border-blue-600 bg-blue-600 text-white'
                            : 'border border-gray-700 text-gray-300 hover:border-blue-500 hover:text-white'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}

                  <button
                    onClick={() =>
                      setCurrentPage((prev) =>
                        Math.min(totalPages, prev + 1)
                      )
                    }
                    disabled={currentPage === totalPages}
                    className="rounded border border-gray-700 px-3 py-2 text-sm text-gray-300 transition hover:border-blue-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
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