'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ToastContainer } from '@/components/Toast';
import { useToast } from '@/lib/useToast';

export default function SubcategoryViewPage() {
  const params = useParams();
  const id = params?.id;
  const [subcategory, setSubcategory] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { toasts, removeToast, showError } = useToast();
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    const loadSubcategory = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/subcategory/${id}`, {
          cache: 'no-store',
        });

        if (!res.ok) {
          const body = await res.json();
          throw new Error(body.error || 'Failed to load subcategory');
        }

        setSubcategory(await res.json());
      } catch (err: any) {
        showError(err.message || 'Failed to load subcategory');
      } finally {
        setLoading(false);
      }
    };

    loadSubcategory();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020817] flex items-center justify-center text-white">
        Loading subcategory...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#020817] p-4 text-white">
        <ToastContainer toasts={toasts} onClose={removeToast} />
        <div className="text-sm text-gray-300">Failed to load subcategory. Return to list.</div>
      </div>
    );
  }

  if (!subcategory) {
    return (
      <div className="min-h-screen bg-[#020817] p-4 text-white">Subcategory not found.</div>
    );
  }

  return (
      <div className="min-h-screen bg-[#020817] p-4 md:p-6">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/subcategories"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f172a] border border-[#1e293b] text-white"
            >
              <ArrowLeft size={18} />
            </Link>

            <div>
              <h1 className="text-3xl font-bold text-white">Subcategory Details</h1>
              <p className="text-sm text-[#94a3b8]">Review subcategory information.</p>
            </div>
          </div>

          <div className="rounded-3xl border border-[#1e293b] bg-[#0b1220] p-6 space-y-5 text-white">
            <div className="grid gap-4 lg:grid-cols-2">
              <div>
                <h2 className="text-xl font-semibold">Name</h2>
                <p className="text-[#94a3b8] mt-2">{subcategory.name}</p>
              </div>
              <div>
                <h2 className="text-xl font-semibold">Category</h2>
                <p className="text-[#94a3b8] mt-2">{subcategory.category?.name || 'Unknown'}</p>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold">Description</h2>
              <p className="text-[#94a3b8] mt-2">{subcategory.description || 'No description provided.'}</p>
            </div>

            {subcategory.image && (
              <div>
                <h2 className="text-xl font-semibold">Image</h2>
                <img src={subcategory.image} alt={subcategory.name} className="mt-3 w-full max-w-lg rounded-3xl object-cover" />
              </div>
            )}
          </div>
        </div>
      </div>
  );
}
