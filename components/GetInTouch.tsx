'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Phone, Mail, Clock, MapPin, ArrowRight } from 'lucide-react';

interface Enquiry {
  id: string;
  title: string;
  date: string;
  status: string;
  icon: string;
}

export default function GetInTouch() {
  const [recentEnquiries, setRecentEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const res = await fetch('/api/enquiries?limit=3'); // adjust API
        if (!res.ok) throw new Error('Failed to fetch');

        const data = await res.json();
        setRecentEnquiries(data);
      } catch (err) {
        console.error('Error loading enquiries:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEnquiries();
  }, []);

  return (
    <div className="space-y-5">

      {/* CONTACT CARD (unchanged) */}
      <div className="overflow-hidden rounded-3xl border border-slate-800 bg-[#061226]/90 backdrop-blur-xl shadow-[0_0_40px_rgba(37,99,235,0.08)]">
        <div className="relative h-48 w-full">
          <Image
            src="/lab-test.jpg"
            alt="Laboratory"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061226] via-[#061226]/40 to-transparent" />
        </div>

        <div className="p-6">
          <h2 className="text-2xl font-bold text-white mb-2">
            Get in Touch
          </h2>
          <p className="text-sm text-slate-400">
            Our support team is available for enquiries.
          </p>
        </div>
      </div>

      {/* RECENT ENQUIRIES */}
      <div className="rounded-3xl border border-slate-800 bg-[#061226]/90 backdrop-blur-xl p-6 shadow-[0_0_40px_rgba(37,99,235,0.08)]">
        
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-white">
            Recent Enquiries
          </h2>

          <button className="flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition">
            View All <ArrowRight size={14} />
          </button>
        </div>

        {loading ? (
          <p className="text-sm text-slate-400">Loading...</p>
        ) : (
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
        )}
      </div>
    </div>
  );
}