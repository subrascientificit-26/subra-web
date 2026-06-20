'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ApplicationSidebar from '@/components/ApplicationSidebar';
import ApplicationCard from '@/components/ApplicationCard';
import { LoadingState, PageHero } from '@/components/ui';
import { ROUTES } from '@/lib/routes';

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

function ApplicationsContent() {
  const [applications, setApplications] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/category')
      .then((res) => res.json())
      .then((data) => {
        setApplications(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#020817]">
      <Navbar />

      <div className="flex-grow">
        <div className="max-w-[1650px] mx-auto px-3 sm:px-5 lg:px-6 py-4">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 items-start">
            <div className="lg:sticky lg:top-5">
              <ApplicationSidebar categories={applications} />
            </div>

            <div className="min-w-0">
              <PageHero
                title="Applications"
                description="Explore our wide range of products used across diverse industries and laboratory applications. Select an application area to view relevant products."
                image="/Lab-test.jpg"
                imageAlt="Applications"
                breadcrumbs={[
                  { label: 'Home', href: ROUTES.home },
                  { label: 'Applications' },
                ]}
              />

              {loading ? (
                <LoadingState message="Loading applications..." />
              ) : applications.length === 0 ? (
                <div className="rounded-2xl border border-gray-700 bg-[#071224]/50 p-10 text-center text-gray-400">
                  No application categories found.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
                  {applications.map((app, index) => {
                    const IconComponent = icons[index % icons.length];
                    return (
                      <ApplicationCard
                        key={app.id}
                        icon={IconComponent}
                        title={app.name}
                        description={app.description}
                        image={app.image || '/noimage.jpg'}
                        link={ROUTES.productsByCategory(app.id)}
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

export default function ApplicationsPage() {
  return (
    <Suspense fallback={<LoadingState message="Loading..." fullScreen />}>
      <ApplicationsContent />
    </Suspense>
  );
}
