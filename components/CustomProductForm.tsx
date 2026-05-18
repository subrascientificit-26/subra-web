'use client';

import { useState } from 'react';
import { CloudUpload, RotateCcw, Send } from 'lucide-react';

export default function RequirementForm() {
  const [formData, setFormData] = useState({
    productName: '',
    casNo: '',
    molecularFormula: '',
    detailedRequirement: '',
    purity: '',
    quantity: '',
    quantityUnit: 'KG',
    packSize: '',
    application: '',
    deliveryLocation: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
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

  const inputClass =
    'w-full h-[42px] rounded-md border border-[#1e3554] bg-[#081625] px-3 text-sm text-white outline-none transition-all placeholder:text-[#5e7898] focus:border-[#2d8cff]';

  const labelClass =
    'mb-1.5 block text-[13px] font-medium text-white';

  return (
    <section className="w-full bg-[#020b16] text-white">
      <div className="mx-auto max-w-[1600px] px-6 py-10 md:px-8 lg:px-12">
        <div className="rounded-2xl border border-[#16314d] bg-[#05111f] px-6 py-6 shadow-2xl md:px-10 lg:px-14">
          <div className="mb-8 text-center">
            <h2 className="text-[28px] font-bold tracking-wide text-white">
              SUBMIT YOUR REQUIREMENT
            </h2>

            <p className="mt-2 text-sm text-[#7b92ad]">
              Please provide as much detail as possible to help us understand your requirement better.
            </p>
          </div>

          <form className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* LEFT */}
            <div className="space-y-4 lg:col-span-4">
              <div>
                <label className={labelClass}>
                  Product Name / Chemical Name *
                </label>

                <input
                  type="text"
                  name="productName"
                  placeholder="Enter product or chemical name"
                  value={formData.productName}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  CAS No. (if known)
                </label>

                <input
                  type="text"
                  name="casNo"
                  placeholder="Enter CAS Number"
                  value={formData.casNo}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Molecular Formula (if known)
                </label>

                <input
                  type="text"
                  name="molecularFormula"
                  placeholder="Enter molecular formula"
                  value={formData.molecularFormula}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            {/* CENTER */}
            <div className="space-y-4 lg:col-span-4">
              <div>
                <label className={labelClass}>
                  Required Purity / Grade *
                </label>

                <select
                  name="purity"
                  value={formData.purity}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select purity / grade</option>
                  <option>99%</option>
                  <option>99.5%</option>
                  <option>99.9%</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Quantity Required *
                </label>

                <div className="flex gap-3">
                  <input
                    type="number"
                    name="quantity"
                    placeholder="Enter required quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    className={`${inputClass} flex-1`}
                  />

                  <select
                    name="quantityUnit"
                    value={formData.quantityUnit}
                    onChange={handleChange}
                    className="h-[42px] w-[120px] rounded-md border border-[#1e3554] bg-[#081625] px-3 text-sm text-white outline-none"
                  >
                    <option>KG</option>
                    <option>GM</option>
                    <option>L</option>
                    <option>Ton</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Pack Size (if any preference)
                </label>

                <input
                  type="text"
                  name="packSize"
                  placeholder="Enter preferred pack size"
                  value={formData.packSize}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            {/* RIGHT */}
            <div className="space-y-4 lg:col-span-4">
              <div>
                <label className={labelClass}>
                  Intended Application *
                </label>

                <select
                  name="application"
                  value={formData.application}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select application</option>
                  <option>Industrial</option>
                  <option>Pharmaceutical</option>
                  <option>Research</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Delivery Location *
                </label>

                <select
                  name="deliveryLocation"
                  value={formData.deliveryLocation}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select your location</option>
                  <option>Delhi</option>
                  <option>Mumbai</option>
                  <option>Bangalore</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Additional Attachments
                </label>

                <div className="flex min-h-[132px] flex-col items-center justify-center rounded-md border border-dashed border-[#2a4566] bg-[#071423] px-4 text-center">
                  <CloudUpload className="mb-3 h-8 w-8 text-[#2d8cff]" />

                  <p className="text-sm text-[#d8e6f5]">
                    Drag & drop files here or
                    <span className="ml-1 cursor-pointer text-[#2d8cff] underline">
                      Browse Files
                    </span>
                  </p>

                  <p className="mt-2 text-xs text-[#6c85a3]">
                    (PDF, DOC, XLS, Images - Max 10 MB)
                  </p>
                </div>
              </div>
            </div>

            {/* TEXTAREA */}
            <div className="lg:col-span-8">
              <label className={labelClass}>
                Detailed Requirement / Specification *
              </label>

              <textarea
                rows={4}
                name="detailedRequirement"
                placeholder="Please provide detailed specification, required purity, grade, application, etc."
                value={formData.detailedRequirement}
                onChange={handleChange}
                className="w-full rounded-md border border-[#1e3554] bg-[#081625] px-3 py-3 text-sm text-white outline-none placeholder:text-[#5e7898] focus:border-[#2d8cff]"
              />
            </div>

            {/* BUTTONS */}
            <div className="flex items-end justify-end gap-3 lg:col-span-4">
              <button
                type="button"
                className="flex h-[42px] items-center gap-2 rounded-md border border-[#23548d] px-5 text-sm font-medium text-[#9bc7ff] transition-all hover:bg-[#10253d]"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-[42px] items-center gap-2 rounded-md bg-[#0d6efd] px-6 text-sm font-medium text-white transition-all hover:bg-[#0b5ed7]"
              >
                <Send className="h-4 w-4" />
                {isSubmitting
                  ? 'Submitting...'
                  : 'Submit Requirement'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}