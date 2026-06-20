'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Menu, Upload, X } from 'lucide-react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import {
  CategorySidebar,
  EmptyState,
  ListingToolbar,
  LoadingState,
  PageHero,
  Pagination,
  SearchInput,
} from '@/components/ui';
import { ROUTES } from '@/lib/routes';
import {
  filterProducts,
  formatProducts,
  sortProducts,
  type FormattedProduct,
  type SortOption,
} from '@/lib/products';

const ITEMS_PER_PAGE = 5;

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'name', label: 'Name A-Z' },
];

export default function ProductsPageContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [products, setProducts] = useState<FormattedProduct[]>([]);
  const [categoryMap, setCategoryMap] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [importing, setImporting] = useState(false);
  const [importMessage, setImportMessage] = useState('');
  const [importError, setImportError] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  const loadProducts = async (showLoader = false) => {
    if (showLoader) setLoading(true);

    try {
      const res = await fetch('/api/products');
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to load products');
      }

      setProducts(formatProducts(data));
      setImportError('');
    } catch (error) {
      setImportError(error instanceof Error ? error.message : 'Failed to load products');
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts(true);
  }, []);

  useEffect(() => {
    fetch('/api/category')
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) return;
        const map: Record<string, string> = {};
        data.forEach((category: { id: number; name: string }) => {
          map[String(category.id)] = category.name;
        });
        setCategoryMap(map);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (categoryParam && categoryMap[categoryParam]) {
      setSelectedCategory(categoryMap[categoryParam]);
    }
  }, [categoryParam, categoryMap]);

  const handleExcelImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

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
    } catch (error) {
      setImportError(error instanceof Error ? error.message : 'Could not import Excel file');
    } finally {
      setImporting(false);
      event.target.value = '';
    }
  };

  const sidebarCategories = useMemo(() => {
    const categories = products
      .map((product) => product.category)
      .filter((category) => category && category !== 'N/A');

    return Array.from(new Set(categories)).sort((a, b) => a.localeCompare(b));
  }, [products]);

  const filteredProducts = useMemo(
    () => filterProducts(products, { searchTerm, category: selectedCategory }),
    [products, searchTerm, selectedCategory]
  );

  const sortedProducts = useMemo(
    () => sortProducts(filteredProducts, sortBy),
    [filteredProducts, sortBy]
  );

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, sortBy]);

  if (loading) {
    return <LoadingState message="Loading products..." fullScreen />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#020817]">
      <Navbar />

      <div className="flex-grow">
        <div className="mx-auto max-w-[1650px] px-3 py-4 sm:px-5 lg:px-6">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[280px_1fr]">
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="mb-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
              >
                {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
                {sidebarOpen ? 'Close Filters' : 'Open Filters'}
              </button>
            </div>

            <div className={`${sidebarOpen ? 'block' : 'hidden'} lg:block lg:sticky lg:top-5`}>
              <CategorySidebar
                categories={sidebarCategories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>

            <div className="min-w-0">
              <PageHero
                title="Products"
                description="Browse our complete range of high-quality chemicals, reagents, instruments and lab consumables."
                breadcrumbs={[
                  { label: 'Home', href: ROUTES.home },
                  { label: 'Products' },
                ]}
              />

              <SearchInput
                value={searchTerm}
                onChange={setSearchTerm}
                placeholder="Search by product name or CAS No..."
                className="mb-5"
              />

              <ListingToolbar
                sortBy={sortBy}
                onSortChange={(value) => setSortBy(value as SortOption)}
                sortOptions={SORT_OPTIONS}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                resultCount={sortedProducts.length}
                leftActions={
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
                }
              />

              {(importMessage || importError) && (
                <div className="mb-4 rounded-lg border border-gray-700 px-4 py-3 text-sm">
                  {importMessage && <p className="text-emerald-300">{importMessage}</p>}
                  {importError && <p className="text-rose-300">{importError}</p>}
                </div>
              )}

              {paginatedProducts.length === 0 ? (
                <EmptyState
                  title="No products found"
                  description="Try a different search term or category filter."
                />
              ) : (
                <div
                  className={`mb-8 grid gap-4 ${
                    viewMode === 'grid'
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
              )}

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={sortedProducts.length}
                itemsPerPage={ITEMS_PER_PAGE}
                onPageChange={setCurrentPage}
                className="mb-8"
              />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
