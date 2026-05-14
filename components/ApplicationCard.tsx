import Link from 'next/link';
import Image from 'next/image';
import { LucideIcon } from 'lucide-react';

interface ApplicationCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  link: string;
}

export default function ApplicationCard({
  icon: Icon,
  title,
  description,
  image,
  link,
}: ApplicationCardProps) {
  return (
    <div className="group relative rounded-xl overflow-hidden bg-gray-900/50 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/30">
      
      {/* IMAGE WITH OVERLAY */}
      <div className="relative h-40 sm:h-40 overflow-hidden bg-gray-900">
        <Image
          src="/Lab-test.jpg"
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300"></div>

        {/* ICON BADGE */}
        <div className="absolute bottom-0 left-4 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-blue-600/80 backdrop-blur-sm flex items-center justify-center border border-blue-400/30">
          <Icon size={24} className="text-white" />
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4 ">
        <h3 className="text-base mb-1 sm:text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
          {title}
        </h3>

        <p className="text-xs sm:text-sm text-gray-300 leading-5 h-10 line-clamp-2 mb-1">
          {description}
        </p>

        <Link
          href={link}
          className="inline-flex items-center text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors group/link"
        >
          View Products
          <span className="ml-2 text-lg group-hover/link:translate-x-1 transition-transform">→</span>
        </Link>
      </div>
    </div>
  );
}
