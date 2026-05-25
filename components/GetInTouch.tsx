'use client';

import Image from 'next/image';
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  ArrowRight,
} from 'lucide-react';

const recentEnquiries = [
  {
    id: 'ENQ-2024-00045',
    title: 'Bulk requirement of Sodium Hydroxide',
    date: 'May 11, 2024',
    status: 'Completed',
    icon: '💬',
  },
  {
    id: 'ENQ-2024-00044',
    title: 'HPLC Grade Acetonitrile',
    date: 'May 10, 2024',
    status: 'In Progress',
    icon: '🧪',
  },
  {
    id: 'ENQ-2024-00043',
    title: 'Request for Product Catalogue',
    date: 'May 09, 2024',
    status: 'Responded',
    icon: '📦',
  },
];

export default function GetInTouch() {
  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-500/10 text-green-400';

      case 'In Progress':
        return 'bg-yellow-500/10 text-yellow-400';

      case 'Responded':
        return 'bg-purple-500/10 text-purple-400';

      default:
        return 'bg-slate-500/10 text-slate-400';
    }
  };

  return (
    <div className="space-y-5">
      {/* Contact Card */}
      <div className="overflow-hidden rounded-3xl border border-slate-800 bg-[#061226]/90 backdrop-blur-xl shadow-[0_0_40px_rgba(37,99,235,0.08)]">
        
        {/* Top Image */}
        <div className="relative h-48 w-full">
          <Image
            src="/lab-test.jpg"
            alt="Laboratory"
            fill
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#061226] via-[#061226]/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-white mb-2">
              Get in Touch
            </h2>

            <p className="text-sm text-slate-400 leading-relaxed">
              Our support team is available for product enquiries,
              quotations and technical assistance.
            </p>
          </div>

          <div className="space-y-5">
            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Phone size={18} className="text-blue-400" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white mb-1">
                  Phone
                </h3>

                <p className="text-sm text-slate-400">
                  +91 98765 45210
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Mail size={18} className="text-blue-400" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white mb-1">
                  Email
                </h3>

                <p className="text-sm text-slate-400 break-all">
                  info@subrascientific.com
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Clock size={18} className="text-blue-400" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white mb-1">
                  Business Hours
                </h3>

                <p className="text-sm text-slate-400">
                  Mon - Sat : 10:00 AM - 6:00 PM
                </p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <MapPin size={18} className="text-blue-400" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white mb-1">
                  Address
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed">
                  123 Scientific Enclave,
                  <br />
                  Industrial Area,
                  <br />
                  Mumbai - 400072, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Enquiries */}
      <div className="rounded-3xl border border-slate-800 bg-[#061226]/90 backdrop-blur-xl p-6 shadow-[0_0_40px_rgba(37,99,235,0.08)]">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-white">
            Recent Enquiries
          </h2>

          <button className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition">
            View All
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="space-y-3">
          {recentEnquiries.map((enquiry) => (
            <div
              key={enquiry.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4 hover:border-blue-700 transition"
            >
              <div className="flex gap-3">
                <div className="text-lg">{enquiry.icon}</div>

                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-blue-400 mb-1">
                    {enquiry.id}
                  </h4>

                  <p className="text-sm text-slate-300 mb-3">
                    {enquiry.title}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      {enquiry.date}
                    </span>

                    <span
                      className={`text-[11px] px-2 py-1 rounded-full font-medium ${getStatusStyle(
                        enquiry.status
                      )}`}
                    >
                      {enquiry.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}