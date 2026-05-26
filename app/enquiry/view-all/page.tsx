'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowLeft, Home, Mail, Phone, Building2, CalendarDays, MessageSquareText } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface EnquiryRecord {
  id: string;
  title: string;
  date: string;
  status: string;
  icon?: string;
  fullName?: string;
  companyName?: string;
  email?: string;
  phoneNumber?: string;
  productCategory?: string;
  message?: string;
  createdAt?: string;
}

const getStatusStyle = (status: string) => {
  switch (status) {
    case 'Completed':
      return 'bg-green-500/10 text-green-400 border border-green-500/20';
    case 'In Progress':
      return 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
    case 'Responded':
      return 'bg-purple-500/10 text-purple-400 border border-purple-500/20';
    default:
      return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
  }
};

export default function ViewAllEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const res = await fetch('/api/enquiry');

        if (!res.ok) {
          setEnquiries([]);
          return;
        }

        const data = await res.json();
        setEnquiries(Array.isArray(data) ? data : []);
      } catch (error) {
        setEnquiries([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEnquiries();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#020817] text-white overflow-hidden">
      <Navbar />

      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_30%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <main className="flex-grow px-2 md:px-4 lg:px-15 py-8">
        <div className="max-w-[95%] 2xl:max-w-[1800px] mx-auto">
          <div className="flex items-center gap-2 text-sm mb-6 text-slate-400">
            <Link href="/" className="flex items-center gap-1 hover:text-blue-400 transition">
              <Home size={14} />
              Home
            </Link>

            <span className="text-slate-600">›</span>

            <Link href="/enquiry" className="hover:text-blue-400 transition">
              Enquiry
            </Link>

            <span className="text-slate-600">›</span>

            <span className="text-blue-400">View All</span>
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-blue-300/80 mb-2">
                Enquiry archive
              </p>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
                All Enquiries
              </h1>
              <p className="text-slate-400 text-base md:text-lg max-w-2xl">
                Browse the full list of enquiries submitted by customers and partners.
              </p>
            </div>

            <Link
              href="/enquiry"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-4 py-2 text-sm text-slate-200 hover:border-blue-500/50 hover:text-blue-300 transition"
            >
              <ArrowLeft size={16} />
              Back to enquiry
            </Link>
          </div>

          <div className="rounded-[28px] border border-slate-800 bg-[#071426]/95 p-6 md:p-8 shadow-[0_0_50px_rgba(37,99,235,0.06)]">
            {loading ? (
              <p className="text-sm text-slate-400">Loading enquiries...</p>
            ) : enquiries.length === 0 ? (
              <p className="text-sm text-slate-400">No enquiries found</p>
            ) : (
              <div className="space-y-4">
                {enquiries.map((enquiry) => (
                  <article
                    key={enquiry.id}
                    className="rounded-2xl border border-slate-800 bg-slate-900/35 p-5"
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-sm font-semibold text-blue-400">{enquiry.id}</span>
                          <span className={`px-3 py-1 rounded-full text-[11px] font-medium ${getStatusStyle(enquiry.status)}`}>
                            {enquiry.status}
                          </span>
                        </div>

                        <h2 className="text-lg font-semibold text-white">{enquiry.title}</h2>

                        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4 text-sm text-slate-300">
                          <div className="flex items-start gap-2">
                            <span className="mt-0.5 text-slate-400"><Building2 size={16} /></span>
                            <div>
                              <p className="text-slate-500">Company</p>
                              <p>{enquiry.companyName || 'N/A'}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <span className="mt-0.5 text-slate-400"><Phone size={16} /></span>
                            <div>
                              <p className="text-slate-500">Phone</p>
                              <p>{enquiry.phoneNumber || 'N/A'}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <span className="mt-0.5 text-slate-400"><Mail size={16} /></span>
                            <div>
                              <p className="text-slate-500">Email</p>
                              <p>{enquiry.email || 'N/A'}</p>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <span className="mt-0.5 text-slate-400"><CalendarDays size={16} /></span>
                            <div>
                              <p className="text-slate-500">Date</p>
                              <p>{enquiry.date || enquiry.createdAt || 'N/A'}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-2 text-sm text-slate-300">
                          <span className="mt-0.5 text-slate-400"><MessageSquareText size={16} /></span>
                          <div>
                            <p className="text-slate-500 mb-1">Message</p>
                            <p className="leading-7 whitespace-pre-wrap break-words">{enquiry.message || 'No message attached.'}</p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-slate-800 bg-[#061226]/80 px-4 py-3 min-w-[180px]">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-2">Customer</p>
                        <p className="text-white font-semibold">{enquiry.fullName || 'Unknown'}</p>
                        <p className="text-sm text-slate-300 mt-2">{enquiry.productCategory || 'General enquiry'}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
