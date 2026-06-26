'use client';

import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Mail, FileUp, Send, RotateCcw } from 'lucide-react';
import { RequiredMark } from '@/components/ui/FieldLabel';
import LoadingState from '@/components/ui/LoadingState';
import { ROUTES } from '@/lib/routes';
import {
  getEnquiryFormDefaults,
  hasEnquiryProductPrefill,
  parseEnquiryPrefillFromSearchParams,
} from '@/lib/enquiry';
interface ProductOption {
  id: number;
  name: string;
}

export default function EnquiryForm() {
  return (
    <Suspense fallback={<LoadingState message="Loading enquiry form..." />}>
      <EnquiryFormContent />
    </Suspense>
  );
}

function EnquiryFormContent() {
  const searchParams = useSearchParams();
  const productFieldRef = useRef<HTMLDivElement>(null);
  const appliedPrefillKeyRef = useRef<string | null>(null);
  const [products, setProducts] = useState<ProductOption[]>([]);
  const [showProductResults, setShowProductResults] = useState(false);
  const [formData, setFormData] = useState(() =>
    getEnquiryFormDefaults(searchParams)
  );

  const [fileName, setFileName] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const applyProductPrefill = (prev: typeof formData) => {
    const prefill = parseEnquiryPrefillFromSearchParams(searchParams);
    if (!hasEnquiryProductPrefill(prefill)) return prev;

    return {
      ...prev,
      subject: prefill.subject || prev.subject || 'product-inquiry',
      productCategory: prefill.productName || prev.productCategory,
    };
  };

  useLayoutEffect(() => {
    const prefillKey = searchParams.toString();
    if (prefillKey === appliedPrefillKeyRef.current) return;
    appliedPrefillKeyRef.current = prefillKey;

    setFormData((prev) => applyProductPrefill(prev));
  }, [searchParams]);

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data?.user) return;

        setFormData((prev) => ({
          ...prev,
          fullName: prev.fullName || data.user.name || '',
          email: prev.email || data.user.email || '',
        }));
      })
      .catch(() => {});
  }, []);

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

    const trimmedMessage = formData.message.trim();
    if (!trimmedMessage) {
      setErrorMessage('Please enter your message / requirements.');
      return;
    }

    try {
      setIsSubmitting(true);

      setSuccessMessage('');

      setErrorMessage('');

      const response = await fetch('/api/enquiry', {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({
          ...formData,
          message: trimmedMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(
          data.message || 'Something went wrong'
        );

        return;
      }

      setSuccessMessage(data.message);

      setFormData((prev) =>
        applyProductPrefill({
          fullName: '',
          companyName: '',
          email: '',
          phoneNumber: '',
          subject: '',
          productCategory: '',
          message: '',
        })
      );

      setFileName(null);
    } catch (error) {
      console.log(error);

      setErrorMessage('Failed to submit enquiry');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData((prev) =>
      applyProductPrefill({
        fullName: '',
        companyName: '',
        email: '',
        phoneNumber: '',
        subject: '',
        productCategory: '',
        message: '',
      })
    );

    setFileName(null);

    setSuccessMessage('');

    setErrorMessage('');  
  };

  const inputClass =
  'w-full px-4 py-2.5 rounded-xl bg-surface-elevated border border-border text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition invalid:border-border';
  const labelClass = 'block text-sm font-medium text-foreground mb-2';

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center">
          <Mail className="text-primary" size={20} />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-foreground">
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
            <label className={labelClass}>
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
              className={inputClass}
            />
          </div>

          {/* Company */}
          <div>
            <label className={labelClass}>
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
              className={inputClass}
            />
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Email */}
          <div>
            <label className={labelClass}>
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
              className={inputClass}
            />
          </div>

          {/* Phone */}
          <div>
            <label className={labelClass}>
              Phone Number
              <RequiredMark />
            </label>

            <div className="flex gap-2">
              <select className="bg-surface-elevated text-foreground text-sm outline-none py-2 px-2 rounded-lg border border-border">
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
                className={`${inputClass} flex-1`}
              />
            </div>
          </div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Subject */}
          <div>
            <label className={labelClass}>
              Subject
              <RequiredMark />
            </label>

            <select
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              // required
              className={inputClass}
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
            <label className={labelClass}>
              Product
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
              className={inputClass}
            />

            {showProductResults && matchingProducts.length > 0 && (
              <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-border bg-surface shadow-xl">
                {matchingProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={ROUTES.productDetail(product.id)}
                    onClick={() => setShowProductResults(false)}
                    className="block w-full px-4 py-3 text-left text-sm text-foreground transition hover:bg-primary/10 hover:text-primary"
                  >
                    {product.name}
                  </Link>
                ))}
              </div>
            )}

            <p className="mt-2 text-xs text-muted">
              Click a product to open its details page.
            </p>
          </div>
        </div>

        {/* Message */}
        <div>
          <label className={labelClass}>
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
            className={`${inputClass} resize-none py-3`}
          />
        </div>

        {/* File Upload */}
        <div>
          <label className={`flex items-center gap-2 ${labelClass}`}>
            <FileUp size={16} />
            Upload File (Optional)
          </label>

          <label className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-surface-elevated border border-border cursor-pointer hover:border-primary transition">
            <span className="text-sm text-muted truncate">
              {fileName
                ? fileName
                : 'Upload SDS, specifications or any supporting file'}
            </span>

            <span className="text-sm text-primary font-medium whitespace-nowrap">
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
            className="flex-1 h-11 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Send size={16} />

            {isSubmitting
              ? 'Sending...'
              : 'Send Enquiry'}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex-1 h-11 rounded-xl bg-surface-elevated hover:bg-surface border border-border text-foreground font-semibold transition flex items-center justify-center gap-2"
          >
            <RotateCcw size={16} />
            Reset
          </button>
        </div>

        {/* Privacy */}
        <div className="flex items-start gap-2 pt-4 border-t border-border">
          <span className="text-primary text-sm">
            ℹ
          </span>

          <p className="text-sm text-muted">
            Your information is secure and will only
            be used to respond to your enquiry.
          </p>
        </div>
      </form>
    </div>
  );
}

