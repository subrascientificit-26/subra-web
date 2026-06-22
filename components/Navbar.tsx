"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  ShoppingCart,
  Search,
  LogOut,
  Menu,
  X,
  Home,
  ChevronDown,
  LogIn,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ROUTES, buildSearchUrl } from "@/lib/routes";
import { PAGE_CONTAINER_CLASS } from "@/lib/layout";
import { useSidebarItems } from "@/lib/hooks/useSidebarItems";
import type { SidebarNavItem } from "@/components/ui/DynamicNav";
import ProfileDropdown from "@/components/ProfileDropdown";
import SiteBranding from "@/components/SiteBranding";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchScope, setSearchScope] = useState("all");

  const { items: navItems } = useSidebarItems("navbar", []);

  useEffect(() => {
    fetch("/api/auth/me", { credentials: "include" })
      .then((res) => setIsLoggedIn(res.ok))
      .catch(() => setIsLoggedIn(false));
  }, []);

  const handleSearch = () => {
    router.push(buildSearchUrl(searchQuery, searchScope));
    setIsOpen(false);
  };

  const handleAuthAction = async () => {
    if (isLoggedIn) {
      try {
        await fetch("/api/auth/logout", {
          method: "POST",
          credentials: "include",
        });
      } catch {
        // Continue clearing client state
      }

      localStorage.removeItem("token");
      sessionStorage.removeItem("token");
      setIsLoggedIn(false);
      router.push(ROUTES.home);
    } else {
      router.push(ROUTES.login);
    }
  };

  const renderMobileLinks = (items: SidebarNavItem[]) =>
    items.flatMap((item) =>
      item.children && item.children.length > 0
        ? item.children
        : [item]
    );

  const isActiveLink = (href: string) => {
    if (!pathname) return false;
    if (href === ROUTES.home) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinkClass = (href: string) =>
    isActiveLink(href)
      ? "text-blue-400 font-semibold"
      : "hover:text-blue-400 transition";

  return (
    <nav className="bg-surface text-foreground border-b border-border w-full">
      <div className={PAGE_CONTAINER_CLASS}>
        <div className="flex items-center justify-between py-4 gap-4">
          <SiteBranding href={ROUTES.home} />

          <div className="hidden lg:flex items-center flex-1 max-w-3xl mx-4 gap-3">
            <div className="flex items-center flex-1 bg-surface-elevated border border-border rounded-md overflow-hidden h-11">
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onKeyDown={(event) => event.key === "Enter" && handleSearch()}
                placeholder="Search for products, CAS No., specification..."
                className="flex-1 px-4 h-full bg-surface-elevated text-foreground placeholder:text-muted text-sm focus:outline-none"
              />

                <select
                value={searchScope}
                onChange={(event) => setSearchScope(event.target.value)}
                className="bg-surface text-muted px-3 h-full text-sm border-l border-border outline-none"
              >
                <option value="all">All</option>
                <option value="products">Products</option>
                <option value="categories">Categories</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleSearch}
              className="bg-[#0B5ED7] hover:bg-[#0A53BE] text-white h-11 px-5 rounded-md transition flex items-center justify-center gap-2 whitespace-nowrap text-sm"
            >
              <Search size={18} />
              Search
            </button>
          </div>

          <div className="hidden md:flex items-center gap-4 lg:gap-6 flex-shrink-0">
            <ThemeToggle />
            <ProfileDropdown />

            <Link
              href={ROUTES.orders}
              className="flex flex-col items-center hover:text-blue-400 transition"
            >
              <ShoppingCart size={18} />
              <span className="text-[10px] lg:text-xs">My Orders</span>
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden border-t border-border pt-4 pb-4">
            <div className="flex flex-col gap-3">
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onKeyDown={(event) => event.key === "Enter" && handleSearch()}
                placeholder="Search products..."
                className="w-full px-4 py-3 rounded-md bg-surface-elevated border border-border text-sm text-foreground focus:outline-none"
              />

              <div className="flex gap-2">
                <select
                  value={searchScope}
                  onChange={(event) => setSearchScope(event.target.value)}
                  className="bg-surface-elevated border border-border rounded-md px-3 py-3 text-sm w-28 outline-none text-foreground"
                >
                  <option value="all">All</option>
                  <option value="products">Products</option>
                  <option value="categories">Categories</option>
                </select>

                <button
                  type="button"
                  onClick={handleSearch}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-md py-3 text-sm flex items-center justify-center gap-2"
                >
                  <Search size={16} />
                  Search
                </button>
              </div>

              <div className="border-t border-border pt-4 mt-2">
                <div className="flex items-center justify-between px-4 py-2 mb-2">
                  <span className="text-sm text-muted">Theme</span>
                  <ThemeToggle />
                </div>

                <div className="flex flex-col gap-1">
                  {renderMobileLinks(navItems).map((link) => (
                    <Link
                      key={`${link.id}-${link.href}`}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                    >
                      <div
                        className={`px-4 py-3 text-sm rounded transition ${
                          isActiveLink(link.href)
                            ? "bg-blue-600/20 text-blue-400 font-semibold"
                            : "hover:bg-surface-elevated"
                        }`}
                      >
                        {link.label}
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="border-t border-border pt-4 mt-4">
                  <button
                    type="button"
                    onClick={handleAuthAction}
                    className="w-full bg-[#0B5ED7] hover:bg-[#0A53BE] text-white py-3 text-sm rounded-md font-medium flex items-center justify-center gap-2 transition"
                  >
                    {isLoggedIn ? (
                      <>
                        <LogOut size={16} />
                        Logout
                      </>
                    ) : (
                      <>
                        <LogIn size={16} />
                        Login
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="hidden md:block border-t border-border">
      <div className={PAGE_CONTAINER_CLASS}>
          <div className="flex items-center justify-between gap-4 py-3 flex-wrap">
            <div className="flex items-center space-x-1 flex-wrap flex-1 min-w-0">
              <Link href={ROUTES.home}>
                <button
                  type="button"
                  className="bg-blue-600 hover:bg-blue-700 text-white p-2 lg:p-3 rounded transition"
                >
                  <Home size={18} />
                </button>
              </Link>

              {navItems.map((item) =>
                item.children && item.children.length > 0 ? (
                  <div key={item.id} className="relative group">
                    <button
                      type="button"
                      className={`px-2 lg:px-4 py-2 text-xs lg:text-sm transition flex items-center gap-1 whitespace-nowrap ${
                        item.children.some((child) => isActiveLink(child.href))
                          ? "text-blue-400 font-semibold"
                          : "hover:text-blue-400"
                      }`}
                    >
                      {item.label}
                      <ChevronDown size={14} />
                    </button>

                    <div className="absolute left-0 top-full w-52 bg-surface border border-border rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                      {item.children.map((child: SidebarNavItem) => (
                        <Link key={child.id} href={child.href}>
                          <div
                            className={`px-4 py-3 text-sm ${
                              isActiveLink(child.href)
                                ? "bg-blue-600 text-white font-semibold"
                                : "hover:bg-blue-600 hover:text-white"
                            }`}
                          >
                            {child.label}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`px-2 lg:px-4 py-2 text-xs lg:text-sm whitespace-nowrap ${navLinkClass(item.href)}`}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>

            <div className="flex-shrink-0">
              <button
                type="button"
                onClick={handleAuthAction}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 lg:px-5 py-2 text-xs lg:text-sm rounded-md font-medium transition flex items-center gap-2"
              >
                {isLoggedIn ? (
                  <>
                    <LogOut size={16} />
                    Logout
                  </>
                ) : (
                  <>
                    <LogIn size={16} />
                    Login
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
