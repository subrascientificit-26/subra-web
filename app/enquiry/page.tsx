import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Enquiry - SUBRA Catalogue",
  description: "Send us your enquiries"
};

export default function EnquiryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow bg-slate-950 text-white py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-6">Send us an Enquiry</h1>
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input type="text" className="w-full px-4 py-2 rounded bg-slate-800 border border-blue-500/30 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input type="email" className="w-full px-4 py-2 rounded bg-slate-800 border border-blue-500/30 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Subject</label>
              <input type="text" className="w-full px-4 py-2 rounded bg-slate-800 border border-blue-500/30 focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea rows={5} className="w-full px-4 py-2 rounded bg-slate-800 border border-blue-500/30 focus:outline-none focus:border-blue-500"></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded font-semibold transition">
              Send Enquiry
            </button>
          </form>
          <Link href="/" className="text-blue-400 hover:text-blue-300 mt-6 inline-block">← Back to Home</Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
