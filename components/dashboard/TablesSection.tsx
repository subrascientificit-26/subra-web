'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import LoadingState from '@/components/ui/LoadingState';

interface RecentEnquiry {
  id: string;
  title: string;
  name: string;
  email: string;
  date: string;
}

interface ProductDetails {
  total: number;
  featured: number;
  bestSeller: number;
  inStock: number;
  outOfStock: number;
  lowStock: number;
}

export default function TablesSection() {
  const [recentEnquiries, setRecentEnquiries] = useState<RecentEnquiry[]>([]);
  const [productDetails, setProductDetails] = useState<ProductDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/dashboard', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        setRecentEnquiries(data?.recentEnquiries ?? []);
        setProductDetails(data?.productDetails ?? null);
      })
      .catch(() => {
        setRecentEnquiries([]);
        setProductDetails(null);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <LoadingState message="Loading dashboard details..." />;
  }

  const productRows = productDetails
    ? [
        { label: 'Total Products', value: productDetails.total },
        { label: 'In Stock', value: productDetails.inStock },
        { label: 'Low Stock', value: productDetails.lowStock },
        { label: 'Out of Stock', value: productDetails.outOfStock },
        { label: 'Featured Products', value: productDetails.featured },
      ]
    : [];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mt-4">
      <div className="bg-[#041427] border border-[#17345f] rounded-xl p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold">Recent Enquiries</h2>
          <Link href={ROUTES.admin.enquiry} className="text-xs text-[#0b5cff] hover:underline">
            View all
          </Link>
        </div>

        {recentEnquiries.length === 0 ? (
          <p className="text-sm text-gray-400">No enquiries yet</p>
        ) : (
          <div className="space-y-4">
            {recentEnquiries.map((enquiry) => (
              <div key={enquiry.id} className="border-b border-[#17345f] pb-3 last:border-b-0">
                <p className="text-[#0b5cff]">{enquiry.id}</p>
                <p className="text-sm text-white">{enquiry.title}</p>
                <p className="text-[12px] text-gray-400">
                  {enquiry.name} • {enquiry.date}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-[#041427] border border-[#17345f] rounded-xl p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold">Product Details</h2>
          <Link href={ROUTES.admin.products} className="text-xs text-[#0b5cff] hover:underline">
            Manage products
          </Link>
        </div>

        {productRows.length === 0 ? (
          <p className="text-sm text-gray-400">No product data available</p>
        ) : (
          <div className="space-y-3">
            {productRows.map((row) => (
              <div key={row.label} className="flex items-center justify-between rounded-lg bg-[#07152b] px-4 py-3">
                <span className="text-sm text-[#c6d0df]">{row.label}</span>
                <span className="text-lg font-bold text-white">{row.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
