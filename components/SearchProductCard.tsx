'use client';

import Image from 'next/image';
import { Heart, ShoppingCart } from 'lucide-react';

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

interface SearchProductCardProps {
  product: Product;
  viewMode: 'grid' | 'list';
}

export default function SearchProductCard({
  product,
  viewMode,
}: SearchProductCardProps) {
  if (viewMode === 'list') {
    return (
      <div className="border border-gray-700 rounded-lg p-4 hover:border-blue-500/50 transition bg-slate-900/50">
        <div className="flex gap-4">
          {/* Image */}
          <div className="relative w-24 h-24 flex-shrink-0">
            <Image
              src={product.image || '/Lab-test.jpg'}
              alt={product.name}
              fill
              className="object-cover rounded-lg"
            />
          </div>

          {/* Content */}
          <div className="flex-1">
            <h3 className="font-semibold text-blue-400 hover:text-blue-300 mb-1">
              {product.name}
            </h3>
            <p className="text-sm text-gray-400 mb-2">
              CAS No.: {product.casNo}
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-3">
              <span>Purity: {product.purity}</span>
              <span>Pack Size: {product.packSize}</span>
              <span>Brand: {product.brand}</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p
                  className={`text-sm font-semibold ${
                    product.inStock ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </p>
                <p className="text-lg font-bold text-white">₹ {product.price}</p>
              </div>
              <div className="flex gap-2">
                <button className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition">
                  <ShoppingCart size={18} />
                </button>
                <button className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition">
                  <Heart size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid view
  return (
    <div className="border border-gray-700 rounded-lg overflow-hidden hover:border-blue-500/50 transition bg-slate-900/50 group">
      {/* Image Container */}
      <div className="relative h-40 bg-slate-800 overflow-hidden">
        <Image
          src={product.image || '/Lab-test.jpg'}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition duration-300"
        />

        {/* Badge */}
        {product.badge && (
          <div
            className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${
              product.badge === 'Best Seller'
                ? 'bg-green-600 text-white'
                : 'bg-blue-600 text-white'
            }`}
          >
            {product.badge}
          </div>
        )}

        {/* Wishlist Button */}
        <button className="absolute top-3 right-3 p-1.5 bg-black/30 hover:bg-black/50 rounded-full transition backdrop-blur-sm">
          <Heart size={16} className="text-white" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-blue-400 hover:text-blue-300 mb-2 line-clamp-2">
          {product.name}
        </h3>

        <div className="text-sm text-gray-400 space-y-1 mb-4">
          <p>CAS No.: {product.casNo}</p>
          <p>Purity: {product.purity}</p>
          <p>Pack Size: {product.packSize}</p>
          <p>Brand: {product.brand}</p>
        </div>

        {/* Stock Status */}
        <p
          className={`text-xs font-semibold mb-3 ${
            product.inStock ? 'text-green-400' : 'text-red-400'
          }`}
        >
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </p>

        {/* Price */}
        <p className="text-xl font-bold text-white mb-4">₹ {product.price.toFixed(2)}</p>

        {/* Buttons */}
        <div className="flex gap-2">
          <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-blue-400 font-semibold py-2 rounded-lg transition border border-blue-500/50">
            View Details
          </button>
          <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition flex items-center justify-center gap-2">
            <ShoppingCart size={16} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
