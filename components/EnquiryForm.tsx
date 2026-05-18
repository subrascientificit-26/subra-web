'use client';

import { useState } from 'react';
import { Mail, Phone, FileUp } from 'lucide-react';

export default function EnquiryForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    subject: '',
    productCategory: '',
    message: '',
  });

  const [fileName, setFileName] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Thank you! Your enquiry has been submitted. We will get back to you shortly.');
      setFormData({
        fullName: '',
        email: '',
        phoneNumber: '',
        subject: '',
        productCategory: '',
        message: '',
      });
      setFileName(null);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phoneNumber: '',
      subject: '',
      productCategory: '',
      message: '',
    });
    setFileName(null);
  };

  return (
    <div className="bg-slate-900 border border-gray-700 rounded-lg p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-600 rounded-lg">
          <Mail size={20} className="text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">Send an Enquiry</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Full Name and Company */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              required
              className="w-full px-4 py-3 bg-slate-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Company / Organization <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter company name"
              required
              className="w-full px-4 py-3 bg-slate-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 transition"
            />
          </div>
        </div>

        {/* Email and Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter email address"
              required
              className="w-full px-4 py-3 bg-slate-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <div className="flex items-center px-3 bg-slate-800 border border-gray-700 rounded-lg">
                <select className="bg-slate-800 text-white text-sm focus:outline-none py-3">
                  <option>🇮🇳 +91</option>
                  <option>🇺🇸 +1</option>
                  <option>🇬🇧 +44</option>
                </select>
              </div>
              <input
                type="tel"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                placeholder="Enter phone number"
                required
                className="flex-1 px-4 py-3 bg-slate-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 transition"
              />
            </div>
          </div>
        </div>

        {/* Subject and Product Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Subject <span className="text-red-500">*</span>
            </label>
            <select
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 bg-slate-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
            >
              <option value="">Select enquiry subject</option>
              <option value="product-inquiry">Product Inquiry</option>
              <option value="bulk-order">Bulk Order</option>
              <option value="price-quote">Price Quote</option>
              <option value="technical-support">Technical Support</option>
              <option value="custom-product">Custom Product</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Product / Category
            </label>
            <input
              type="text"
              name="productCategory"
              value={formData.productCategory}
              onChange={handleInputChange}
              placeholder="Search product or select category"
              className="w-full px-4 py-3 bg-slate-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 transition"
            />
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-semibold text-white mb-2">
            Your Message / Requirements <span className="text-red-500">*</span>
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            placeholder="Please describe your requirements in detail..."
            required
            rows={5}
            className="w-full px-4 py-3 bg-slate-800 border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 transition resize-none"
          />
        </div>

        {/* File Upload */}
        <div>
          <label className="flex items-center gap-3 text-sm font-semibold text-white mb-3">
            <FileUp size={18} />
            Upload File (Optional)
          </label>
          <label className="flex items-center justify-between px-4 py-3 bg-slate-800 border border-gray-700 rounded-lg cursor-pointer hover:border-blue-500 transition">
            <span className="text-gray-400 text-sm">
              {fileName ? fileName : 'Upload SDS, Specifications or any other file (Max. 5MB)'}
            </span>
            <span className="text-blue-500 font-semibold text-sm hover:text-blue-400">Choose File</span>
            <input
              type="file"
              onChange={handleFileChange}
              className="hidden"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.png"
            />
          </label>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <span>✈️</span>
            {isSubmitting ? 'Sending...' : 'Send Enquiry'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
          >
            <span>🔄</span>
            Reset
          </button>
        </div>

        {/* Privacy Notice */}
        <div className="flex gap-2 pt-4 border-t border-gray-700">
          <div className="flex-shrink-0 text-blue-500 pt-1">ℹ️</div>
          <p className="text-sm text-gray-400">
            Your information is safe with us. We respect your privacy.
          </p>
        </div>
      </form>
    </div>
  );
}
