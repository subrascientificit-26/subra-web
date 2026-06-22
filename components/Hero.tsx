"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ROUTES } from '@/lib/routes';
import { useSiteSettings } from '@/lib/hooks/useSiteSettings';

import {
  ChevronRight,
  FlaskConical,
  ShieldCheck,
  Truck,
  Headphones,
} from 'lucide-react';

const features = [
  {
    icon: FlaskConical,
    count: '5000+',
    title: 'Products',
    description: 'Wide range of quality products',
  },
  {
    icon: ShieldCheck,
    count: '100%',
    title: 'Quality Assured',
    description: 'Premium quality products from trusted brands',
  },
  {
    icon: Truck,
    count: '',
    title: 'Global Delivery',
    description: 'On-time delivery across the globe',
  },
  {
    icon: Headphones,
    count: '',
    title: 'Dedicated Support',
    description: 'Expert support for all your requirements',
  },
];

export default function Hero() {
  const { settings } = useSiteSettings();
  const siteTitle = [settings.siteName, settings.siteTagline].filter(Boolean).join(" ") || "Welcome";

  return (
    <section className="bg-background text-foreground overflow-hidden">

      <div className="max-w-[98%] mx-auto sm:px-3">

        {/* ================= HERO GRID ================= */}
        <div className="grid lg:grid-cols-[40%_60%]">

          {/* ================= CONTENT ================= */}
          <div className="order-1 max-w-xl">

            <p className="text-blue-500 text-sm sm:text-base lg:text-lg font-semibold mt-5">
              WELCOME TO
            </p>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-3">
              {siteTitle}
            </h1>

            <div className="w-16 sm:w-20 h-1 bg-blue-500 mb-4"></div>

            <p className="text-sm sm:text-base lg:text-lg text-muted leading-6 sm:leading-7 mb-5">
              Your trusted partner for high-quality specialty
              chemicals, laboratory reagents, instruments and lab
              consumables. Explore our extensive range of products
              and place your orders with confidence.
            </p>

            <Link
              href={ROUTES.products}
              className="
                inline-flex items-center
                bg-[#0B5ED7]
                hover:bg-[#0A53BE]
                text-white
                text-sm sm:text-base
                px-4 py-3
                rounded-lg
                transition-all duration-300
                shadow-lg shadow-blue-900/30
              "
            >
              Explore Products

              <ChevronRight
                size={18}
                className="ml-2"
              />
            </Link>
          </div>

          {/* ================= IMAGE ================= */}
          <div className="order-2 relative h-[150px] sm:h-[200px] lg:h-[320px] overflow-hidden">

            <Image
              src="/Lab-test.jpg"
              alt="Laboratory"
              fill
              priority
              className="object-cover"
            />

            <div className="absolute inset-0 bg-black/35 theme-light:bg-black/10"></div>

            {/* Dark overlays — hidden in light mode */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#020817_0%,rgba(2,8,23,0.85)_12%,rgba(2,8,23,0)_35%)] theme-light:hidden"></div>
            <div className="absolute inset-0 bg-[linear-gradient(to_left,#020817_0%,rgba(2,8,23,0.75)_10%,rgba(2,8,23,0)_30%)] theme-light:hidden"></div>
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#020817_0%,rgba(2,8,23,0.7)_10%,rgba(2,8,23,0)_28%)] theme-light:hidden"></div>
            <div className="absolute inset-0 bg-[linear-gradient(to_top,#020817_0%,rgba(2,8,23,0.9)_12%,rgba(2,8,23,0)_35%)] theme-light:hidden"></div>

            {/* Blue Effect */}
            <div className="absolute inset-0 bg-blue-900/10"></div>
          </div>
        </div>

        {/* ================= FEATURES ================= */}
        <div>

          <div className="border border-border rounded-2xl overflow-hidden bg-surface backdrop-blur-sm">

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">

              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={index}
                    className="flex items-center gap-4 px-4 sm:px-6 py-4"
                  >

                    {/* ICON */}
                    <div className="flex-shrink-0">
                      <div
                        className="
                          w-14 h-14 sm:w-16 sm:h-16
                          rounded-full
                          border border-primary/40
                          flex items-center justify-center
                        "
                      >
                        <Icon
                          size={24}
                          className="text-blue-500"
                          strokeWidth={1.8}
                        />
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div>

                      {feature.count && (
                        <h2 className="text-lg sm:text-xl font-bold text-foreground leading-none mb-1">
                          {feature.count}
                        </h2>
                      )}

                      <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-foreground mb-1">
                        {feature.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-muted leading-5">
                        {feature.description}
                      </p>
                    </div>

                  </div>
                );
              })}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}