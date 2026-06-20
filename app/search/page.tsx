'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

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
  { value: 'name', label: 'Product Name' },
];

function SearchPageContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') ?? '';

  const [products, setProducts] = useState<FormattedProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(formatProducts(data)))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const sidebarCategories = useMemo(() => {
    const categories = products
      .map((product) => product.category)
      .filter((category) => category && category !== 'N/A');
    return Array.from(new Set(categories)).sort((a, b) => a.localeCompare(b));
  }, [products]);

  const filteredProducts = useMemo(() => {
    const byQuery = filterProducts(products, {
      searchTerm: query,
      category: selectedCategory,
    });
    return byQuery;
  }, [products, query, selectedCategory]);

  const sortedProducts = useMemo(
    () => sortProducts(filteredProducts, sortBy),
    [filteredProducts, sortBy]
  );

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [query, selectedCategory, sortBy]);

  if (loading) {
    return <LoadingState message="Searching products..." fullScreen />;
  }

  const displayQuery = query.trim() || 'all products';

  return (
    <div className="min-h-screen flex flex-col bg-[#020817]">
      <Navbar />

      <div className="flex-grow">
        <div className="mx-auto max-w-[1650px] px-3 py-4 sm:px-5 lg:px-6">
          <PageHero
            title={query.trim() ? `Search: "${query.trim()}"` : 'Search Products'}
            description={`Showing results for ${displayQuery}. Refine with category filters or sort options.`}
            breadcrumbs={[
              { label: 'Home', href: ROUTES.home },
              { label: 'Search' },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[280px_1fr]">
            <CategorySidebar
              categories={sidebarCategories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            <div className="min-w-0">
              <ListingToolbar
                sortBy={sortBy}
                onSortChange={(value) => setSortBy(value as SortOption)}
                sortOptions={SORT_OPTIONS}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                resultCount={sortedProducts.length}
              />

              {paginatedProducts.length === 0 ? (
                <EmptyState
                  title="No products found"
                  description="Try a different search term or browse all products."
                  action={
                    <Link
                      href={ROUTES.products}
                      className="inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                    >
                      Browse All Products
                    </Link>
                  }
                />
              ) : (
                <div
                  className={`mb-8 grid gap-4 ${
                    viewMode === 'grid'
                      ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
                      : 'grid-cols-1'
                  }`}
                >
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} {...product} />
                  ))}
                </div>
              )}

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={sortedProducts.length}
                itemsPerPage={ITEMS_PER_PAGE}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function SearchResultsPage() {
  return (
    <Suspense fallback={<LoadingState message="Loading search..." fullScreen />}>
      <SearchPageContent />
    </Suspense>
  );
}
