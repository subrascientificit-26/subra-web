'use client';

import React from 'react';

interface FormFieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

export function FormField({ label, error, children }: FormFieldProps) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-white mb-2">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}

interface FormInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function FormInput({ label, error, ...props }: FormInputProps) {
  return (
    <FormField label={label || ''} error={error}>
      <input
        {...props}
        className={`
          w-full
          bg-[#0f172a]
          border border-[#1e293b]
          rounded-lg
          h-11
          px-4
          text-white
          placeholder:text-[#64748b]
          outline-none
          focus:border-[#2563eb]
          transition-colors duration-200
          ${error ? 'border-red-500/50' : ''}
          ${props.className || ''}
        `}
      />
    </FormField>
  );
}

interface FormTextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function FormTextArea({ label, error, ...props }: FormTextAreaProps) {
  return (
    <FormField label={label || ''} error={error}>
      <textarea
        {...props}
        className={`
          w-full
          bg-[#0f172a]
          border border-[#1e293b]
          rounded-lg
          px-4 py-3
          text-white
          placeholder:text-[#64748b]
          outline-none
          focus:border-[#2563eb]
          transition-colors duration-200
          ${error ? 'border-red-500/50' : ''}
          ${props.className || ''}
        `}
      />
    </FormField>
  );
}

interface FormSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string | number; label: string }[];
}

export function FormSelect({
  label,
  error,
  options,
  ...props
}: FormSelectProps) {
  return (
    <FormField label={label || ''} error={error}>
      <select
        {...props}
        className={`
          w-full
          bg-[#0f172a]
          border border-[#1e293b]
          rounded-lg
          h-11
          px-4
          text-white
          outline-none
          focus:border-[#2563eb]
          transition-colors duration-200
          ${error ? 'border-red-500/50' : ''}
          ${props.className || ''}
        `}
      >
        <option value="">Select an option</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </FormField>
  );
}
