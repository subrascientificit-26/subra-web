"use client";

import { useEffect, useState } from "react";

interface Enquiry {
  id: string;
  fullName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  productCategory: string;
  title: string;
  message: string;
  date: string;
}

export default function AdminEnquiryPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/enquiry")
      .then((res) => res.json())
      .then((data) => {
        setEnquiries(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Enquiries</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3 text-left">Enquiry ID</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Company</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Phone</th>
                <th className="p-3 text-left">Product</th>
                <th className="p-3 text-left">Date</th>
              </tr>
            </thead>

            <tbody>
              {enquiries.map((item) => (
                <tr key={item.id} className="border-t">
                  <td className="p-3">{item.id}</td>
                  <td className="p-3">{item.fullName}</td>
                  <td className="p-3">{item.companyName}</td>
                  <td className="p-3">{item.email}</td>
                  <td className="p-3">{item.phoneNumber}</td>
                  <td className="p-3">{item.productCategory}</td>
                  <td className="p-3">{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}