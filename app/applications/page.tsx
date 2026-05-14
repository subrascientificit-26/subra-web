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

export const metadata = {
  title: 'Applications - SUBRA Catalogue',
  description: 'Explore our products by application areas',
};

const applications = [
  {
    icon: Beaker,
    title: 'Analytical & Research',
    description:
      'High purity reagents and standards for accurate analysis and research.',
    image: '/applications/analytical.jpg',
    link: '/products?category=analytical',
  },
  {
    icon: FlaskConical,
    title: 'Chemical Synthesis',
    description:
      'Specialty chemicals for synthesis and process development.',
    image: '/applications/chemical.jpg',
    link: '/products?category=chemical',
  },
  {
    icon: Dna,
    title: 'Biotechnology',
    description:
      'Reagents and consumables for biotech and life science.',
    image: '/applications/biotech.jpg',
    link: '/products?category=biotech',
  },
  {
    icon: Pill,
    title: 'Pharmaceutical',
    description:
      'High quality chemicals for pharma manufacturing.',
    image: '/applications/pharma.jpg',
    link: '/products?category=pharma',
  },
  {
    icon: Leaf,
    title: 'Environmental',
    description:
      'Solutions for environmental monitoring and protection.',
    image: '/applications/environmental.jpg',
    link: '/products?category=environmental',
  },
  {
    icon: Wine,
    title: 'Food & Beverages',
    description:
      'Safe and reliable chemicals for food testing and processing.',
    image: '/applications/food.jpg',
    link: '/products?category=food',
  },
  {
    icon: Droplet,
    title: 'Petrochemical',
    description:
      'Specialty chemicals for refining and petrochemical industry.',
    image: '/applications/petro.jpg',
    link: '/products?category=petro',
  },
  {
    icon: PaletteIcon,
    title: 'Paints & Coatings',
    description:
      'Raw materials for paints, inks and coating formulations.',
    image: '/applications/paints.jpg',
    link: '/products?category=paints',
  },
  {
    icon: Droplets,
    title: 'Water Treatment',
    description:
      'Chemicals for water purification and treatment processes.',
    image: '/applications/water.jpg',
    link: '/products?category=water',
  },
  {
    icon: Wheat,
    title: 'Agrochemical',
    description:
      'Solutions for crop protection and agricultural applications.',
    image: '/applications/agro.jpg',
    link: '/products?category=agro',
  },
];

export default function ApplicationsPage() {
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

                    <h1 className="text-2xl sm:text-4xl lg:text-4xl font-bold text-white mb-3 ">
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

                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#071224_0%,rgba(7,18,36,0.95)_10%,rgba(7,18,36,0.7)_20%,transparent_45%)]"></div>

                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(2,8,23,0.4)_0%,transparent_20%,transparent_80%,rgba(2,8,23,0.4)_100%)]"></div>
                  </div>

                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">

                {applications.map((app, index) => (
                  <ApplicationCard
                    key={index}
                    icon={app.icon}
                    title={app.title}
                    description={app.description}
                    image={app.image}
                    link={app.link}
                  />
                ))}

              </div>

            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}