import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnquiryForm from "@/components/EnquiryForm";
import GetInTouch from "@/components/GetInTouch";
import Link from "next/link";
import { Home } from "lucide-react";

export const metadata = {
  title: "Enquiry - Patient Catalogue",
  description:
    "Send us your enquiries and requirements. Our team will get back to you shortly.",
};

export default function EnquiryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#020817] text-white overflow-hidden">
      <Navbar />

      {/* Background Effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_30%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <main className="flex-grow px-2 md:px-4 lg:px-15 py-8">
        <div className="max-w-[95%] 2xl:max-w-[1800px] mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm mb-6 text-slate-400">
            <Link
              href="/"
              className="flex items-center gap-1 hover:text-blue-400 transition"
            >
              <Home size={14} />
              Home
            </Link>

            <span className="text-slate-600">›</span>

            <span className="text-blue-400">Enquiry</span>
          </div>

          {/* Page Header */}
          <div className="mb-5">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
              Enquiry
            </h1>

            <p className="text-slate-400 text-base md:text-lg max-w-2xl">
              Send us your requirements and our team will get back to you
              shortly.
            </p>
          </div>

          {/* Main Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
            {/* Left Side */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-blue-900/40 bg-[#061226]/90 backdrop-blur-xl shadow-[0_0_40px_rgba(37,99,235,0.08)] p-6 md:p-8">
                <EnquiryForm />
              </div>
            </div>

            {/* Right Side */}
            <div className="space-y-6">
              <GetInTouch />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}