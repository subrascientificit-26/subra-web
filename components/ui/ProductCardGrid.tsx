"use client";

import ProductCard from "@/components/ProductCard";
import type { FormattedProduct } from "@/lib/products";

interface ProductCardGridProps {
  products: FormattedProduct[];
  viewMode?: "grid" | "list";
  onFavoriteToggle?: (productId: string, isFavorite: boolean) => void | Promise<void>;
  className?: string;
}

export default function ProductCardGrid({
  products,
  viewMode = "grid",
  onFavoriteToggle,
  className = "mb-8",
}: ProductCardGridProps) {
  return (
    <div
      className={`grid gap-4 ${
        viewMode === "grid"
          ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
          : "grid-cols-1"
      } ${className}`}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          {...product}
          onFavoriteToggle={(isFavorite) =>
            onFavoriteToggle?.(product.id, isFavorite)
          }
        />
      ))}
    </div>
  );
}
