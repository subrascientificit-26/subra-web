import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';
import {
  FaLinkedin,
  FaFacebook,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-gray-300 py-0">
      <div className="max-w-[98%] mx-auto px-2 sm:px-3 lg:px-4">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 py-3 border-b border-gray-800">

          <div>
            <h3 className="text-red-500 font-bold text-2xl">
              Patient
            </h3>

            <p className="text-xs font-bold text-white">
              CATALOGUE
            </p>

            <p className="text-[11px] text-blue-500 mt-1">
              A Unit of Patient SCIENTIFIC
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">
              Quick Links
            </h4>

            <ul className="grid grid-cols-2 gap-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  Applications
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  Products
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  Custom Products
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  A-Z Products
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  Enquiry
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">
              Customer Service
            </h4>

            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  My Profile
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  My Orders
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  Track Order
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  Help & Support
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-blue-400 transition">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">
              Contact Us
            </h4>

            <div className="space-y-3 text-xs sm:text-sm text-gray-300">

              <div className="flex items-start gap-2">
                <MapPin
                  size={15}
                  className="text-white mt-0.5 flex-shrink-0"
                />

                <span className="leading-5">
                  Patient Scientific Company <br />
                  Balathandayutham Street, Anna Nagar Ext., <br />
                  Puducherry - 605005
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Phone
                  size={15}
                  className="text-white flex-shrink-0"
                />

                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-2 break-all">
                <Mail
                  size={15}
                  className="text-white flex-shrink-0"
                />

                <span>info@Patientscientific.com</span>
              </div>

            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">
              Follow Us
            </h4>

            <div className="flex items-center gap-3">

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#0077B5] text-white hover:scale-105 transition"
              >
                <FaLinkedin size={15} />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1877F2] text-white hover:scale-105 transition"
              >
                <FaFacebook size={15} />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1DA1F2] text-white hover:scale-105 transition"
              >
                <FaTwitter size={15} />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#FF0000] text-white hover:scale-105 transition"
              >
                <FaYoutube size={15} />
              </a>

            </div>
          </div>

        </div>

        <div className="flex justify-center items-center pt-4">
          <div className="text-[11px] sm:text-xs text-gray-400 text-center">
            © {new Date().getFullYear()} Patient CATALOGUE. All Rights Reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}