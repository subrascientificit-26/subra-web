"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { TableColumn } from "react-data-table-component";
import AdminListLayout from "@/components/admin/AdminListLayout";
import AdminTableSection from "@/components/admin/AdminTableSection";
import AdminCrudLayout from "@/components/admin/AdminCrudLayout";
import { ToastContainer } from "@/components/Toast";
import { useToast } from "@/lib/useToast";
import { ROUTES } from "@/lib/routes";

interface Enquiry {
  id: string;
  fullName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  productCategory: string | null;
  productId: number | null;
  title: string;
  message: string;
  date: string;
}

export default function AdminEnquiryPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const { toasts, removeToast, showError } = useToast();

  useEffect(() => {
    fetch("/api/enquiry")
      .then((res) => res.json())
      .then((data) => {
        setEnquiries(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => {
        showError("Failed to load enquiries");
        setLoading(false);
      });
  }, []);

  const columns: TableColumn<Enquiry>[] = useMemo(
    () => [
      {
        name: "Name",
        grow: 1.5,
        selector: (row) => row.fullName,
        cell: (row) => (
          <span className="font-semibold text-foreground">{row.fullName}</span>
        ),
      },
      { name: "Company", grow: 1.5, selector: (row) => row.companyName },
      {
        name: "Email",
        grow: 2,
        selector: (row) => row.email,
        cell: (row) => (
          <a
            href={`mailto:${row.email}`}
            className="text-[#0b5cff] hover:underline"
          >
            {row.email}
          </a>
        ),
      },
      {
        name: "Phone",
        width: "130px",
        selector: (row) => row.phoneNumber,
        cell: (row) => (
          <a
            href={`tel:${row.phoneNumber}`}
            className="text-[#0b5cff] hover:underline"
          >
            {row.phoneNumber}
          </a>
        ),
      },
      {
        name: "Product",
        grow: 1.5,
        selector: (row) => row.productCategory ?? "",
        cell: (row) => {
          if (!row.productCategory) return "—";

          if (row.productId) {
            return (
              <Link
                href={ROUTES.productDetail(row.productId)}
                className="text-[#0b5cff] hover:underline"
              >
                {row.productCategory}
              </Link>
            );
          }

          return row.productCategory;
        },
      },
      {
        name: "Date",
        width: "120px",
        selector: (row) => row.date,
        cell: (row) =>
          row.date ? new Date(row.date).toLocaleDateString() : "—",
      },
    ],
    []
  );

  return (
    <AdminListLayout>
      <ToastContainer toasts={toasts} onClose={removeToast} />

      <AdminCrudLayout
        title="Enquiries"
        description="View and manage all customer product enquiries."
        fullWidth
      >
        <AdminTableSection
          columns={columns}
          data={enquiries}
          loading={loading}
          fullWidth
          noDataMessage="No enquiries found."
        />
      </AdminCrudLayout>
    </AdminListLayout>
  );
}
