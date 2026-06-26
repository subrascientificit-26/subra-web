'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ROUTES, buildEnquiryUrl } from '@/lib/routes';
import {
  Star,
  Heart,
  ChevronLeft,
  ChevronRight,
  Download,
  Truck,
  ShieldCheck,
  PackageCheck,
  Headset,
} from 'lucide-react';

interface Product {
  id: number;
  name: string;
  casNo?: string;
  molecularFormula?: string;
  molecularWeight?: string | number;
  price: number;
  stock: number;
  gallery: string[];
  category?: string;
  subCategory?: string;
  isArGrade?: boolean;
  isInStock?: boolean;
  isBestSeller?: boolean;
  isFavorite?: boolean;
  description?: string;
  longDescription?: string;
  specifications: Array<{
    parameter: string;
    specification: string;
  }>;
  applications?: string;
  safetyInfo?: string;
  documents: Array<{
    name: string;
    fileUrl: string;
    type?: string;
  }>;
  packSizes?: Array<{ size: string; price: number; stock: number }>;
}

function formatMetaValue(value?: string | number | null) {
  if (value === undefined || value === null || value === '') {
    return 'nil';
  }

  const text = String(value).trim();

  if (!text || text.toLowerCase() === 'no') {
    return 'nil';
  }

  return text;
}

function formatPrice(price: number) {
  return price > 0 ? `₹ ${price.toFixed(2)}` : 'POV';
}

