'use client';

import { Phone, Mail, Clock, MapPin } from 'lucide-react';

interface RecentEnquiry {
  id: string;
  title: string;
  date: string;
  status: 'Completed' | 'In Progress' | 'Responded';
  icon: string;
}

const recentEnquiries: RecentEnquiry[] = [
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
    icon: '👤',
  },
  {
    id: 'ENQ-2024-00043',
    title: 'Request for Product Catalogue',
    date: 'May 09, 2024',
    status: 'Responded',
    icon: '📦',
  },
  {
    id: 'ENQ-2024-00042',
    title: 'Price list for Research Chemicals',
    date: 'May 08, 2024',
    status: 'Completed',
    icon: '💬',
  },
];

export default function GetInTouch() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'text-green-400';
      case 'In Progress':
        return 'text-yellow-400';
      case 'Responded':
        return 'text-purple-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Get in Touch Card */}
      <div className="bg-slate-900 border border-gray-700 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>
        <p className="text-gray-400 mb-8">
          Our team is ready to assist you with any product or technical enquiries.
        </p>

        {/* Contact Details */}
        <div className="space-y-6">
          {/* Phone */}
          <div className="flex items-start gap-4">
            <div className="p-2 bg-blue-900/50 rounded-lg flex-shrink-0">
              <Phone size={20} className="text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">Phone</h3>
              <p className="text-gray-300">+91 98765 45210</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-4">
            <div className="p-2 bg-blue-900/50 rounded-lg flex-shrink-0">
              <Mail size={20} className="text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">Email</h3>
              <p className="text-gray-300">info@subrascientific.com</p>
            </div>
          </div>

          {/* Business Hours */}
          <div className="flex items-start gap-4">
            <div className="p-2 bg-blue-900/50 rounded-lg flex-shrink-0">
              <Clock size={20} className="text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">Business Hours</h3>
              <p className="text-gray-300">Mon - Sat: 10:00 AM - 6:00 PM</p>
            </div>
          </div>

          {/* Address */}
          <div className="flex items-start gap-4">
            <div className="p-2 bg-blue-900/50 rounded-lg flex-shrink-0">
              <MapPin size={20} className="text-blue-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">Address</h3>
              <p className="text-gray-300">
                123, Scientific Enclave, Industrial Area,
                <br />
                Mumbai - 400 072, India
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Enquiries Card */}
      <div className="bg-slate-900 border border-gray-700 rounded-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Recent Enquiries</h2>
          <a
            href="#"
            className="text-blue-400 hover:text-blue-300 text-sm font-semibold flex items-center gap-1"
          >
            View All Enquiries
            <span>→</span>
          </a>
        </div>

        <div className="space-y-4">
          {recentEnquiries.map((enquiry) => (
            <div
              key={enquiry.id}
              className="border border-gray-700 rounded-lg p-4 hover:border-blue-500/50 transition group cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl flex-shrink-0">{enquiry.icon}</div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-white group-hover:text-blue-400 transition mb-1">
                    {enquiry.id}
                  </h4>
                  <p className="text-sm text-gray-400 mb-2">{enquiry.title}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{enquiry.date}</span>
                    <span className={`text-xs font-semibold ${getStatusColor(enquiry.status)}`}>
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
