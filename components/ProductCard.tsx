import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { ROUTES } from "@/lib/routes";
import { DEFAULT_PRODUCT_IMAGE } from "@/lib/products";

interface ProductCardProps {
  id: string;
  name: string;
  casNo: string;
  purity: string;
  packSize: string;
  price: number | null;
  inStock: boolean;
  image: string;
  category?: string;
  subCategory?: string;
  onFavoriteToggle?: () => void;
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
  category,
  subCategory,
}: ProductCardProps) {
  const [imageSrc, setImageSrc] = useState(image || DEFAULT_PRODUCT_IMAGE);

  useEffect(() => {
    setImageSrc(image || DEFAULT_PRODUCT_IMAGE);
  }, [image]);

  const handleImageError = () => {
    setImageSrc((current) =>
      current === DEFAULT_PRODUCT_IMAGE ? current : DEFAULT_PRODUCT_IMAGE
    );
  };

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-gray-700/50 bg-[#0f172a] transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-900/30">
      <div className="absolute right-1 top-1 z-10">
        <button
          type="button"
          aria-label={`Add ${name} to favorites`}
          className="rounded-full bg-black/30 p-1 text-white backdrop-blur-sm transition hover:bg-black/50"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
          }}
        >
          <Heart size={14} className="fill-none stroke-white" />
        </button>
      </div>

      <Link href={ROUTES.productDetail(id)} className="flex h-full flex-col">
        <div className="relative h-32 overflow-hidden bg-gray-800">
          <Image
            src={imageSrc}
            alt={name || "Product image"}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            onError={handleImageError}
          />

          <div className="absolute inset-0 bg-black/30 transition-all duration-300 group-hover:bg-black/20" />
        </div>

        <div className="flex flex-1 flex-col p-2.5">
          <h3 className="mb-1.5 line-clamp-2 text-xs font-semibold text-white transition-colors duration-300 group-hover:text-blue-400">
            {name || "Unnamed product"}
          </h3>

          <div className="mb-1 flex flex-wrap gap-1">
            {category && (
              <span className="rounded border border-blue-500/40 bg-blue-500/10 px-1.5 py-0.5 text-[9px] uppercase tracking-wide text-blue-200">
                {category}
              </span>
            )}

            {subCategory && (
              <span className="rounded border border-slate-600 bg-slate-800 px-1.5 py-0.5 text-[9px] uppercase tracking-wide text-slate-200">
                {subCategory}
              </span>
            )}
          </div>

          <div className="mb-1 flex-1 space-y-0.5 text-[10px] text-gray-400">
            <p className="line-clamp-1">
              <span className="text-gray-500">CAS No:</span> {casNo || "N/A"}
            </p>

            <p className="line-clamp-1">
              <span className="text-gray-500">Purity:</span> {purity || "N/A"}
            </p>

            <p className="line-clamp-1">
              <span className="text-gray-500">Pack Size:</span> {packSize || "N/A"}
            </p>

            {inStock ? (
              <div className="inline-flex w-fit items-center rounded-sm bg-green-600 px-1 py-[3px] text-[12px] font-medium leading-none text-white">
                In Stock
              </div>
            ) : (
              <div className="inline-flex w-fit items-center rounded-sm bg-amber-700 px-1 py-[3px] text-[12px] font-medium leading-none text-white">
                Out of Stock
              </div>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between gap-1.5">
            <div className="text-xs font-bold text-blue-400">
              {price === null || Number.isNaN(price) ? "Price N/A" : `₹${price}`}
            </div>

            <span className="rounded border border-blue-500 bg-transparent px-1.5 py-0.5 text-[10px] font-semibold text-blue-400 transition group-hover:bg-blue-500/10">
              View Details
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
