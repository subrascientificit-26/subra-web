'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Package, Mail } from 'lucide-react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { LoadingState, PageHero, SearchInput } from '@/components/ui';
import { NAV_LINKS, ROUTES } from '@/lib/routes';

interface Product {
  id: number;
  name: string;
  slug: string;
}

function AZProductsContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedLetter, setSelectedLetter] = useState<string | null>('A');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const alphabet = [
    'All', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L',
    'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
  ];

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    if (term) {
      return products.filter((product) =>
        (product.name ?? '').toLowerCase().includes(term)
      );
    }

    if (selectedLetter && selectedLetter !== 'All') {
      return products.filter(
        (product) =>
          (product.name ?? '').charAt(0).toUpperCase() === selectedLetter
      );
    }

    return products;
  }, [products, selectedLetter, searchTerm]);

  const groupedProducts = useMemo(() => {
    const groups: Record<string, Product[]> = {};

    filteredProducts.forEach((product) => {
      const letter = product.name?.charAt(0).toUpperCase() || '#';
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(product);
    });

    return groups;
  }, [filteredProducts]);

  const letters = Object.keys(groupedProducts).sort();

  if (loading) {
    return <LoadingState message="Loading products..." fullScreen />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#020817]">
      <Navbar />

      <div className="flex-grow">
        <div className="mx-auto max-w-[1400px] px-4 py-4 md:px-6">
          <PageHero
            title="A-Z Products"
            description="Browse our complete range of chemicals alphabetically."
            breadcrumbs={[
              { label: 'Home', href: ROUTES.home },
              { label: 'A-Z Products' },
            ]}
          />

          <div className="mb-6 overflow-x-auto">
            <div className="flex min-w-max gap-2 rounded-xl border border-slate-800 bg-slate-900/40 p-2">
              {alphabet.map((letter) => (
                <button
                  key={letter}
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedLetter(letter === 'All' ? null : letter);
                  }}
                  className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition ${
                    (letter === 'All' && !selectedLetter) || selectedLetter === letter
                      ? 'bg-blue-600 text-white shadow'
                      : 'text-gray-300 hover:bg-slate-800'
                  }`}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <p className="text-sm text-gray-400">
              Showing{' '}
              <span className="font-semibold text-white">{filteredProducts.length}</span>{' '}
              products
            </p>

            <div className="w-full md:w-[340px]">
              <SearchInput
                value={searchTerm}
                onChange={(value) => {
                  setSearchTerm(value);
                  setSelectedLetter(null);
                }}
                placeholder="Search within A-Z products..."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
            <div className="space-y-6 lg:col-span-3">
              {letters.length === 0 ? (
                <div className="rounded-2xl border border-gray-700 bg-[#071224]/50 p-10 text-center text-gray-400">
                  No products found
                </div>
              ) : (
                letters.map((letter) => (
                  <div
                    key={letter}
                    className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/30"
                  >
                    <div className="border-b border-slate-800 bg-slate-900/60 px-5 py-3">
                      <h2 className="text-xl font-bold text-blue-400">{letter}</h2>
                    </div>

                    <div className="grid gap-3 p-5 md:grid-cols-3">
                      {groupedProducts[letter]?.map((product) => (
                        <Link
                          key={product.id}
                          href={ROUTES.productDetail(product.id)}
                          className="group flex items-center justify-between rounded-lg bg-slate-800 p-3 transition hover:bg-slate-700"
                        >
                          <span className="text-sm text-gray-200 group-hover:text-white">
                            {product.name}
                          </span>
                          <span className="text-gray-500 group-hover:text-blue-400">→</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
              <h3 className="text-lg font-semibold">Quick Links</h3>
              <div className="space-y-2">
                {NAV_LINKS.azSidebar.map((item) => {
                  const Icon =
                    item.title === 'All Products'
                      ? Package
                      : item.title === 'Request Quote'
                        ? Mail
                        : Package;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex items-center justify-between rounded-lg p-3 transition hover:bg-slate-800"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-500/40 bg-blue-500/10">
                          <Icon size={16} className="text-blue-400" />
                        </div>
                        <p className="font-medium text-white group-hover:text-blue-400">
                          {item.title}
                        </p>
                      </div>
                      <span className="text-gray-500 group-hover:text-blue-400">→</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function AZProductsPage() {
  return (
    <Suspense fallback={<LoadingState message="Loading..." fullScreen />}>
      <AZProductsContent />
    </Suspense>
  );
}
