"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import {
  X,
  Home,
  Users,
  Package,
  ShoppingCart,
  Mail,
  FileText,
  Folder,
  Building2,
  Boxes,
  ImageIcon,
  BarChart3,
  Settings,
  History,
  ChevronRight,
  ChevronDown,
  LogOut,
} from "lucide-react";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (value: boolean) => void;
}

interface SubMenuItem {
  title: string;
  href: string;
}

interface MenuItem {
  title: string;
  icon: any;
  href?: string;
  submenu?: SubMenuItem[];
}

export default function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const router = useRouter();
  
  const menuItems: MenuItem[] = [
    {
      title: "Users Management",
      icon: Users,
      submenu: [
        {
          title: "All Users",
          href: "/admin/users",
        },
        {
          title: "Add User",
          href: "/admin/users/create",
        },
        {
          title: "User Roles",
          href: "/admin/users/roles",
        },
      ],
    },

    {
      title: "Products Management",
      icon: Package,
      submenu: [
        {
          title: "All Products",
          href: "/admin/products",
        },
        {
          title: "Add Product",
          href: "/admin/products/create",
        },
        {
          title: "Categories",
          href: "/admin/categories",
        },
        {
          title: "Sub Categories",
          href: "/admin/subcategories",
        },
      ],
    },

    {
      title: "Orders Management",
      icon: ShoppingCart,
      submenu: [
        {
          title: "All Orders",
          href: "/admin/orders",
        },
        {
          title: "Pending Orders",
          href: "/admin/orders/pending",
        },
        {
          title: "Completed Orders",
          href: "/admin/orders/completed",
        },
      ],
    },

    {
      title: "Enquiries",
      icon: Mail,
      href: "/admin/enquiries",
    },

    {
      title: "Quotes Management",
      icon: FileText,
      href: "/admin/quotes",
    },

    {
      title: "Categories",
      icon: Folder,
      href: "/admin/categories",
    },

    {
      title: "Manufacturers",
      icon: Building2,
      href: "/admin/manufacturers",
    },

    {
      title: "Inventory",
      icon: Boxes,
      href: "/admin/inventory",
    },

    {
      title: "Banners Management",
      icon: ImageIcon,
      href: "/admin/banners",
    },

    {
      title: "Reports & Analytics",
      icon: BarChart3,
      submenu: [
        {
          title: "Sales Reports",
          href: "/admin/reports/sales",
        },
        {
          title: "Revenue Reports",
          href: "/admin/reports/revenue",
        },
        {
          title: "Customer Reports",
          href: "/admin/reports/customers",
        },
      ],
    },

    {
      title: "Settings",
      icon: Settings,
      submenu: [
        {
          title: "General Settings",
          href: "/admin/settings/general",
        },
        {
          title: "Security Settings",
          href: "/admin/settings/security",
        },
      ],
    },

    {
      title: "Activity Logs",
      icon: History,
      href: "/admin/activity-logs",
    },
  ];

  const toggleMenu = (title: string) => {
    if (openMenu === title) {
      setOpenMenu(null);
    } else {
      setOpenMenu(title);
    }
  };

  const handleLogout = async () => {
    try {
      localStorage.removeItem("token");
      sessionStorage.removeItem("token");
      localStorage.removeItem("rememberedEmail");
      localStorage.removeItem("rememberMe");

      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      window.location.href = "/login";
    } catch (error) {
      console.error("Logout error:", error);
      window.location.href = "/login";
    }
  };

  // Helper function to handle intelligent link highlighting configuration
  const checkActiveLink = (targetHref: string) => {
    if (!pathname) return false;
    
    // If target ends with /products, /users, or /orders, don't let sub-routes highlight it
    if (
      targetHref === "/admin/products" || 
      targetHref === "/admin/users" || 
      targetHref === "/admin/orders"
    ) {
      // It stays active only on exact match or dynamic view/edit sub-paths
      return pathname === targetHref || pathname.startsWith(`${targetHref}/edit`) || pathname.startsWith(`${targetHref}/view`);
    }

    // Standard routing catch-all logic
    return pathname === targetHref || pathname.startsWith(targetHref + "/");
  };

  return (
    <aside
      className={`fixed top-0 left-0 z-50 h-screen w-[250px] bg-[#020b1c] border-r border-[#11213b] transition-all duration-300 flex flex-col overflow-hidden ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"} `}
    >
      {/* MOBILE CLOSE BUTTON */}
      <button
        onClick={() => setSidebarOpen(false)}
        className="lg:hidden absolute top-4 right-4 w-[34px] h-[34px] rounded-lg bg-[#07152b] border border-[#17345f] flex items-center justify-center"
      >
        <X size={16} />
      </button>

      {/* LOGO */}
      <div className="sticky top-0 z-20 bg-[#020b1c] border-b border-[#11213b] px-4 py-5 shrink-0">
        <h1 className="text-[40px] font-black text-[#ff2d2d] leading-[38px]">
          Patient
        </h1>
        <h2 className="text-[18px] tracking-[5px] font-semibold">CATALOGUE</h2>
      </div>

      {/* MENU */}
      <div className="flex-1 min-h-0 overflow-y-auto py-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <ul className="space-y-1 text-[14px] px-2">
          {/* DASHBOARD */}
          <li>
            <Link
              href="/admin/dashboard"
              className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-300 ${pathname === "/admin/dashboard" ? "bg-[#0b5cff] text-white" : "hover:bg-[#07152b]"}`}
            >
              <div className="flex items-center gap-4">
                <Home
                  size={15}
                  className={`${pathname === "/admin/dashboard" ? "text-white" : "text-[#d7dfeb]"}`}
                />
                <span className="font-medium">Dashboard</span>
              </div>
            </Link>
          </li>

          {/* MENU ITEMS */}
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const hasSubmenu = item.submenu && item.submenu.length > 0;
            const itemActive = item.href ? checkActiveLink(item.href) : false;
            
            const submenuActive = hasSubmenu
              ? item.submenu!.some((subItem) => checkActiveLink(subItem.href))
              : false;
              
            const isOpen = openMenu === item.title || submenuActive;

            return (
              <li key={index}>
                {/* WITH SUBMENU */}
                {hasSubmenu ? (
                  <>
                    <button
                      onClick={() => toggleMenu(item.title)}
                      className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-300 group ${submenuActive ? "bg-[#07152b]" : "hover:bg-[#07152b]"}`}
                    >
                      <div className="flex items-center gap-4">
                        <Icon
                          size={15}
                          className={`${submenuActive ? "text-white" : "text-[#d7dfeb]"}`}
                        />
                        <span className={`${submenuActive ? "text-white" : "text-[#d7dfeb]"} text-[14px]`}>
                          {item.title}
                        </span>
                      </div>

                      {isOpen ? (
                        <ChevronDown size={14} className="text-[#8ca0bd]" />
                      ) : (
                        <ChevronRight size={14} className="text-[#8ca0bd]" />
                      )}
                    </button>

                    {/* SUBMENU PANEL */}
                    {isOpen && (
                      <ul className="mt-1 ml-7 space-y-1">
                        {item.submenu?.map((subItem, subIndex) => {
                          const active = checkActiveLink(subItem.href);
                          return (
                            <li key={subIndex}>
                              <Link
                                href={subItem.href}
                                className={`block w-full px-3 py-2 rounded-lg text-[13px] transition-all ${
                                  active
                                    ? "bg-[#0b5cff] text-white"
                                    : "text-[#9fb0c7] hover:bg-[#07152b] hover:text-white"
                                }`}
                              >
                                {subItem.title}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </>
                ) : (
                  /* WITHOUT SUBMENU */
                  <Link
                    href={item.href || "#"}
                    className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-300 group ${itemActive ? "bg-[#0b5cff]" : "hover:bg-[#07152b]"}`}
                  >
                    <div className="flex items-center gap-4">
                      <Icon
                        size={15}
                        className={`${itemActive ? "text-white" : "text-[#d7dfeb]"}`}
                      />
                      <span className={`${itemActive ? "text-white" : "text-[#d7dfeb]"} text-[14px]`}>
                        {item.title}
                      </span>
                    </div>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* LOGOUT */}
      <div className="sticky bottom-0 bg-[#020b1c] border-t border-[#11213b] p-3 shrink-0">
        <button
          onClick={handleLogout}
          className="text-[#ff2d2d] text-[14px] flex items-center gap-3 hover:bg-[#07152b] px-3 py-3 rounded-xl w-full transition-all"
        >
          <LogOut size={15} />
          Logout
        </button>
      </div>
    </aside>
  );
}