export default function ProductDetailClient({
  product,
}: {
  product: Product;
}) {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedPackIndex, setSelectedPackIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(Boolean(product.isFavorite));
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [galleryImages, setGalleryImages] = useState<string[]>(
    product.gallery?.length ? product.gallery : ['/noimage.jpg']
  );

  const DEFAULT_IMAGE = '/noimage.jpg';
  const hasMultipleImages = galleryImages.length > 1;
  const hasSpecifications =
    Array.isArray(product.specifications) && product.specifications.length > 0;

  const scrollGallery = (direction: 'left' | 'right') => {
    const container = document.getElementById('gallery-thumbnails');

    if (container) {
      const scrollAmount = 120;

      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handleImageError = (index: number) => {
    setGalleryImages((current) =>
      current.map((image, currentIndex) =>
        currentIndex === index && image !== DEFAULT_IMAGE
          ? DEFAULT_IMAGE
          : image
      )
    );
  };

  const coaDocument = product.documents?.find(
    (doc) =>
      doc.type === 'COA' || doc.name?.toUpperCase().includes('COA')
  );
  const sdsDocument = product.documents?.find(
    (doc) =>
      doc.type === 'SDS' ||
      doc.name?.toUpperCase().includes('MSDS') ||
      doc.name?.toUpperCase().includes('SDS')
  );

  const selectedPack = product.packSizes?.[selectedPackIndex];
  const selectedPackSize = selectedPack?.size ?? 'Standard';
  const selectedPrice = selectedPack?.price ?? product.price;

  const enquiryUrl = buildEnquiryUrl({
    productId: product.id,
    productName: product.name,
    casNo: product.casNo,
    molecularFormula: product.molecularFormula,
    molecularWeight: product.molecularWeight,
    category: product.category,
    subCategory: product.subCategory,
    quantity,
    packSize: selectedPackSize,
    price: selectedPrice,
    subject: 'product-inquiry',
  });

  const handleFavoriteToggle = async () => {
    if (favoriteLoading) return;

    const nextValue = !isFavorite;
    setFavoriteLoading(true);

    try {
      const response = await fetch(`/api/products/${product.id}/favorite`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFavorite: nextValue }),
      });

      if (!response.ok) {
        throw new Error('Failed to update favorite');
      }

      const data = await response.json();
      setIsFavorite(Boolean(data.isFavorite));
    } catch {
      setIsFavorite(isFavorite);
    } finally {
      setFavoriteLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* <div className="max-w-7xl mx-auto px-4 lg:px-6 py-6"> */}
      <div className="max-w-[1600px] mx-auto px-4 lg:px-7 py-4">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-blue-400 mb-5">
          <span className="hover:text-white cursor-pointer">
            Home
          </span>

          <span>›</span>

          <span className="hover:text-white cursor-pointer">
            Products
          </span>

          <span>›</span>

          <span className="hover:text-white cursor-pointer">
            Laboratory Chemicals
          </span>

          <span>›</span>

          <span className="text-white">
            {product.name}
          </span>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-6 items-start">

          {/* LEFT IMAGE SECTION */}
          <div className="md:col-span-1 lg:col-span-4">

            {/* MAIN IMAGE */}
            <div className="relative border border-[#1e293b] rounded-xl overflow-hidden bg-[#07101f]">

              {/* Favorite */}
              <button
                type="button"
                onClick={handleFavoriteToggle}
                disabled={favoriteLoading}
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#0f172a] border border-[#334155] flex items-center justify-center transition hover:border-rose-500 disabled:opacity-60"
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                aria-pressed={isFavorite}
              >
                <Heart
                  size={18}
                  className={
                    isFavorite
                      ? 'fill-red-500 text-red-500'
                      : 'text-gray-300 hover:text-red-400'
                  }
                />
              </button>

              {/* BIG IMAGE */}
              <div className="h-[420px] md:h-[340px] sm:h-[260px] p-6 flex items-center justify-center">

                <img
                  src={galleryImages[selectedImage] || DEFAULT_IMAGE}
                  alt={product.name}
                  className="w-full h-full object-contain scale-110 transition duration-300"
                  onError={() => handleImageError(selectedImage)}
                />
              </div>
            </div>

            {/* THUMBNAILS */}
            <div className="relative mt-3">

              {hasMultipleImages && (
                <button
                  onClick={() => scrollGallery('left')}
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-7 h-7 flex items-center justify-center"
                >
                  <ChevronLeft size={15} />
                </button>
              )}

              {/* THUMBNAIL LIST */}
              <div
                id="gallery-thumbnails"
                className={`flex gap-2 py-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                  hasMultipleImages ? 'px-8' : 'px-0'
                }`}
              >
                {galleryImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`min-w-[75px] h-[75px] rounded-lg overflow-hidden border transition ${selectedImage === index
                      ? 'border-blue-500'
                      : 'border-[#334155]'
                      }`}
                  >
                    <img
                      src={image}
                      alt={`thumb-${index}`}
                      className="w-full h-full object-cover"
                      onError={() => handleImageError(index)}
                    />
                  </button>
                ))}
              </div>

              {hasMultipleImages && (
                <button
                  onClick={() => scrollGallery('right')}
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-7 h-7 flex items-center justify-center"
                >
                  <ChevronRight size={15} />
                </button>
              )}
            </div>
          </div>

          {/* CENTER CONTENT */}
          <div className="md:col-span-1 lg:col-span-5">

            {/* PRODUCT TITLE */}
            <h1 className="text-xl md:text-2xl font-bold">
              {product.name}
            </h1>

            <div className="flex flex-wrap items-center gap-2 mt-2 mb-3 text-xs md:text-sm">
              <span className="bg-slate-800 text-slate-300 px-2 py-1 rounded">{product.category || 'N/A'}</span>
              {product.subCategory && (
                <span className="bg-slate-800 text-slate-300 px-2 py-1 rounded">{product.subCategory}</span>
              )}
            </div>

            {/* PRODUCT META */}
            <div className="flex flex-wrap items-center gap-2 md:gap-3 text-xs md:text-sm text-gray-400 mb-3">

              <span>
                CAS No.: {formatMetaValue(product.casNo)}
              </span>

              <span className="text-gray-600">|</span>

              <span>
                Molecular Formula: {formatMetaValue(product.molecularFormula)}
              </span>

              <span className="text-gray-600">|</span>

              <span>
                Molecular Weight: {formatMetaValue(product.molecularWeight)}
              </span>
            </div>

            {/* BADGES */}
            <div className="flex flex-wrap gap-2 mb-3">

              {product.isArGrade && (
                <span className="px-3 py-1 rounded bg-blue-600/200 border border-blue-500 text-blue-300 text-xs font-semibold">
                  AR Grade
                </span>
              )}

              {product.isInStock ? (
                <span className="px-3 py-1 rounded bg-green-600/200 border border-green-500 text-green-300 text-xs font-semibold">
                  In Stock
                </span>
              ) : (
                <span className="px-3 py-1 rounded bg-amber-600/200 border border-amber-500 text-amber-300 text-xs font-semibold">
                  Out of Stock
                </span>
              )}

              {product.isBestSeller && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-indigo-600/200 border border-indigo-500 text-indigo-300 text-xs font-semibold">
                  <Star
                    size={12}
                    className="text-blue-400"
                  />
                  Best Seller
                </span>
              )}
            </div>

            {/* DESCRIPTION */}
            <p className="text-gray-300 leading-5 text-sm border-b border-[#1e293b] pb-2 mb-2">
              {product.description}
            </p>

            {hasSpecifications && (
              <div className="mb-3">
                <h2 className="text-md font-semibold mb-2">
                  Specifications
                </h2>

                <div className="border border-[#1e293b] rounded-xl overflow-hidden">
                  <table className="w-full text-sm border-collapse">
                    <tbody>
                      {product.specifications.map((spec, index) => (
                        <tr
                          key={index}
                          className="border-b border-[#1e293b] hover:bg-[#0f172a] transition last:border-b-0"
                        >
                          <td className="w-1/2 px-4 py-1.5 text-gray-400 border-r border-[#1e293b]">
                            {spec.parameter}
                          </td>
                          <td className="w-1/2 px-4 py-1.5 text-gray-200">
                            {spec.specification}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ACTION BUTTONS */}
            {(coaDocument || sdsDocument) && (
              <div className="flex flex-wrap gap-3">
                {coaDocument && (
                  <a
                    href={coaDocument.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 border border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white transition px-2 py-2 rounded-lg text-xs font-medium"
                  >
                    <Download size={14} />
                    Download COA
                  </a>
                )}

                {sdsDocument && (
                  <a
                    href={sdsDocument.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 border border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white transition px-2 py-2 rounded-lg text-xs font-medium"
                  >
                    <Download size={14} />
                    Download SDS
                  </a>
                )}
              </div>
            )}
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="md:col-span-2 lg:col-span-3">

            <div className="border border-[#1e293b] rounded-xl bg-[#07101f] p-5">

              {/* PACK SIZE */}
              <div className="mb-3">

                <label className="block text-sm text-gray-400 mb-2">
                  Pack Size
                </label>

                <select
                  value={selectedPackIndex}
                  onChange={(e) =>
                    setSelectedPackIndex(Number.parseInt(e.target.value, 10) || 0)
                  }
                  className="w-full h-10 rounded-lg bg-[#0f172a] border border-[#334155] px-3 text-sm focus:outline-none focus:border-blue-500"
                >
                  {product.packSizes && product.packSizes.length > 0 ? (
                    product.packSizes.map((p, idx) => (
                      <option key={idx} value={p.size}>
                        {p.size} — {formatPrice(p.price)}
                      </option>
                    ))
                  ) : (
                    <option>Standard</option>
                  )}
                </select>
              </div>

              {/* QUANTITY */}
              <div className="mb-4">

                <label className="block text-sm text-gray-400 mb-2">
                  Quantity
                </label>

                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(
                        Math.max(
                          1,
                          parseInt(e.target.value) || 1
                        )
                      )
                    }
                    className="w-full h-10 rounded-lg border border-[#334155] bg-[#0f172a] px-3 text-sm focus:outline-none focus:border-blue-500 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />

                  <span className="text-sm text-gray-400 shrink-0">
                    Units
                  </span>
                </div>
              </div>

              {/* PRICE */}
              <div className="mb-3">

                <p className="text-sm text-white mb-1">
                  Price
                </p>

                <div className="flex items-end gap-2">

                  <h2 className="text-2xl md:text-3xl font-bold text-blue-400">
                    {formatPrice(selectedPrice)}
                  </h2>

                  <span className="text-xs text-gray-500 mb-3">
                    (Incl. of all taxes)
                  </span>
                </div>
              </div>

              <Link
                href={enquiryUrl}
                className="flex w-full h-10 items-center justify-center rounded-lg border border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white transition font-semibold mb-2"
              >
                Request for Enquiry
              </Link>

              {/* FEATURES */}
              <div className="space-y-4 pt-5">

                <div className="flex gap-3">
                  <Truck
                    className="text-blue-400 mt-1"
                    size={18}
                  />

                  <div>
                    <p className="font-semibold text-sm">
                      Fast & Secure Delivery
                    </p>

                    <p className="text-xs text-gray-400">
                      Quick dispatch across India
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <ShieldCheck
                    className="text-blue-400 mt-1"
                    size={18}
                  />

                  <div>
                    <p className="font-semibold text-sm">
                      100% Quality Assurance
                    </p>

                    <p className="text-xs text-gray-400">
                      Premium quality products
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <PackageCheck
                    className="text-blue-400 mt-1"
                    size={18}
                  />

                  <div>
                    <p className="font-semibold text-sm">
                      Safe Packaging
                    </p>

                    <p className="text-xs text-gray-400">
                      Leak-proof and damage-resistant
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Headset
                    className="text-blue-400 mt-1"
                    size={18}
                  />

                  <div>
                    <p className="font-semibold text-sm">
                      Dedicated Support
                    </p>

                    <p className="text-xs text-gray-400">
                      We're here to help you
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

{/* BOTTOM SECTION */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 mt-2">

  {/* LEFT + CENTER CONTENT */}
  <div className="lg:col-span-9 border-t border-[#1e293b] overflow-hidden">

    {/* TAB HEADER */}
    <div className="flex overflow-x-auto scrollbar-hide border-b border-[#1e293b]">

      {[
        'Description',
        'Applications',
        'Safety Information',
        'Documents',
        'Reviews',
      ].map((tab, index) => (
        <button
          key={index}
          onClick={() => setActiveTab(index)}
          className={`relative whitespace-nowrap px-4 sm:px-5 py-3 text-xs sm:text-sm font-medium transition flex-shrink-0 ${
            activeTab === index
              ? 'text-white'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          {tab}

          {/* ACTIVE TAB LINE */}
          {activeTab === index && (
            <span className="absolute left-0 bottom-0 w-full h-[2px] bg-blue-500"></span>
          )}
        </button>
      ))}
    </div>

    {/* TAB CONTENT */}
    <div className="pt-4 sm:pt-5 pr-0 lg:pr-8">

      {activeTab === 0 && (
        <p className="text-sm sm:text-base leading-7 sm:leading-8 text-gray-300 whitespace-pre-wrap">
          {product.longDescription || 'No description available.'}
        </p>
      )}

      {activeTab === 1 && (
        <div className="text-sm text-gray-300 whitespace-pre-wrap">
          {product.applications || 'No applications specified.'}
        </div>
      )}

      {activeTab === 2 && (
        <div className="text-sm text-gray-300 whitespace-pre-wrap">
          {product.safetyInfo || 'No safety information provided.'}
        </div>
      )}

      {activeTab === 3 && (
        <div className="space-y-3">
          {product.documents && product.documents.length > 0 ? (
            product.documents.map((d, i) => (
              <a
                key={i}
                href={d.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-blue-400 hover:underline"
              >
                <Download size={14} />
                <span>
                  {d.name} {d.type ? `(${d.type})` : ''}
                </span>
              </a>
            ))
          ) : (
            <div className="text-sm text-gray-400">No documents available.</div>
          )}
        </div>
      )}

      {activeTab === 4 && (
        <div className="text-sm text-gray-300">Reviews not implemented yet.</div>
      )}

    </div>
  </div>
</div>
      </div>
    </div>
  );
}