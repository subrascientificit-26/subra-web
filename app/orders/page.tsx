import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "My Orders - Patient Catalogue",
  description: "View and track your orders"
};

export default function MyOrdersPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow bg-slate-950 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-6">My Orders</h1>
          <div className="border border-blue-500/30 rounded-lg p-8 text-center">
            <p className="text-gray-400 mb-4">You don't have any orders yet</p>
            <Link href="/products" className="text-blue-400 hover:text-blue-300">Start Shopping</Link>
          </div>
          <Link href="/" className="text-blue-400 hover:text-blue-300 mt-6 inline-block">← Back to Home</Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
