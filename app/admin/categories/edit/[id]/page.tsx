'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';

export default function CategoryEditPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!id) return;

    const loadCategory = async () => {
      setPageLoading(true);
      try {
        const res = await fetch(`/api/category/${id}`, {
          cache: 'no-store',
        });

        if (!res.ok) {
          const body = await res.json();
          throw new Error(body.error || 'Failed to load category');
        }

        const category = await res.json();
        setName(category.name || '');
        setDescription(category.description || '');
        setImagePreview(category.image || null);
      } catch (err: any) {
        setError(err.message || 'Failed to load category');
      } finally {
        setPageLoading(false);
      }
    };

    loadCategory();
  }, [id]);

  const showError = (message: string) => {
    setError(message);
    setTimeout(() => setError(''), 3000);
  };

  const showSuccess = (message: string) => {
    setSuccess(message);
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleImageChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImage(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    setError('');
    setSuccess('');

    if (!name.trim()) {
      showError('Category name is required');
      return;
    }

    if (!id) {
      showError('Invalid category ID');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('id', String(id));
      formData.append('name', name);
      formData.append('description', description);

      if (image) {
        formData.append('image', image);
      }

      const res = await fetch('/api/category', {
        method: 'PUT',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        showError(data.error || 'Failed to update category');
        return;
      }

      showSuccess('Category updated successfully');
      setTimeout(() => router.push('/admin/categories'), 1000);
    } catch (err: any) {
      showError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="min-h-screen bg-[#020817] flex items-center justify-center text-white">
        Loading category...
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
            <h1 className="text-3xl font-bold text-white">Edit Category</h1>
            <p className="text-sm text-[#94a3b8]">Update category details and save changes.</p>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300">
            {success}
          </div>
        )}

        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <label className="block mb-2 text-sm text-[#cbd5e1]">Category Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[#1e293b] bg-[#0f172a] px-4 py-3 text-white outline-none focus:border-[#2563eb]"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm text-[#cbd5e1]">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-[#1e293b] bg-[#0f172a] px-4 py-3 text-white outline-none focus:border-[#2563eb]"
            />
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <label className="block mb-2 text-sm text-[#cbd5e1]">Category Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full rounded-xl border border-[#1e293b] bg-[#0f172a] p-3 text-sm text-white outline-none"
            />
          </div>

          {imagePreview && (
            <div className="rounded-xl border border-[#1e293b] bg-[#0b1220] p-4">
              <p className="mb-2 text-sm text-[#94a3b8]">Preview</p>
              <img src={imagePreview} alt="Preview" className="h-40 w-full rounded-xl object-cover" />
            </div>
          )}
        </div>

        <button
          disabled={loading}
          onClick={handleSave}
          className="inline-flex items-center justify-center rounded-xl bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-70"
        >
          <Save size={16} className="mr-2" />
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}
