'use client';

import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';

interface Product {
  name: string;
  letter: string;
}

// Sample products data - organize by first letter
const PRODUCTS_DATA: Product[] = [
  // A
  { name: 'Acetic Acid', letter: 'A' },
  { name: 'Acetone', letter: 'A' },
  { name: 'Acridine', letter: 'A' },
  { name: 'Acrylamide', letter: 'A' },
  { name: 'Allyl Alcohol', letter: 'A' },
  { name: 'Aluminum Chloride', letter: 'A' },
  { name: 'Ammonia Solution', letter: 'A' },
  { name: 'Ammonium Acetate', letter: 'A' },
  { name: 'Ammonium Chloride', letter: 'A' },
  { name: 'Ammonium Hydroxide', letter: 'A' },
  { name: 'Ammonium Nitrate', letter: 'A' },
  { name: 'Aniline', letter: 'A' },
  { name: 'Anthracene', letter: 'A' },
  { name: 'Antimony Trichloride', letter: 'A' },
  { name: 'Ascorbic Acid', letter: 'A' },
  { name: 'Aspartic Acid', letter: 'A' },
  { name: 'Azelaic Acid', letter: 'A' },
  { name: 'Azobenzene', letter: 'A' },
  { name: 'Azophloxine', letter: 'A' },
  { name: 'Azure A', letter: 'A' },
  { name: 'Agar', letter: 'A' },
  { name: 'Aldehyde (Formaldehyde)', letter: 'A' },
  { name: 'Allyl Bromide', letter: 'A' },
  { name: 'Allyl Chloride', letter: 'A' },
  { name: 'Allylamine', letter: 'A' },
  { name: 'Aluminum Sulphate', letter: 'A' },
  { name: 'Amino Acetic Acid', letter: 'A' },
  { name: 'Amyl Alcohol', letter: 'A' },
  { name: 'Amylose', letter: 'A' },
  { name: 'Arachidic Acid', letter: 'A' },
  // B
  { name: 'Barium Chloride', letter: 'B' },
  { name: 'Benzene', letter: 'B' },
  { name: 'Benzyl Alcohol', letter: 'B' },
  { name: 'Benzoic Acid', letter: 'B' },
  { name: 'Benzaldehyde', letter: 'B' },
  { name: 'Benzene Sulphonic Acid', letter: 'B' },
  // C
  { name: 'Calcium Chloride', letter: 'C' },
  { name: 'Carbolic Acid', letter: 'C' },
  { name: 'Carbon Tetrachloride', letter: 'C' },
  { name: 'Chloroacetic Acid', letter: 'C' },
  // D
  { name: 'Diethyl Ether', letter: 'D' },
  { name: 'Dichloromethane', letter: 'D' },
  // E
  { name: 'Ethanol', letter: 'E' },
  { name: 'Ethyl Acetate', letter: 'E' },
  // F
  { name: 'Formaldehyde', letter: 'F' },
  { name: 'Formic Acid', letter: 'F' },
  // G
  { name: 'Glycerol', letter: 'G' },
  { name: 'Glucose', letter: 'G' },
  // H
  { name: 'Hydrochloric Acid', letter: 'H' },
  { name: 'Hydrogen Peroxide', letter: 'H' },
  // I
  { name: 'Isopropyl Alcohol', letter: 'I' },
  // J
  { name: 'Jojoba Oil', letter: 'J' },
  // K
  { name: 'Kaolin', letter: 'K' },
  // L
  { name: 'Lactic Acid', letter: 'L' },
  { name: 'Levulose', letter: 'L' },
  // M
  { name: 'Methanol', letter: 'M' },
  { name: 'Methylene Chloride', letter: 'M' },
  // N
  { name: 'Nitric Acid', letter: 'N' },
  { name: 'Sodium Nitrate', letter: 'N' },
  // O
  { name: 'Oxalic Acid', letter: 'O' },
  // P
  { name: 'Phosphoric Acid', letter: 'P' },
  { name: 'Potassium Chloride', letter: 'P' },
  // Q
  { name: 'Quinine', letter: 'Q' },
  // R
  { name: 'Resorcinol', letter: 'R' },
  // S
  { name: 'Sodium Chloride', letter: 'S' },
  { name: 'Sulfuric Acid', letter: 'S' },
  // T
  { name: 'Toluene', letter: 'T' },
  { name: 'Tartaric Acid', letter: 'T' },
  // U
  { name: 'Urea', letter: 'U' },
  // V
  { name: 'Vanillin', letter: 'V' },
  // W
  { name: 'Water (Distilled)', letter: 'W' },
  // X
  { name: 'Xylene', letter: 'X' },
  // Y
  { name: 'Yeast Extract', letter: 'Y' },
  // Z
  { name: 'Zinc Chloride', letter: 'Z' },
  { name: 'Zinc Sulphate', letter: 'Z' },
];

