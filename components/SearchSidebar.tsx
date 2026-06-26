'use client';

import { Search, AlertCircle, Users } from 'lucide-react';

export default function SearchSidebar() {
  const suggestions = [
    'Acetone AR Grade',
    'Acetone Extra Pure',
    'Acetone HPLC',
    'Acetone Solvent',
  ];

  return (
    <div className="space-y-6 sticky top-4">
      {/* Search Tips */}
      <div className="border border-gray-700 rounded-lg p-6 bg-slate-900/50">
        <div className="flex items-center gap-3 mb-4">
          <Search className="text-blue-400" size={24} />
          <h3 className="text-lg font-bold">Search Tips</h3>
        </div>
        <p className="text-sm text-gray-400 leading-relaxed">
          Check spelling or try more general keywords.
        </p>
      </div>

      {/* Did you mean? */}
      <div className="border border-gray-700 rounded-lg p-6 bg-slate-900/50">
        <h3 className="text-lg font-bold mb-4">Did you mean?</h3>
        <div className="space-y-3">
          {suggestions.map((suggestion) => (
            <a
              key={suggestion}
              href={`/search?q=${encodeURIComponent(suggestion)}`}
              className="block text-blue-400 hover:text-blue-300 text-sm transition"
            >
              {suggestion}
            </a>
          ))}
        </div>
      </div>

      {/* Can't find what you're looking for? */}
      <div className="border border-gray-700 rounded-lg p-6 bg-slate-900/50">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="text-blue-400" size={24} />
          <h3 className="font-bold">Can't find what you're looking for?</h3>
        </div>
        <p className="text-sm text-gray-400 mb-4">
          We can help you find the right product.
        </p>
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition">
          Request for Quote
        </button>
      </div>

      {/* Need Bulk Quantity? */}
      <div className="border border-gray-700 rounded-lg p-6 bg-slate-900/50">
        <div className="flex items-center gap-3 mb-4">
          <Users className="text-blue-400" size={24} />
          <h3 className="font-bold">Need Bulk Quantity?</h3>
        </div>
        {/* <p className="text-sm text-gray-400 mb-4">
          Get special pricing for bulk orders.
        </p> */}
        <button className="w-full bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2 rounded-lg transition border border-gray-700">
          Contact Sales
        </button>
      </div>
    </div>
  );
}
