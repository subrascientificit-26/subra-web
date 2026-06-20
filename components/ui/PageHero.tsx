import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { ROUTES } from "@/lib/routes";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  image?: string;
  imageAlt?: string;
}

export default function PageHero({
  title,
  description,
  breadcrumbs = [{ label: "Home", href: ROUTES.home }],
  image,
  imageAlt = title,
}: PageHeroProps) {
  return (
    <div className="relative mb-5 overflow-hidden rounded-2xl border border-gray-700 bg-[#071224]">
      <div className="grid grid-cols-1 lg:grid-cols-[50%_50%]">
        <div className="z-10 p-6 lg:p-5">
          <nav className="mb-3 flex flex-wrap items-center gap-2 text-sm text-gray-400">
            {breadcrumbs.map((item, index) => (
              <span key={item.label} className="flex items-center gap-2">
                {index > 0 && <ChevronRight size={15} />}
                {item.href ? (
                  <Link href={item.href} className="transition hover:text-blue-400">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-gray-300">{item.label}</span>
                )}
              </span>
            ))}
          </nav>

          <h1 className="mb-3 text-2xl font-bold text-white sm:text-4xl">{title}</h1>
          <div className="mb-3 h-1 w-14 rounded-full bg-blue-500" />
          <p className="max-w-xl text-sm leading-6 text-gray-300 sm:text-base">
            {description}
          </p>
        </div>

        <div className="relative h-[240px] min-h-[170px] sm:h-[300px] lg:h-full">
          {image ? (
            <>
              <Image src={image} alt={imageAlt} fill className="object-cover" priority />
              <div className="absolute inset-0 bg-black/40" />
            </>
          ) : (
            <>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 to-slate-900" />
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#071224_0%,rgba(7,18,36,0.95)_10%,rgba(7,18,36,0.7)_20%,transparent_45%)]" />
            </>
          )}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(2,8,23,0.4)_0%,transparent_20%,transparent_80%,rgba(2,8,23,0.4)_100%)]" />
        </div>
      </div>
    </div>
  );
}
