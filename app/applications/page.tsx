'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ApplicationSidebar from '@/components/ApplicationSidebar';
import ApplicationCard from '@/components/ApplicationCard';

import {
  FlaskConical,
  Beaker,
  Dna,
  Pill,
  Leaf,
  Wine,
  Droplet,
  PaletteIcon,
  Droplets,
  Wheat,
} from 'lucide-react';

interface Category {
  id: number;
  name: string;
  description: string;
  image: string | null;
}

const icons = [
  Beaker,
  FlaskConical,
  Dna,
  Pill,
  Leaf,
  Wine,
  Droplet,
  PaletteIcon,
  Droplets,
  Wheat,
];

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/category')
      .then((res) => res.json())
      .then((data) => {
        setApplications(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#020817]">
      <Navbar />

      <div className="flex-grow">
        <div className="max-w-[1650px] mx-auto px-3 sm:px-5 lg:px-6 py-4">

          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 items-start">

            <div className="lg:sticky lg:top-5">
              <ApplicationSidebar />
            </div>

            <div className="min-w-0">

              <div className="relative overflow-hidden rounded-2xl border border-gray-700 bg-[#071224] mb-4">

                <div className="grid grid-cols-1 lg:grid-cols-[50%_50%]">

                  <div className="p-6 md:p-3 sm:p-0 lg:p-5 z-10">

                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                      <Link
                        href="/"
                        className="hover:text-blue-400 transition"
                      >
                        Home
                      </Link>

                      <ChevronRight size={15} />

                      <span className="text-gray-300">
                        Applications
                      </span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl lg:text-4xl font-bold text-white mb-3">
                      Applications
                    </h1>

                    <div className="w-14 h-1 bg-blue-500 rounded-full mb-3"></div>

                    <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-6 max-w-xl">
                      Explore our wide range of products used across
                      diverse industries and laboratory applications.
                      Select an application area to view relevant
                      products.
                    </p>
                  </div>

                  <div className="relative h-[240px] sm:h-[300px] lg:h-full min-h-[170px]">

                    <Image
                      src="/Lab-test.jpg"
                      alt="Applications"
                      fill
                      priority
                      className="object-cover"
                    />

                    <div className="absolute inset-0 bg-black/40"></div>
                  </div>

                </div>
              </div>

              {/* CARDS */}
              {loading ? (
                <div className="text-white text-center py-10">
                  Loading...
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">

                  {applications.map((app, index) => {
                    const IconComponent =
                      icons[index % icons.length];

                    return (
                      <ApplicationCard
                        key={app.id}
                        icon={IconComponent}
                        title={app.name}
                        description={app.description}
                        image={
                          app.image || '/noimage.jpg'
                        }
                        link={`/products?category=${app.id}`}
                      />
                    );
                  })}

                </div>
              )}

            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}