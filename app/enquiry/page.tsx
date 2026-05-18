import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnquiryForm from "@/components/EnquiryForm";
import GetInTouch from "@/components/GetInTouch";
import Link from "next/link";

export const metadata = {
  title: "Enquiry - SUBRA Catalogue",
  description: "Send us your enquiries and requirements. Our team will get back to you shortly.",
};

export default function EnquiryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <Navbar />

      <div className="flex-grow px-4 md:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm">
              <Link href="/" className="text-blue-400 hover:text-blue-300 transition">
                Home
              </Link>
              <span className="text-gray-500">›</span>
              <span className="text-gray-300">Enquiry</span>
            </div>
          </div>

          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">Enquiry</h1>
            <p className="text-gray-400 text-lg">
              Send us your requirements and our team will get back to you shortly.
            </p>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Form */}
            <div className="lg:col-span-2">
              <EnquiryForm />
            </div>

            {/* Right Column - Contact Info */}
            <div className="lg:col-span-1">
              <GetInTouch />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
