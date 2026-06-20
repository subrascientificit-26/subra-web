"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  X,
  Home,
  Package,
  Mail,
  Users,
  PanelLeft,
  ChevronRight,
  ChevronDown,
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { isAdminNavActive } from "@/lib/admin/navActive";
import { useSidebarItems } from "@/lib/hooks/useSidebarItems";
import type { SidebarNavItem } from "@/components/ui/DynamicNav";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (value: boolean) => void;
}

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  dashboard: LayoutDashboard,
  home: Home,
  products: Package,
  users: Users,
  enquiries: Mail,
  sidebar: PanelLeft,
  package: Package,
  mail: Mail,
};

function getIcon(label: string, href: string) {
  const key = `${label} ${href}`.toLowerCase();
  if (key.includes("user")) return Users;
  if (key.includes("product")) return Package;
  if (key.includes("enquir")) return Mail;
  if (key.includes("sidebar") || key.includes("menu")) return PanelLeft;
  if (key.includes("dashboard")) return LayoutDashboard;
  return Package;
}

const DEFAULT_ADMIN_MENU: SidebarNavItem[] = [
  {
    id: 1,
    label: "Products Management",
    href: ROUTES.admin.products,
    children: [
      { id: 11, label: "All Products", href: ROUTES.admin.products },
      { id: 12, label: "Add Product", href: ROUTES.admin.productCreate },
      { id: 13, label: "Categories", href: ROUTES.admin.categories },
      { id: 14, label: "Sub Categories", href: ROUTES.admin.subcategories },
    ],
  },
  {
    id: 2,
    label: "User Management",
    href: ROUTES.admin.users,
    children: [
      { id: 21, label: "All Users", href: ROUTES.admin.users },
    ],
  },
  { id: 3, label: "Enquiries", href: ROUTES.admin.enquiry },
  { id: 4, label: "Sidebar Menu", href: ROUTES.admin.sidebar },
];

export default function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const { items: menuItems } = useSidebarItems("admin", DEFAULT_ADMIN_MENU);

  useEffect(() => {
    const activeParent = menuItems.find(
      (item) =>
        item.children?.some((child) => isAdminNavActive(pathname, child.href)) ||
        (item.href && isAdminNavActive(pathname, item.href))
    );
    if (activeParent?.label) {
      setOpenMenu(activeParent.label);
    }
  }, [pathname, menuItems]);

  const handleLogout = async () => {
    try {
      localStorage.removeItem("token");
      sessionStorage.removeItem("token");
      await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      window.location.href = ROUTES.login;
    }
  };

  return (
    <aside
      className={`fixed top-0 left-0 z-50 h-screen w-[250px] bg-[#020b1c] border-r border-[#11213b] transition-all duration-300 flex flex-col overflow-hidden ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"} `}
    >
      <button
        type="button"
        onClick={() => setSidebarOpen(false)}
        className="lg:hidden absolute top-4 right-4 w-[34px] h-[34px] rounded-lg bg-[#07152b] border border-[#17345f] flex items-center justify-center"
      >
        <X size={16} />
      </button>

      <div className="sticky top-0 z-20 bg-[#020b1c] border-b border-[#11213b] px-4 py-5 shrink-0">
        <Link href={ROUTES.admin.dashboard}>
          <h1 className="text-[40px] font-black text-[#ff2d2d] leading-[38px]">Patient</h1>
          <h2 className="text-[18px] tracking-[5px] font-semibold">CATALOGUE</h2>
        </Link>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto py-3 scrollbar-none">
        <ul className="space-y-1 text-[14px] px-2">
          <li>
            <Link
              href={ROUTES.admin.dashboard}
              className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-300 ${pathname === ROUTES.admin.dashboard ? "bg-[#0b5cff] text-white" : "hover:bg-[#07152b]"}`}
            >
              <div className="flex items-center gap-4">
                <Home size={15} className={pathname === ROUTES.admin.dashboard ? "text-white" : "text-[#d7dfeb]"} />
                <span className="font-medium">Dashboard</span>
              </div>
            </Link>
          </li>

          {menuItems.map((item) => {
            const Icon = getIcon(item.label, item.href);
            const hasSubmenu = item.children && item.children.length > 0;
            const itemActive = item.href ? isAdminNavActive(pathname, item.href) : false;
            const submenuActive = hasSubmenu
              ? item.children!.some((subItem) => isAdminNavActive(pathname, subItem.href))
              : false;
            const isOpen = openMenu === item.label || submenuActive;

            return (
              <li key={item.id}>
                {hasSubmenu ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                      className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-300 ${submenuActive ? "bg-[#07152b]" : "hover:bg-[#07152b]"}`}
                    >
                      <div className="flex items-center gap-4">
                        <Icon size={15} className={submenuActive ? "text-white" : "text-[#d7dfeb]"} />
                        <span className={`${submenuActive ? "text-white" : "text-[#d7dfeb]"} text-[14px]`}>
                          {item.label}
                        </span>
                      </div>
                      {isOpen ? (
                        <ChevronDown size={14} className="text-[#8ca0bd]" />
                      ) : (
                        <ChevronRight size={14} className="text-[#8ca0bd]" />
                      )}
                    </button>

                    {isOpen && (
                      <ul className="mt-1 ml-7 space-y-1">
                        {item.children?.map((subItem) => {
                          const active = isAdminNavActive(pathname, subItem.href);
                          return (
                            <li key={subItem.id}>
                              <Link
                                href={subItem.href}
                                className={`block w-full px-3 py-2 rounded-lg text-[13px] transition-all ${
                                  active
                                    ? "bg-[#0b5cff] text-white"
                                    : "text-[#9fb0c7] hover:bg-[#07152b] hover:text-white"
                                }`}
                              >
                                {subItem.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-300 group ${itemActive ? "bg-[#0b5cff]" : "hover:bg-[#07152b]"}`}
                  >
                    <div className="flex items-center gap-4">
                      <Icon size={15} className={itemActive ? "text-white" : "text-[#d7dfeb]"} />
                      <span className={`${itemActive ? "text-white" : "text-[#d7dfeb]"} text-[14px]`}>
                        {item.label}
                      </span>
                    </div>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="sticky bottom-0 bg-[#020b1c] border-t border-[#11213b] p-3 shrink-0">
        <button
          type="button"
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
