"use client";

import { useEffect, useState } from "react";
import type { SidebarNavItem } from "@/components/ui/DynamicNav";

export type SidebarSectionName =
  | "navbar"
  | "footer"
  | "footer_service"
  | "products_sidebar"
  | "admin";

export function useSidebarItems(
  section: SidebarSectionName,
  fallback: SidebarNavItem[] = []
) {
  const [items, setItems] = useState<SidebarNavItem[]>(fallback);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    fetch(`/api/sidebar?section=${section}&tree=true`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        setItems(Array.isArray(data) && data.length > 0 ? data : fallback);
      })
      .catch(() => {
        if (active) setItems(fallback);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [section, fallback]);

  return { items, loading };
}
