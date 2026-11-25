"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  Download,
  ExternalLink,
  FileText,
  Lock,
  LogIn,
  X,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EmptyState, LoadingState, PageHero, SearchInput } from "@/components/ui";
import { ROUTES } from "@/lib/routes";
import { PAGE_CONTAINER_CLASS } from "@/lib/layout";
import { useLiveUpdates } from "@/lib/hooks/useLiveUpdates";
import type { BrandRecord } from "@/lib/brands";

export default function BrandsPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [brands, setBrands] = useState<BrandRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeBrandModal, setActiveBrandModal] = useState<BrandRecord | null>(null);

  const fetchBrands = useCallback(async (showLoader = false) => {
    if (showLoader) setLoading(true);
    try {
      const res = await fetch("/api/brands", {
        credentials: "include",
        cache: "no-store",
      });
      if (res.status === 401) {
        setIsLoggedIn(false);
        setBrands([]);
        return;
      }
      const data = await res.json();
      if (res.ok && Array.isArray(data)) {
        setBrands(data);
      }
    } catch (err) {
      console.error("Failed to fetch brands:", err);
    } finally {
      if (showLoader) setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const res = await fetch("/api/auth/me", {
          credentials: "include",
          cache: "no-store",
        });
        if (!active) return;

        if (!res.ok) {
          setIsLoggedIn(false);
          setAuthChecked(true);
          setLoading(false);
          return;
        }

        setIsLoggedIn(true);
        setAuthChecked(true);
        await fetchBrands(true);
      } catch {
        if (!active) return;
        setIsLoggedIn(false);
        setAuthChecked(true);
        setLoading(false);
      }
    };
    void init();
    return () => {
      active = false;
    };
  }, [fetchBrands]);

  // Realtime updates: if admin adds/updates a brand, this list auto-refreshes!
  useLiveUpdates(["brands"], () => {
    if (isLoggedIn) {
      void fetchBrands(false);
    }
  });

  const filteredBrands = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return brands;
    return brands.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        (b.description && b.description.toLowerCase().includes(q)) ||
        (b.url && b.url.toLowerCase().includes(q))
    );
  }, [brands, searchQuery]);

  if (!authChecked) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <LoadingState message="Checking access..." />
        </div>
        <Footer />
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navbar />
        <main className={`flex-grow ${PAGE_CONTAINER_CLASS} py-12 flex items-center justify-center`}>
          <div className="w-full max-w-lg rounded-2xl border border-border bg-surface p-6 sm:p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Lock size={26} />
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
              Login Required
            </h1>
            <p className="text-sm text-muted mb-6">
              Authorized Brands and brochures are available exclusively to registered and signed-in users. Please log in to explore our partner brand websites and product catalogs.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href={ROUTES.login}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-hover"
              >
                <LogIn size={16} />
                Login to View
              </Link>
              <Link
                href={ROUTES.products}
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface-elevated"
              >
                Browse Standard Products
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1 py-6 sm:py-8">
        <div className={PAGE_CONTAINER_CLASS}>
          {/* PAGE HERO */}
          <PageHero
            title="Our Authorized Brands"
            description="Explore the premium laboratory chemicals, reagents, standards, and scientific instrument brands we supply. Hover or click on any brand to visit their official website or view catalog brochures."
            breadcrumbs={[
              { label: "Home", href: ROUTES.home },
              { label: "Brands" },
            ]}
          />

          {/* SEARCH & STATS TOOLBAR */}
          <div className="mb-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="w-full sm:max-w-md">
              <SearchInput
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search brands by name or keyword..."
              />
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-3 text-xs sm:text-sm text-muted">
              <span>
                Showing <strong className="text-foreground">{filteredBrands.length}</strong>{" "}
                {filteredBrands.length === 1 ? "brand" : "brands"}
              </span>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-primary hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>
          </div>

          {/* CONTENT SECTION */}
          {loading ? (
            <div className="py-20 flex justify-center items-center">
              <LoadingState message="Loading authorized brands..." />
            </div>
          ) : filteredBrands.length === 0 ? (
            <EmptyState
              title={searchQuery ? "No matching brands found" : "No brands available"}
              description={
                searchQuery
                  ? `No brands matched "${searchQuery}". Try searching with a different term.`
                  : "Authorized partner brands will be listed here soon."
              }
              action={
                searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition"
                  >
                    View All Brands
                  </button>
                ) : null
              }
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
              {filteredBrands.map((brand) => {
                const targetUrl = brand.url || undefined;

                return (
                  <div
                    key={brand.id}
                    onClick={() => {
                      if (targetUrl) {
                        window.open(targetUrl, "_blank", "noopener,noreferrer");
                      } else {
                        setActiveBrandModal(brand);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        if (targetUrl) {
                          window.open(targetUrl, "_blank", "noopener,noreferrer");
                        } else {
                          setActiveBrandModal(brand);
                        }
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    className="group relative flex flex-col rounded-2xl border border-border bg-surface overflow-hidden shadow-xs hover:shadow-lg hover:border-primary/50 transition-all duration-300 cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-primary/40"
                    title={
                      targetUrl
                        ? `Visit ${brand.name.toUpperCase()} official website`
                        : brand.name
                    }
                  >
                    {/* LOGO CONTAINER */}
                    <div className="relative h-40 sm:h-44 w-full bg-surface-elevated/70 flex items-center justify-center p-5 border-b border-border/60 overflow-hidden">
                      {/* Opposite Corner: PDF Download Button (Top-Left) */}
                      {brand.pdf && (
                        <a
                          href={brand.pdf}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1 rounded-md bg-surface/90 hover:bg-primary hover:text-white backdrop-blur-xs border border-border px-2 py-1 text-[11px] font-semibold text-primary transition shadow-xs"
                          title={`Download ${brand.name.toUpperCase()} Brochure (PDF)`}
                        >
                          <Download size={12} />
                          <span>PDF</span>
                        </a>
                      )}

                      {/* Top-Right: External Link Indicator */}
                      {targetUrl && (
                        <div
                          className="absolute top-2.5 right-2.5 z-10 rounded-md bg-surface/90 backdrop-blur-xs border border-border p-1.5 text-muted group-hover:text-primary group-hover:border-primary/40 transition shadow-xs"
                          title={`Opens ${brand.name.toUpperCase()} website in new tab`}
                        >
                          <ExternalLink size={13} />
                        </div>
                      )}

                      {brand.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={brand.image}
                          alt={brand.name}
                          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-muted/60">
                          <Award size={44} className="mb-1 text-muted/40" />
                          <span className="text-xs font-semibold uppercase">{brand.name}</span>
                        </div>
                      )}
                    </div>

                    {/* CARD BODY */}
                    <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-center">
                      <h3 className="font-bold text-foreground text-sm uppercase tracking-wide group-hover:text-primary transition line-clamp-1">
                        {brand.name}
                      </h3>
                      <p className="text-xs text-muted line-clamp-2 mt-1 leading-relaxed">
                        {brand.description || "Official certified brand partner."}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* BRAND DETAIL MODAL (For brands without a direct external URL or for quick preview) */}
      {activeBrandModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-border bg-surface shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-border px-5 py-4 bg-surface-elevated">
              <h2 className="text-base font-bold text-foreground">Brand Details</h2>
              <button
                type="button"
                onClick={() => setActiveBrandModal(null)}
                className="text-muted hover:text-foreground transition p-1"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-center p-6 bg-surface-elevated rounded-xl border border-border">
                {activeBrandModal.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeBrandModal.image}
                    alt={activeBrandModal.name}
                    className="max-h-24 max-w-full object-contain"
                  />
                ) : (
                  <Award size={48} className="text-muted/40" />
                )}
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground">{activeBrandModal.name}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed whitespace-pre-wrap">
                  {activeBrandModal.description || "No additional description available."}
                </p>
              </div>

              {activeBrandModal.pdf && (
                <div className="pt-2">
                  <a
                    href={activeBrandModal.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover transition"
                  >
                    <FileText size={16} />
                    <span>Download Catalog (PDF)</span>
                    <ExternalLink size={14} className="ml-1" />
                  </a>
                </div>
              )}

              <div className="pt-3 border-t border-border flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveBrandModal(null)}
                  className="rounded-lg border border-border bg-surface-elevated px-4 py-2 text-xs font-medium text-foreground hover:bg-surface-elevated/80 transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
