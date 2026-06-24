"use client";

import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import {
  FaLinkedin,
  FaFacebook,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { useSidebarItems } from "@/lib/hooks/useSidebarItems";
import { useSiteSettings } from "@/lib/hooks/useSiteSettings";
import { PAGE_CONTAINER_CLASS } from "@/lib/layout";
import SiteBranding from "@/components/SiteBranding";

export default function Footer() {
  const { items: quickLinks } = useSidebarItems("footer", []);
  const { items: serviceLinks } = useSidebarItems("footer_service", []);
  const { settings } = useSiteSettings();

  return (
    <footer className="bg-surface text-muted py-0">
      <div className={PAGE_CONTAINER_CLASS}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 py-3 border-b border-border">
          <div>
            <SiteBranding
              href=""
              titleClassName="text-red-500 font-bold text-2xl"
              taglineClassName="text-xs font-bold text-muted"
              logoClassName="h-10 w-10 object-contain mb-2"
            />
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-3 text-sm">Quick Links</h4>
            <ul className="grid grid-cols-2 gap-y-2 text-xs sm:text-sm">
              {quickLinks.length > 0 ? (
                quickLinks.map((link) => (
                  <li key={link.id}>
                    <Link href={link.href} className="hover:text-blue-400 transition">
                      {link.label}
                    </Link>
                  </li>
                ))
              ) : (
                <li className="text-gray-500 col-span-2">No links configured</li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-3 text-sm">Customer Service</h4>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs sm:text-sm">
              {serviceLinks.length > 0 ? (
                serviceLinks.map((link) => (
                  <li key={link.id}>
                    <Link href={link.href} className="hover:text-blue-400 transition">
                      {link.label}
                    </Link>
                  </li>
                ))
              ) : (
                <li className="text-gray-500 col-span-2">No links configured</li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-3 text-sm">Contact Us</h4>
            <div className="space-y-3 text-xs sm:text-sm text-muted">
              <div className="flex items-start gap-2">
                <MapPin size={15} className="text-foreground mt-0.5 flex-shrink-0" />
                <span className="leading-5 whitespace-pre-line">{settings.companyAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={15} className="text-foreground flex-shrink-0" />
                <span>{settings.contactPhone}</span>
              </div>
              <div className="flex items-center gap-2 break-all">
                <Mail size={15} className="text-foreground flex-shrink-0" />
                <span>{settings.contactEmail}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-3 text-sm">Follow Us</h4>
            <div className="flex items-center gap-3">
              {settings.socialLinkedin ? (
                <a
                  href={settings.socialLinkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-[#0077B5] text-white hover:scale-105 transition"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={15} />
                </a>
              ) : null}
              {settings.socialFacebook ? (
                <a
                  href={settings.socialFacebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1877F2] text-white hover:scale-105 transition"
                  aria-label="Facebook"
                >
                  <FaFacebook size={15} />
                </a>
              ) : null}
              {settings.socialTwitter ? (
                <a
                  href={settings.socialTwitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-[#1DA1F2] text-white hover:scale-105 transition"
                  aria-label="Twitter"
                >
                  <FaTwitter size={15} />
                </a>
              ) : null}
              {settings.socialYoutube ? (
                <a
                  href={settings.socialYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-[#FF0000] text-white hover:scale-105 transition"
                  aria-label="YouTube"
                >
                  <FaYoutube size={15} />
                </a>
              ) : null}
              {!settings.socialLinkedin &&
              !settings.socialFacebook &&
              !settings.socialTwitter &&
              !settings.socialYoutube ? (
                <p className="text-xs text-muted">No social links configured</p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center pt-4 pb-4">
          <div className="text-[11px] sm:text-xs text-muted text-center">
            © {new Date().getFullYear()} {settings.siteName} {settings.siteTagline}. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
