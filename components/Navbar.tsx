'use client';

import Link from 'next/link';
import {
    ShoppingCart,
    Search,
    LogOut,
    Menu,
    X,
    Home,
    ChevronDown,
} from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-slate-900 text-white w-full">
            <div className="max-w-[98%] mx-auto px-2 sm:px-3 lg:px-4">
                <div className="flex items-center justify-between py-4 gap-4">
                    <div className="flex flex-col leading-none flex-shrink-0">
                        <div className="text-xl sm:text-2xl md:text-3xl font-bold text-red-500">
                            SUBRA
                        </div>

                        <span className="text-[10px] sm:text-xs md:text-sm tracking-wide">
                            CATALOGUE
                        </span>
                    </div>

                    <div className="hidden lg:flex items-center flex-1 max-w-3xl mx-4 gap-3">
                        <div className="flex items-center flex-1 bg-black border border-gray-600 rounded-md overflow-hidden h-11">
                            <input
                                type="text"
                                placeholder="Search for products, CAS No., specification..."
                                className="flex-1 px-4 h-full bg-black text-white placeholder:text-gray-400 text-sm focus:outline-none"
                            />

                            <select className="bg-slate-800 text-gray-300 px-3 h-full text-sm border-l border-gray-600 outline-none">
                                <option>All</option>
                                <option>Products</option>
                                <option>Categories</option>
                            </select>
                        </div>

                        <button className="bg-[#0B5ED7] hover:bg-[#0A53BE] h-11 px-5 rounded-md transition flex items-center justify-center gap-2 whitespace-nowrap text-sm">
                            <Search size={18} />
                            Search
                        </button>
                    </div>

                    <div className="hidden md:flex items-center gap-4 lg:gap-6 flex-shrink-0">
                        <div className="flex flex-col items-center cursor-pointer hover:text-blue-400 transition">
                            <span className="text-[10px] lg:text-xs">
                                Welcome,
                            </span>

                            <span className="text-xs lg:text-sm font-medium">
                                Demo User
                            </span>
                        </div>

                        <div className="flex flex-col items-center cursor-pointer hover:text-blue-400 transition">
                            <ShoppingCart size={18} />

                            <span className="text-[10px] lg:text-xs">
                                ₹ 12,450.00
                            </span>
                        </div>
                    </div>

                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)}>
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {isOpen && (
                    <div className="lg:hidden border-t border-slate-700 pt-4 pb-4">
                        <div className="flex flex-col gap-3">
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="w-full px-4 py-3 rounded-md bg-black border border-gray-700 text-sm focus:outline-none"
                            />

                            <div className="flex gap-2">
                                <select className="bg-slate-800 border border-gray-700 rounded-md px-3 py-3 text-sm w-28 outline-none">
                                    <option>All</option>
                                    <option>Products</option>
                                    <option>Categories</option>
                                </select>

                                <button className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-md py-3 text-sm flex items-center justify-center gap-2">
                                    <Search size={16} />
                                    Search
                                </button>
                            </div>

                            <div className="border-t border-slate-700 pt-4 mt-2">
                                <div className="flex flex-col gap-1">
                                    <Link href="/">
                                        <div className="px-4 py-3 text-sm rounded hover:bg-slate-800 transition">
                                            Home
                                        </div>
                                    </Link>

                                    <Link href="/applications">
                                        <div className="px-4 py-3 text-sm rounded hover:bg-slate-800 transition">
                                            Applications
                                        </div>
                                    </Link>

                                    <Link href="/products">
                                        <div className="px-4 py-3 text-sm rounded hover:bg-slate-800 transition">
                                            Products
                                        </div>
                                    </Link>

                                    <Link href="/custom-products">
                                        <div className="px-4 py-3 text-sm rounded hover:bg-slate-800 transition">
                                            Custom Products
                                        </div>
                                    </Link>

                                    <Link href="/a-z-products">
                                        <div className="px-4 py-3 text-sm rounded hover:bg-slate-800 transition">
                                            A-Z Products
                                        </div>
                                    </Link>

                                    <Link href="/enquiry">
                                        <div className="px-4 py-3 text-sm rounded hover:bg-slate-800 transition">
                                            Enquiry
                                        </div>
                                    </Link>
                                </div>

                                <div className="border-t border-slate-700 pt-4 mt-4">
                                    <div className="px-4 pb-3">
                                        <p className="text-[10px] text-gray-400">
                                            Welcome
                                        </p>

                                        <p className="text-sm font-medium">
                                            Demo User
                                        </p>
                                    </div>

                                    <div className="px-4 pb-4 flex items-center gap-2">
                                        <ShoppingCart size={16} />

                                        <span className="text-sm">
                                            ₹ 12,450.00
                                        </span>
                                    </div>

                                    <button className="w-full bg-[#0B5ED7] hover:bg-[#0A53BE] py-3 text-sm rounded-md font-medium flex items-center justify-center gap-2 transition">
                                        <LogOut size={16} />
                                        Logout
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="hidden md:block border-t border-slate-700">
                <div className="max-w-[98%] mx-auto px-2 sm:px-3 lg:px-4">
                    <div className="flex items-center justify-between gap-4 py-3 flex-wrap">
                        <div className="flex items-center space-x-1 flex-wrap flex-1 min-w-0">
                            <Link href="/">
                                <button className="bg-blue-600 hover:bg-blue-700 p-2 lg:p-3 rounded transition">
                                    <Home size={18} />
                                </button>
                            </Link>

                            <div className="relative group">
                                <button className="px-2 lg:px-4 py-2 text-xs lg:text-sm hover:text-blue-400 transition flex items-center gap-1 whitespace-nowrap">
                                 <Link href="/applications">
                                    Applications
                                </Link> 
                                    <ChevronDown size={14} />
                                </button>

                                <div className="absolute left-0 top-full w-52 bg-slate-800 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                                    <Link href="/applications/category1">
                                        <div className="px-4 py-3 text-sm hover:bg-blue-600 cursor-pointer">
                                            Application Category 1
                                        </div>
                                    </Link>

                                    <Link href="/applications/category2">
                                        <div className="px-4 py-3 text-sm hover:bg-blue-600 cursor-pointer">
                                            Application Category 2
                                        </div>
                                    </Link>
                                </div>
                            </div>

                            <div className="relative group">
                                <button className="px-2 lg:px-4 py-2 text-xs lg:text-sm hover:text-blue-400 transition flex items-center gap-1 whitespace-nowrap">
                                    Products
                                    <ChevronDown size={14} />
                                </button>

                                <div className="absolute left-0 top-full w-52 bg-slate-800 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                                    <Link href="/products">
                                        <div className="px-4 py-3 text-sm hover:bg-blue-600 cursor-pointer">
                                            All Products
                                        </div>
                                    </Link>

                                    <Link href="/products/chemicals">
                                        <div className="px-4 py-3 text-sm hover:bg-blue-600 cursor-pointer">
                                            Chemicals
                                        </div>
                                    </Link>

                                    <Link href="/products/reagents">
                                        <div className="px-4 py-3 text-sm hover:bg-blue-600 cursor-pointer">
                                            Reagents
                                        </div>
                                    </Link>
                                </div>
                            </div>

                            <Link href="/custom-products">
                                <button className="px-2 lg:px-4 py-2 text-xs lg:text-sm hover:text-blue-400 transition whitespace-nowrap">
                                    Custom Products
                                </button>
                            </Link>

                            <Link href="/a-z-products">
                                <button className="px-2 lg:px-4 py-2 text-xs lg:text-sm hover:text-blue-400 transition whitespace-nowrap">
                                    A-Z Products
                                </button>
                            </Link>

                            <Link href="/enquiry">
                                <button className="px-2 lg:px-4 py-2 text-xs lg:text-sm hover:text-blue-400 transition whitespace-nowrap">
                                    Enquiry
                                </button>
                            </Link>
                        </div>

                        <div className="flex-shrink-0">
                            <button className="bg-blue-600 hover:bg-blue-700 px-3 lg:px-5 py-2 text-xs lg:text-sm rounded-md font-medium transition flex items-center gap-2">
                                <LogOut size={16} />
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}