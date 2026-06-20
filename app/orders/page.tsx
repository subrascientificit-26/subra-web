import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PageHero } from '@/components/ui';
import { ROUTES } from '@/lib/routes';

export const metadata = {
  title: 'My Orders - Patient Catalogue',
  description: 'View and track your orders',
};

export default function MyOrdersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#020817]">
      <Navbar />

      <div className="flex-grow">
        <div className="mx-auto max-w-[1200px] px-3 py-4 sm:px-5 lg:px-6">
          <PageHero
            title="My Orders"
            description="View your order history, track shipments, and manage your purchases."
            breadcrumbs={[
              { label: 'Home', href: ROUTES.home },
              { label: 'My Orders' },
            ]}
          />

          <div className="rounded-2xl border border-gray-700 bg-[#071224]/80 p-10 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/10">
              <span className="text-2xl">📦</span>
            </div>
            <h2 className="mb-2 text-xl font-semibold text-white">No orders yet</h2>
            <p className="mb-6 text-sm text-gray-400">
              When you place an order, it will appear here for tracking and history.
            </p>
            <Link
              href={ROUTES.products}
              className="inline-block rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
