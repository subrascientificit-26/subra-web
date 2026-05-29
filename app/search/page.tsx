'use client';

import { useState, useMemo } from 'react';
import { Search, Heart, ShoppingCart, Settings, List } from 'lucide-react';
import SearchFilters from '@/components/SearchFilters';
import SearchSidebar from '@/components/SearchSidebar';
import SearchProductCard from '@/components/SearchProductCard';

interface Product {
  id: string;
  name: string;
  casNo: string;
  purity: string;
  packSize: string;
  brand: string;
  price: number;
  inStock: boolean;
  badge?: 'Best Seller' | 'Popular';
  image: string;
}

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Acetone AR Grade',
    casNo: '67-64-1',
    purity: 'Min. 99.5%',
    packSize: '500 ml',
    brand: 'Patient',
    price: 350.0,
    inStock: true,
    badge: 'Best Seller',
    image: '/acetone.jpg',
  },
  {
    id: '2',
    name: 'Acetone Extra Pure',
    casNo: '67-64-1',
    purity: 'Min. 99.8%',
    packSize: '1 L',
    brand: 'Qualigens',
    price: 680.0,
    inStock: true,
    badge: 'Popular',
    image: '/acetone.jpg',
  },
  {
    id: '3',
    name: 'Acetone HPLC Grade',
    casNo: '67-64-1',
    purity: 'Min. 99.8%',
    packSize: '1 L',
    brand: 'Merck',
    price: 1250.0,
    inStock: true,
    image: '/acetone.jpg',
  },
  {
    id: '4',
    name: 'Acetone LR Grade',
    casNo: '67-64-1',
    purity: 'Min. 99.9%',
    packSize: '500 ml',
    brand: 'Rankem',
    price: 280.0,
    inStock: true,
    image: '/acetone.jpg',
  },
  {
    id: '5',
    name: 'Acetone AR Grade',
    casNo: '67-64-1',
    purity: 'Min. 99.5%',
    packSize: '2.5 L',
    brand: 'Patient',
    price: 1450.0,
    inStock: true,
    image: '/acetone.jpg',
  },
  {
    id: '6',
    name: 'Acetone Extra Pure',
    casNo: '67-64-1',
    purity: 'Min. 99.8%',
    packSize: '4 L',
    brand: 'Qualigens',
    price: 2350.0,
    inStock: true,
    image: '/acetone.jpg',
  },
  {
    id: '7',
    name: 'Acetone HPLC Grade',
    casNo: '67-64-1',
    purity: 'Min. 99.8%',
    packSize: '2.5 L',
    brand: 'Merck',
    price: 2850.0,
    inStock: true,
    image: '/acetone.jpg',
  },
  {
    id: '8',
    name: 'Acetone HPLC Grade',
    casNo: '67-64-1',
    purity: 'Min. 99.9%',
    packSize: '4 L',
    brand: 'Rankem',
    price: 4950.0,
    inStock: true,
    image: '/acetone.jpg',
  },
  {
    id: '9',
    name: 'Acetone AR Grade',
    casNo: '67-64-1',
    purity: 'Min. 99.5%',
    packSize: '500 ml',
    brand: 'Loba Chemie',
    price: 320.0,
    inStock: true,
    image: '/acetone.jpg',
  },
  {
    id: '10',
    name: 'Acetone Extra Pure',
    casNo: '67-64-1',
    purity: 'Min. 99.8%',
    packSize: '1 L',
    brand: 'Patient',
    price: 720.0,
    inStock: true,
    image: '/acetone.jpg',
  },
  {
    id: '11',
    name: 'Acetone HPLC Grade',
    casNo: '67-64-1',
    purity: 'Min. 99.8%',
    packSize: '500 ml',
    brand: 'Qualigens',
    price: 680.0,
    inStock: true,
    image: '/acetone.jpg',
  },
  {
    id: '12',
    name: 'Acetone LR Grade',
    casNo: '67-64-1',
    purity: 'Min. 99.5%',
    packSize: '1 L',
    brand: 'Merck',
    price: 890.0,
    inStock: true,
    image: '/acetone.jpg',
  },
];

