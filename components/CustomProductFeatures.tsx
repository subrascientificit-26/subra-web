'use client';

import {
  Headphones,
  BadgeCheck,
  ShieldCheck,
  Globe,
} from 'lucide-react';

export default function CustomProductFeatures() {
  const features = [
    {
      title: 'Expert Support',
      description:
        'Our team of experts will assist you at every step',
      icon: Headphones,
    },
    {
      title: 'High Quality Standards',
      description:
        'All products manufactured as per international quality standards',
      icon: BadgeCheck,
    },
    {
      title: 'Confidentiality Assured',
      description:
        'Your requirements are 100% confidential',
      icon: ShieldCheck,
    },
    {
      title: 'Timely Delivery',
      description:
        'We ensure on-time delivery across the globe',
      icon: Globe,
    },
  ];

  return (
    <div className="w-full bg-[#020b16] text-white py-1 px-4 md:px-8">

      <div className="mx-auto max-w-[1650px]">

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="flex items-start gap-4 rounded-xl border border-[#16314d] bg-[#05111f] p-5 transition-all duration-300 hover:border-[#2d8cff]"
              >

                <div className="flex h-13 w-15 items-center justify-center rounded-full border border-[#23548d] bg-[#071423]">

                  <Icon className="h-5 w-5 text-[#2d8cff]" />

                </div>

                <div>

                  <h3 className="mb-1 text-base font-semibold text-white">
                    {feature.title}
                  </h3>

                  <p className="text-sm leading-6 text-[#7b92ad]">
                    {feature.description}
                  </p>

                </div>

              </div>
            );
          })}

        </div>

      </div>

    </div>
  );
}