import Link from 'next/link';
import {
  ChevronRight,
  FlaskConical,
  Package,
  Cog,
  Library,
  Mail,
  ShoppingCart,
} from 'lucide-react';

const categories = [
  {
    icon: FlaskConical,
    title: 'Applications',
    description: 'Explore products by\napplication areas',
  },
  {
    icon: Package,
    title: 'Products',
    description: 'Browse our complete\nproduct range',
  },
  {
    icon: Cog,
    title: 'Custom Products',
    description: 'Specialized solutions\ntailored to your needs',
  },
  {
    icon: Library,
    title: 'A-Z Products',
    description: 'Find products\nalphabetically',
  },
  {
    icon: Mail,
    title: 'Enquiry',
    description: 'Send us your requirements\nor feedback',
  },
  {
    icon: ShoppingCart,
    title: 'My Orders',
    description: 'View your order history\nand track status',
  },
];

export default function ProductCategories() {
  return (
    <section className="bg-[#020817] text-white py-8">
      <div className="max-w-[98%] mx-auto px-2 sm:px-3">
        
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-8">
          <div className="w-12 sm:w-24 h-[2px] bg-blue-500"></div>

          <h2 className="text-xl sm:text-2xl font-bold tracking-wide text-center whitespace-nowrap">
            PRODUCT CATEGORIES
          </h2>

          <div className="w-12 sm:w-24 h-[2px] bg-blue-500"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-5">
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <Link href="/products" key={index}>
                <div
                  className="
                    border border-gray-700
                    rounded-xl
                    min-h-[210px]
                    px-4 py-5
                    flex flex-col items-center justify-between
                    text-center
                    bg-[#030b1a]
                    hover:border-blue-500
                    hover:shadow-lg hover:shadow-blue-500/20
                    transition duration-300
                    cursor-pointer
                  "
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-blue-700 flex items-center justify-center">
                    <Icon
                      size={32}
                      className="text-blue-500"
                      strokeWidth={1.8}
                    />
                  </div>

                  <div className="mt-4">
                    <h3 className="text-base sm:text-lg font-semibold mb-2">
                      {category.title}
                    </h3>

                    <p className="text-gray-400 text-xs sm:text-sm leading-5 whitespace-pre-line">
                      {category.description}
                    </p>
                  </div>

                  <button
                    className="
                      mt-5
                      bg-[#0B5ED7]
                      hover:bg-[#0A53BE]
                      text-white
                      text-sm
                      px-4 py-2
                      rounded-md
                      flex items-center gap-1
                      transition
                    "
                  >
                    View All
                    <ChevronRight size={15} />
                  </button>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}