export default function AZProductsPage() {
  const [selectedLetter, setSelectedLetter] = useState<string | null>('A');
  const [searchTerm, setSearchTerm] = useState('');

  const alphabet = ['All', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];

  // Filter products based on selected letter and search term
  const filteredProducts = useMemo(() => {
    let filtered = PRODUCTS_DATA;

    // Filter by letter
    if (selectedLetter && selectedLetter !== 'All') {
      filtered = filtered.filter((p) => p.letter === selectedLetter);
    }

    // Filter by search term
    if (searchTerm.trim()) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [selectedLetter, searchTerm]);

  // Group products by letter for display
  const groupedProducts = useMemo(() => {
    const groups: { [key: string]: Product[] } = {};
    filteredProducts.forEach((product) => {
      if (!groups[product.letter]) {
        groups[product.letter] = [];
      }
      groups[product.letter].push(product);
    });
    return groups;
  }, [filteredProducts]);

  const letters = Object.keys(groupedProducts).sort();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Hero Section */}
      <div className="w-full bg-gradient-to-r from-slate-950 via-slate-900 to-blue-900/20 pt-12 pb-8 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-3">A-Z PRODUCTS</h1>
          <p className="text-lg text-gray-300">
            Browse our complete range of products alphabetically
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-4 md:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Alphabet Browser */}
          <div className="mb-8">
            <p className="text-gray-400 text-sm mb-4">Browse by Alphabet</p>
            <div className="flex flex-wrap gap-2 items-center">
              {alphabet.map((letter) => (
                <button
                  key={letter}
                  onClick={() => setSelectedLetter(letter === 'All' ? null : letter)}
                  className={`px-3 py-2 rounded-lg font-semibold transition-all ${
                    (letter === 'All' && !selectedLetter) || selectedLetter === letter
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                  }`}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>

          {/* Product Count and Search */}
          <div className="flex items-center justify-between mb-8 flex-col md:flex-row gap-4">
            <p className="text-gray-400">
              Showing {filteredProducts.length} products
            </p>
            <div className="w-full md:w-96 relative">
              <input
                type="text"
                placeholder="Search within A-Z products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 transition"
              />
              <Search className="absolute right-3 top-3.5 text-gray-500" size={20} />
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Products List */}
            <div className="lg:col-span-3">
              {letters.length > 0 ? (
                <div className="space-y-8">
                  {letters.map((letter) => (
                    <div key={letter} className="border border-gray-700 rounded-lg p-6 bg-slate-900/50 hover:border-blue-500/50 transition">
                      {/* Letter Header */}
                      <h2 className="text-2xl font-bold text-blue-400 mb-6">{letter}</h2>

                      {/* Products Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {groupedProducts[letter].map((product, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-4 bg-slate-800 rounded-lg hover:bg-slate-700 transition cursor-pointer group"
                          >
                            <span className="text-gray-200 group-hover:text-blue-400 transition">
                              {product.name}
                            </span>
                            <span className="text-gray-600 group-hover:text-gray-400 transition">
                              →
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-400 text-lg">
                    No products found matching your search.
                  </p>
                </div>
              )}
            </div>

            {/* Quick Links Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-4 space-y-4">
                <h3 className="text-xl font-bold mb-6">Quick Links</h3>

                <div className="bg-slate-900 border border-gray-700 rounded-lg p-6 hover:border-blue-500 transition cursor-pointer group">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-900/50 rounded-lg group-hover:bg-blue-900 transition">
                      <svg
                        className="w-5 h-5 text-blue-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 6h16M4 12h16M4 18h16"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1 group-hover:text-blue-400 transition">
                        All Products
                      </h4>
                      <p className="text-sm text-gray-400">View all our products</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 border border-gray-700 rounded-lg p-6 hover:border-blue-500 transition cursor-pointer group">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-900/50 rounded-lg group-hover:bg-blue-900 transition">
                      <svg
                        className="w-5 h-5 text-blue-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1 group-hover:text-blue-400 transition">
                        Most Popular
                      </h4>
                      <p className="text-sm text-gray-400">Top selling products</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 border border-gray-700 rounded-lg p-6 hover:border-blue-500 transition cursor-pointer group">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-900/50 rounded-lg group-hover:bg-blue-900 transition">
                      <svg
                        className="w-5 h-5 text-blue-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1 group-hover:text-blue-400 transition">
                        New Arrivals
                      </h4>
                      <p className="text-sm text-gray-400">Recently added products</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 border border-gray-700 rounded-lg p-6 hover:border-blue-500 transition cursor-pointer group">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-900/50 rounded-lg group-hover:bg-blue-900 transition">
                      <svg
                        className="w-5 h-5 text-blue-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1 group-hover:text-blue-400 transition">
                        Custom Products
                      </h4>
                      <p className="text-sm text-gray-400">Tailored to your needs</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-600 rounded-lg p-6 hover:bg-blue-700 transition cursor-pointer">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-700 rounded-lg">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1 text-white">
                        Request for Quote
                      </h4>
                      <p className="text-sm text-blue-100">Get a custom quote</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
