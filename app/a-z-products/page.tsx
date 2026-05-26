'use client';

import { useState, useMemo, useEffect } from 'react';
import { Search } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

import {
  Package,
  Star,
  Sparkles,
  Settings,
  Mail,
} from 'lucide-react';

import { useRouter } from 'next/navigation';

interface Product {
  id: number;
  name: string;
  slug: string;
}

export default function AZProductsPage() {
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedLetter, setSelectedLetter] = useState<string | null>('A');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const alphabet = [
    'All','A','B','C','D','E','F','G','H','I','J','K','L',
    'M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // ✅ FILTER LOGIC
  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    let filtered = products;

    if (term) {
      return products.filter((p) =>
        (p.name ?? '').toLowerCase().includes(term)
      );
    }

    if (selectedLetter && selectedLetter !== 'All') {
      filtered = products.filter(
        (p) =>
          (p.name ?? '').charAt(0).toUpperCase() === selectedLetter
      );
    }

    return filtered;
  }, [products, selectedLetter, searchTerm]);

  // GROUP BY LETTER
  const groupedProducts = useMemo(() => {
    const groups: Record<string, Product[]> = {};

    filteredProducts.forEach((p) => {
      const letter = (p.name?.charAt(0).toUpperCase() || '#');

      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(p);
    });

    return groups;
  }, [filteredProducts]);

  const letters = Object.keys(groupedProducts).sort();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        Loading products...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white">

      <Navbar />

      {/* HERO */}
      <div className="relative bg-gradient-to-r from-slate-950 via-slate-900 to-blue-900/20 py-12 px-4 border-b border-slate-800">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-blue-500 blur-3xl rounded-full" />
        </div>

        <div className="max-w-[1400px] mx-auto relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
            A-Z PRODUCTS
          </h1>
          <p className="text-gray-300 mt-2">
            Browse our complete range of chemicals alphabetically
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 max-w-[1400px] mx-auto w-full px-4 md:px-6 py-8">

        {/* ALPHABET BAR */}
        <div className="mb-6 overflow-x-auto">
          <div className="flex gap-2 min-w-max bg-slate-900/40 p-2 rounded-xl border border-slate-800">
            {alphabet.map((l) => (
              <button
                key={l}
                onClick={() => {
                  setSearchTerm('');
                  setSelectedLetter(l === 'All' ? null : l);
                }}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap
                  ${(l === 'All' && !selectedLetter) || selectedLetter === l
                    ? 'bg-blue-600 text-white shadow'
                    : 'text-gray-300 hover:bg-slate-800'
                  }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        {/* TOP BAR */}
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">

          <p className="text-gray-400 text-sm">
            Showing <span className="text-white font-semibold">{filteredProducts.length}</span> products
          </p>

          <div className="relative w-full md:w-[340px]">
            <input
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setSelectedLetter(null);
              }}
              placeholder="Search within A-Z products..."
              className="w-full px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-lg outline-none focus:border-blue-500"
            />
            <Search className="absolute right-3 top-2.5 text-gray-500" size={18} />
          </div>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* PRODUCTS */}
          <div className="lg:col-span-3 space-y-6">

            {letters.length === 0 ? (
              <p className="text-gray-400">No products found</p>
            ) : (
              letters.map((letter) => (
                <div
                  key={letter}
                  className="border border-slate-800 rounded-xl bg-slate-900/30 overflow-hidden"
                >

                  <div className="px-5 py-3 border-b border-slate-800 bg-slate-900/60">
                    <h2 className="text-blue-400 font-bold text-xl">
                      {letter}
                    </h2>
                  </div>

                  <div className="grid md:grid-cols-3 gap-3 p-5">
                    {groupedProducts[letter]?.map((p) => (
                      <div
                        key={p.id}
                        className="flex justify-between items-center bg-slate-800 hover:bg-slate-700 transition p-3 rounded-lg cursor-pointer group"
                      >
                        <span className="text-gray-200 text-sm group-hover:text-white">
                          {p.name}
                        </span>
                        <span className="text-gray-500 group-hover:text-blue-400">
                          →
                        </span>
                      </div>
                    ))}
                  </div>

                </div>
              ))
            )}

          </div>

          {/* SIDEBAR */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-4">

            <h3 className="text-lg font-semibold">Quick Links</h3>

            <div className="space-y-2">
              {[
                { title: 'All Products', desc: 'View complete catalogue', icon: Package, path: '/products' },
                { title: 'Most Popular', desc: 'Top selling products', icon: Star, path: '/popular' },
                { title: 'New Arrivals', desc: 'Recently added items', icon: Sparkles, path: '/new-arrivals' },
                { title: 'Custom Products', desc: 'Tailored solutions', icon: Settings, path: '/custom-products' },
                { title: 'Request Quote', desc: 'Get custom pricing', icon: Mail, path: '/enquiry' },
              ].map((item, i) => {
                const Icon = item.icon;

                return (
                  <div
                    key={i}
                    onClick={() => router.push(item.path)}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-800 transition cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">

                      <div className="w-9 h-9 rounded-full border border-blue-500/40 bg-blue-500/10 flex items-center justify-center">
                        <Icon size={16} className="text-blue-400" />
                      </div>

                      <div>
                        <p className="font-medium text-white group-hover:text-blue-400">
                          {item.title}
                        </p>
                        <p className="text-xs text-gray-400">
                          {item.desc}
                        </p>
                      </div>

                    </div>

                    <span className="text-gray-500 group-hover:text-blue-400">
                      →
                    </span>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}