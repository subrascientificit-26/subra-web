'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Eye } from 'lucide-react';
import { ToastContainer } from '@/components/Toast';
import { useToast } from '@/lib/useToast';

export default function CategoryViewPage() {
  const params = useParams();
  const id = params?.id;

  const [category, setCategory] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { toasts, removeToast, showError } = useToast();
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    const loadCategory = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/category/${id}`, {
          cache: 'no-store',
        });

        if (!res.ok) {
          const body = await res.json();
          throw new Error(body.error || 'Failed to load category');
        }

        setCategory(await res.json());
      } catch (err: any) {
        showError(err.message || 'Failed to load category');
      } finally {
        setLoading(false);
      }
    };

    loadCategory();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020817] flex items-center justify-center text-white">
        Loading category...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#020817] p-4 text-white">
        <ToastContainer toasts={toasts} onClose={removeToast} />
        <div className="text-sm text-gray-300">Failed to load category. Return to list.</div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-[#020817] p-4 text-white">
        Category not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020817] p-4 md:p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/categories"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f172a] border border-[#1e293b] text-white"
          >
            <ArrowLeft size={18} />
          </Link>

          <div>
            <h1 className="text-3xl font-bold text-white">Category Details</h1>
            <p className="text-sm text-[#94a3b8]">Review category information.</p>
          </div>
        </div>

        <div className="rounded-3xl border border-[#1e293b] bg-[#0b1220] p-6 space-y-5 text-white">
          <div className="grid gap-4 lg:grid-cols-2">
            <div>
              <h2 className="text-xl font-semibold">Name</h2>
              <p className="text-[#94a3b8] mt-2">{category.name}</p>
            </div>
            <div>
              <h2 className="text-xl font-semibold">Subcategories</h2>
              <p className="text-[#94a3b8] mt-2">{category.subcategories?.length ?? 0}</p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold">Description</h2>
            <p className="text-[#94a3b8] mt-2">{category.description || 'No description provided.'}</p>
          </div>

          {category.image && (
            <div>
              <h2 className="text-xl font-semibold">Image</h2>
              <img src={category.image} alt={category.name} className="mt-3 w-full max-w-lg rounded-3xl object-cover" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
