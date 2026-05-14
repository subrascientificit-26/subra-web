import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  casNo: string;
  purity: string;
  packSize: string;
  price: number;
  inStock: boolean;
  image: string;
}

export default function ProductCard({
  id,
  name,
  casNo,
  purity,
  packSize,
  price,
  inStock,
  image,
}: ProductCardProps) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-gray-700/50 bg-[#0f172a] transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-900/30">

      {/* Product Image */}
      <div className="relative h-32 overflow-hidden bg-gray-800">
        <Image
          src={image || "/Lab-test.jpg"}
          alt={name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all duration-300" />

        {/* Favorite Icon */}
        <button className="absolute right-1 top-1 rounded-full bg-black/30 p-1 text-white transition hover:bg-black/50 backdrop-blur-sm">
          <Heart size={14} className="stroke-white fill-none" />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-2.5">

        {/* Product Name */}
        <h3 className="mb-1.5 line-clamp-2 text-xs font-semibold text-white transition-colors duration-300 group-hover:text-blue-400">
          {name}
        </h3>

        {/* Product Details */}
        <div className="mb-1 space-y-0.5 text-[10px] text-gray-400 flex-1">
          <p className="line-clamp-1">
            <span className="text-gray-500">CAS No:</span> {casNo}
          </p>

          <p className="line-clamp-1">
            <span className="text-gray-500">Purity:</span> {purity}
          </p>

          <p className="line-clamp-1">
            <span className="text-gray-500">Pack Size:</span> {packSize}
          </p>
          {/* Stock Badge */}
          {inStock && (
            <div className="inline-flex w-fit items-center rounded-sm bg-green-600 px-1 py-[3px] text-[12px] font-medium leading-none text-white">
              In Stock
            </div>
          )}
        </div>

        {/* Bottom Section */}
        <div className="mt-auto flex items-center justify-between gap-1.5">

          {/* Price */}
          <div className="text-xs font-bold text-blue-400">
            ₹{price}
          </div>

          {/* View Details Button */}
          <Link
            href={`/products/${id}`}
            className="rounded border border-blue-500 bg-transparent px-1.5 py-0.5 text-[10px] font-semibold text-blue-400 transition hover:bg-blue-500/10"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}