export default function SearchResultsPage() {
  const searchQuery = 'acetone';
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<{
    categories: string[];
    brands: string[];
    packSizes: string[];
    purities: string[];
  }>({
    categories: [],
    brands: [],
    packSizes: [],
    purities: [],
  });

  const itemsPerPage = 12;

  // Filter products based on selected filters
  const filteredProducts = useMemo(() => {
    return SAMPLE_PRODUCTS.filter((product) => {
      if (
        filters.brands.length > 0 &&
        !filters.brands.includes(product.brand)
      ) {
        return false;
      }
      if (
        filters.packSizes.length > 0 &&
        !filters.packSizes.includes(product.packSize)
      ) {
        return false;
      }
      if (
        filters.purities.length > 0 &&
        !filters.purities.includes(product.purity)
      ) {
        return false;
      }
      return true;
    });
  }, [filters]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const products = [...filteredProducts];
    switch (sortBy) {
      case 'price-low':
        return products.sort((a, b) => a.price - b.price);
      case 'price-high':
        return products.sort((a, b) => b.price - a.price);
      case 'name':
        return products.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return products;
    }
  }, [filteredProducts, sortBy]);

  // Paginate products
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedProducts, currentPage]);

  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Breadcrumb */}
      <div className="bg-slate-900 px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm">
            <a href="/" className="text-blue-400 hover:text-blue-300">
              Home
            </a>
            <span className="text-gray-500">›</span>
            <span className="text-gray-400">Search</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 md:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">
              Search Results for "{searchQuery}"
            </h1>
            <p className="text-gray-400">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
              {Math.min(currentPage * itemsPerPage, sortedProducts.length)} of{' '}
              {sortedProducts.length} results
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left Sidebar - Filters */}
            <div className="lg:col-span-1">
              <SearchFilters filters={filters} setFilters={setFilters} />
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Sort and View Options */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <label className="text-sm font-semibold">Sort by:</label>
                  <select
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="px-4 py-2 bg-slate-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Product Name</option>
                  </select>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition ${
                      viewMode === 'grid'
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-900 text-gray-400 hover:bg-slate-800'
                    }`}
                  >
                    <Settings size={20} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition ${
                      viewMode === 'list'
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-900 text-gray-400 hover:bg-slate-800'
                    }`}
                  >
                    <List size={20} />
                  </button>
                </div>
              </div>

              {/* Products Grid */}
              {paginatedProducts.length > 0 ? (
                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                      : 'space-y-4'
                  }
                >
                  {paginatedProducts.map((product) => (
                    <SearchProductCard
                      key={product.id}
                      product={product}
                      viewMode={viewMode}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-400 text-lg">No products found</p>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12 pt-8 border-t border-gray-700">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-2 bg-slate-900 border border-gray-700 rounded-lg text-white hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    ‹
                  </button>

                  {Array.from({ length: Math.min(totalPages, 5) }).map(
                    (_, i) => {
                      const pageNum = i + 1;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => {
                            setCurrentPage(pageNum);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`px-3 py-2 rounded-lg transition ${
                            currentPage === pageNum
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-900 border border-gray-700 text-white hover:bg-slate-800'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    }
                  )}

                  {totalPages > 5 && (
                    <>
                      <span className="text-gray-500">...</span>
                      <button
                        onClick={() => {
                          setCurrentPage(totalPages);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="px-3 py-2 bg-slate-900 border border-gray-700 rounded-lg text-white hover:bg-slate-800 transition"
                      >
                        {totalPages}
                      </button>
                    </>
                  )}

                  <button
                    onClick={() =>
                      setCurrentPage(Math.min(totalPages, currentPage + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 bg-slate-900 border border-gray-700 rounded-lg text-white hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    ›
                  </button>
                </div>
              )}
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1">
              <SearchSidebar />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
