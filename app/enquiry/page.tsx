import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnquiryForm from "@/components/EnquiryForm";
import GetInTouch from "@/components/GetInTouch";
import Link from "next/link";
import { Home } from "lucide-react";

export const metadata = {
  title: "Enquiry - SUBRA Catalogue",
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
                {/* <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-4l-4 4v-4z"
                      />
                    </svg>
                  </div>

            
                </div> */}

                <EnquiryForm />
              </div>
            </div>

            {/* Right Side */}
            <div className="space-y-6">
              {/* <div className="rounded-2xl border border-blue-900/40 bg-[#061226]/90 backdrop-blur-xl shadow-[0_0_40px_rgba(37,99,235,0.08)] overflow-hidden"> */}
                <GetInTouch />
              {/* </div> */}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}