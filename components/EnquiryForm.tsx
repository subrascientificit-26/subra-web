'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Mail, FileUp, Send, RotateCcw } from 'lucide-react';
import { RequiredMark } from '@/components/ui/FieldLabel';
import { ROUTES } from '@/lib/routes';

interface ProductOption {
  id: number;
  name: string;
}

export default function EnquiryForm() {
  const productFieldRef = useRef<HTMLDivElement>(null);
  const [products, setProducts] = useState<ProductOption[]>([]);
  const [showProductResults, setShowProductResults] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phoneNumber: '',
    subject: '',
    productCategory: '',
    message: '',
  });

  const [fileName, setFileName] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) return;
        setProducts(
          data.map((product: { id: number; name: string }) => ({
            id: product.id,
            name: product.name,
          }))
        );
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        productFieldRef.current &&
        !productFieldRef.current.contains(event.target as Node)
      ) {
        setShowProductResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const matchingProducts = useMemo(() => {
    const query = formData.productCategory.trim().toLowerCase();
    if (!query) return [];

    return products
      .filter((product) => product.name.toLowerCase().includes(query))
      .slice(0, 8);
  }, [formData.productCategory, products]);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setIsSubmitting(true);

      setSuccessMessage('');

      setErrorMessage('');

      const response = await fetch('/api/enquiry', {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(
          data.message || 'Something went wrong'
        );

        return;
      }

      setSuccessMessage(data.message);

      setFormData({
        fullName: '',
        companyName: '',
        email: '',
        phoneNumber: '',
        subject: '',
        productCategory: '',
        message: '',
      });

      setFileName(null);
    } catch (error) {
      console.log(error);

      setErrorMessage('Failed to submit enquiry');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      companyName: '',
      email: '',
      phoneNumber: '',
      subject: '',
      productCategory: '',
      message: '',
    });

    setFileName(null);

    setSuccessMessage('');

    setErrorMessage('');
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-11 h-11 rounded-xl bg-blue-600/15 border border-blue-500/20 flex items-center justify-center">
          <Mail className="text-blue-400" size={20} />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            Send an Enquiry
          </h2>
        </div>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* SUCCESS MESSAGE */}
        {successMessage && (
          <div className="rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400">
            {successMessage}
          </div>
        )}

        {/* ERROR MESSAGE */}
        {errorMessage && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {errorMessage}
          </div>
        )}

        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">
              Full Name
              <RequiredMark />
            </label>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              required
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/70 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition"
            />
          </div>

          {/* Company */}
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">
              Company / Organization
              <RequiredMark />
            </label>

            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleInputChange}
              placeholder="Enter company name"
              required
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/70 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition"
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">
              Email Address
              <RequiredMark />
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter email address"
              required
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/70 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">
              Phone Number
              <RequiredMark />
            </label>

            <div className="flex gap-2">
              <select className="bg-slate-900/70 text-white text-sm outline-none py-2 px-2 rounded-lg border border-slate-700">
                <option value="+91">🇮🇳 (+91)</option>
                <option value="+1">🇺🇸 (+1)</option>
                <option value="+44">🇬🇧 (+44)</option>
              </select>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                placeholder="Enter phone number"
                required
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900/70 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition"
              />
            </div>
          </div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Subject */}
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2">
              Subject
              <RequiredMark />
            </label>

            <select
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/70 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition"
            >
              <option value="">
                Select enquiry subject
              </option>

              <option value="product-inquiry">
                Product Inquiry
              </option>

              <option value="bulk-order">
                Bulk Order
              </option>

              <option value="price-quote">
                Price Quote
              </option>

              <option value="technical-support">
                Technical Support
              </option>

              <option value="custom-product">
                Custom Product
              </option>

              <option value="other">Other</option>
            </select>
          </div>

          {/* Product */}
          <div ref={productFieldRef} className="relative">
            <label className="block text-sm font-medium text-slate-200 mb-2">
              Product / Category
            </label>

            <input
              type="text"
              name="productCategory"
              value={formData.productCategory}
              onChange={(e) => {
                handleInputChange(e);
                setShowProductResults(true);
              }}
              onFocus={() => setShowProductResults(true)}
              placeholder="Search product or category"
              autoComplete="off"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/70 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition"
            />

            {showProductResults && matchingProducts.length > 0 && (
              <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-xl">
                {matchingProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={ROUTES.productDetail(product.id)}
                    onClick={() => setShowProductResults(false)}
                    className="block w-full px-4 py-3 text-left text-sm text-slate-200 transition hover:bg-blue-600/20 hover:text-blue-300"
                  >
                    {product.name}
                  </Link>
                ))}
              </div>
            )}

            <p className="mt-2 text-xs text-slate-500">
              Click a product to open its details page.
            </p>
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2">
            Your Message / Requirements
            <RequiredMark />
          </label>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            placeholder="Please describe your requirements in detail..."
            required
            rows={4}
            className="w-full px-4 py-3 rounded-xl bg-slate-900/70 border border-slate-700 text-white placeholder:text-slate-500 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition"
          />
        </div>

        {/* File Upload */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-slate-200 mb-3">
            <FileUp size={16} />
            Upload File (Optional)
          </label>

          <label className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-900/70 border border-slate-700 cursor-pointer hover:border-blue-500 transition">
            <span className="text-sm text-slate-400 truncate">
              {fileName
                ? fileName
                : 'Upload SDS, specifications or any supporting file'}
            </span>

            <span className="text-sm text-blue-400 font-medium whitespace-nowrap">
              Choose File
            </span>

            <input
              type="file"
              className="hidden"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
            />
          </label>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Send size={16} />

            {isSubmitting
              ? 'Sending...'
              : 'Send Enquiry'}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex-1 h-11 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold transition flex items-center justify-center gap-2"
          >
            <RotateCcw size={16} />
            Reset
          </button>
        </div>

        {/* Privacy */}
        <div className="flex items-start gap-2 pt-4 border-t border-slate-800">
          <span className="text-blue-400 text-sm">
            ℹ
          </span>

          <p className="text-sm text-slate-400">
            Your information is secure and will only
            be used to respond to your enquiry.
          </p>
        </div>
      </form>
    </div>
  );
}

