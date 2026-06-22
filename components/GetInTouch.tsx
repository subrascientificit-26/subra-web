'use client';

import Link from 'next/link';
import { ROUTES } from '@/lib/routes';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Phone,
  Mail,
  Clock3,
  MapPin,
    MessageSquareText,

} from 'lucide-react';
import { useSiteSettings } from '@/lib/hooks/useSiteSettings';

interface Enquiry {
  id: string;
  title: string;
  date: string;
  status: string;
  icon?: string;
}

export default function GetInTouch() {
  const { settings } = useSiteSettings();
  const [recentEnquiries, setRecentEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-500/10 text-green-400';
      case 'In Progress':
        return 'bg-blue-500/10 text-blue-400';
      case 'Responded':
        return 'bg-purple-500/10 text-purple-400';
      default:
        return 'bg-slate-500/10 text-slate-400';
    }
  };

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const res = await fetch('/api/enquiry?limit=3');

        if (!res.ok) {
          setRecentEnquiries([]);
          return;
        }

        const data = await res.json();
        setRecentEnquiries(Array.isArray(data) ? data : []);
      } catch (err) {
        setRecentEnquiries([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEnquiries();
  }, []);

 return (
  <div className="space-y-4">

    {/* GET IN TOUCH CARD */}
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#071426]/95 shadow-[0_0_30px_rgba(37,99,235,0.06)]">

      {/* background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.12),transparent_35%)]" />

      <div className="relative p-5">

        {/* TOP HEADING */}
        <div className="flex items-center gap-3 mb-6">

          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/10">
            <Phone size={18} className="text-blue-400" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">
              Get in Touch
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Our team is ready to assist you with any product enquiries.
            </p>
          </div>

        </div>

        {/* SPLIT SECTION */}
        <div className="flex items-center justify-between gap-6">

          {/* LEFT DETAILS */}
          <div className="flex-1 space-y-5">

            {/* phone */}
            <div className="flex gap-3">
              <Phone
                size={16}
                className="mt-1 text-slate-400"
              />

              <div>
                <p className="text-sm font-medium text-white">
                  Phone
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  {settings.contactPhone || "—"}
                </p>
              </div>
            </div>

            {/* email */}
            <div className="flex gap-3">
              <Mail
                size={16}
                className="mt-1 text-slate-400"
              />

              <div>
                <p className="text-sm font-medium text-white">
                  Email
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  {settings.contactEmail || "—"}
                </p>
              </div>
            </div>

            {/* business */}
            <div className="flex gap-3">
              <Clock3
                size={18}
                className="mt-1 text-slate-400"
              />

              <div>
                <p className="text-sm font-medium text-white">
                  Business Hours
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  Mon - Sat : 9:00 AM - 6:00 PM
                </p>
              </div>
            </div>

            {/* address */}
            <div className="flex gap-3">
              <MapPin
                size={40}
                className="mt-1 text-slate-400"
              />

              <div>
                <p className="text-sm font-medium text-white">
                  Address
                </p>

                <p className="mt-1 text-sm leading-6 text-slate-400 whitespace-pre-line">
                  {settings.companyAddress || "—"}
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative hidden lg:flex items-center justify-center min-w-[220px]">

            {/* glow */}
            <div className="absolute h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

            <img
              src="/Lab-test.jpg"
              alt="Contact"
              className="relative z-10 h-[230px] w-[210px] rounded-2xl object-cover border border-slate-700"
            />

          </div>

        </div>

      </div>

    </div>

    {/* RECENT ENQUIRIES */}
    <div className="rounded-2xl border border-slate-800 bg-[#071426]/95 p-5 shadow-[0_0_30px_rgba(37,99,235,0.05)]">

      {/* top */}
      <div className="mb-4 flex items-center justify-between">

        <h2 className="text-base font-semibold text-white">
          Recent Enquiries
        </h2>

        <Link
          href={ROUTES.enquiry}
          className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition"
        >
          View All
          <ArrowRight size={13} />
        </Link>

      </div>

      {loading ? (
        <p className="text-sm text-slate-400">
          Loading...
        </p>
      ) : recentEnquiries.length === 0 ? (
        <p className="text-sm text-slate-400">
          No enquiries found
        </p>
      ) : (
        <div className="space-y-2.5">

          {recentEnquiries.map((enquiry) => (
            <div
              key={enquiry.id}
              className="rounded-xl border border-slate-800 bg-slate-900/30 px-4 py-3 transition hover:border-blue-700/40"
            >

              <div className="flex gap-3">

                {/* icon */}
<div className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-500/20 bg-blue-500/10">
  <MessageSquareText
    size={18}
    className="text-blue-400"
  />
</div>

                {/* content */}
                <div className="flex-1">

                  <div className="mb-1 flex items-start justify-between gap-2">

                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {enquiry.id}
                      </h4>

                      <p className="mt-1 text-sm text-slate-400">
                        {enquiry.title}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-medium whitespace-nowrap ${getStatusStyle(
                        enquiry.status
                      )}`}
                    >
                      {enquiry.status}
                    </span>

                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    {enquiry.date}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>

  </div>
);
}