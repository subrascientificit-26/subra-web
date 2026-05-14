// app/login/page.tsx

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Inter, Montserrat } from "next/font/google";
import {
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaFlask,
  FaHeadset,
  FaShieldAlt,
  FaAward,
  FaUserShield,
} from "react-icons/fa";
import { HiOutlineUserGroup } from "react-icons/hi2";

// Main font
const inter = Inter({
  subsets: ["latin"],
});

// Logo font
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["800"],
});

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Login Submit
const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // Important for cookie-based auth
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Login failed");
      return;
    }

    console.log("Login successful:", data);

    // Reliable redirect to home page
    window.location.href = "/";

    // Alternative:
    // router.push("/home");
    // router.refresh();
  } catch (err) {
    console.error("Login error:", err);
    setError("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div
      className={`${inter.className} relative min-h-screen bg-cover bg-center`}
      style={{
        backgroundImage: "url('/Lab-test.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#021126]/85" />

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Content Area */}
        <div className="flex flex-1 flex-col lg:flex-row">
          {/* Left Side */}
          <div className="flex w-full items-center justify-start px-4 py-6 sm:px-6 md:px-10 lg:w-1/2 lg:px-0 lg:pl-16 lg:pr-[15%]">
            <div className="w-full max-w-[650px] text-center text-white lg:text-left">
              {/* Logo */}
              <div className="mb-6">
                <h1
                  className={`${montserrat.className} text-[42px] font-extrabold leading-none tracking-tight text-[#ff2b2b] sm:text-[52px] lg:text-[68px]`}
                >
                  SUBRA
                </h1>

                <p className="mt-1 text-[13px] font-semibold tracking-[0.35em] text-white sm:text-[15px] lg:text-[17px]">
                  CATALOGUE
                </p>

                <p className="mt-2 text-sm tracking-widest text-gray-300">
                  www.subrascientific.com
                </p>
              </div>

              {/* Heading */}
              <h2 className="text-[24px] font-semibold leading-tight sm:text-[30px] lg:text-[40px]">
                Your Trusted Partner in Scientific Solutions
              </h2>

              <div className="mx-auto mt-4 h-[3px] w-14 bg-[#1d8fff] lg:mx-0" />

              {/* Description */}
              <p className="mt-5 max-w-[550px] text-sm leading-7 text-gray-300 lg:text-[15px]">
                Explore our extensive range of high-quality specialty chemicals,
                laboratory reagents, instruments and lab consumables. Quality
                you can trust, service you can rely on.
              </p>

              {/* Features */}
              <div className="mt-8 flex flex-col gap-6 sm:grid sm:grid-cols-3 sm:gap-5">
                {/* Quality */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 flex h-[72px] w-[72px] items-center justify-center rounded-full border border-[#1d8fff]/30 bg-[#0a1d36]/60 shadow-[0_0_25px_rgba(29,143,255,0.15)] backdrop-blur-md">
                    <FaShieldAlt className="text-[28px] text-[#1d8fff]" />
                  </div>

                  <p className="text-[13px] font-medium text-white">
                    Quality Assured
                  </p>

                  <p className="mt-1 max-w-[120px] text-[11px] leading-5 text-gray-400">
                    Premium quality products from trusted manufacturers
                  </p>
                </div>

                {/* Wide Range */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 flex h-[72px] w-[72px] items-center justify-center rounded-full border border-[#1d8fff]/30 bg-[#0a1d36]/60 shadow-[0_0_25px_rgba(29,143,255,0.15)] backdrop-blur-md">
                    <FaFlask className="text-[28px] text-[#1d8fff]" />
                  </div>

                  <p className="text-[13px] font-medium text-white">
                    Wide Range
                  </p>

                  <p className="mt-1 max-w-[120px] text-[11px] leading-5 text-gray-400">
                    Comprehensive catalogue for all laboratory needs
                  </p>
                </div>

                {/* Support */}
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 flex h-[72px] w-[72px] items-center justify-center rounded-full border border-[#1d8fff]/30 bg-[#0a1d36]/60 shadow-[0_0_25px_rgba(29,143,255,0.15)] backdrop-blur-md">
                    <FaHeadset className="text-[28px] text-[#1d8fff]" />
                  </div>

                  <p className="text-[13px] font-medium text-white">
                    Reliable Support
                  </p>

                  <p className="mt-1 max-w-[120px] text-[11px] leading-5 text-gray-400">
                    Dedicated customer support & service
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex w-full items-center justify-center px-4 py-6 lg:w-1/2 lg:px-8">
            <div className="w-full max-w-[440px] rounded-[24px] border border-white/15 bg-white/5 p-5 shadow-[0_0_40px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:p-6">
              {/* User Icon */}
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-[#0f2646]">
                  <FaUser className="text-2xl text-[#2d8cff]" />
                </div>
              </div>

              {/* Title */}
              <h2 className="text-center text-2xl font-medium text-white">
                Welcome Back!
              </h2>

              <p className="mt-2 text-center text-sm text-gray-300">
                Please sign in to access your account
              </p>

              <div className="mx-auto mt-4 h-[3px] w-10 bg-[#1d8fff]" />

              {/* Error Message */}
              <div
                className={`mt-4 overflow-hidden transition-all duration-300 ${error ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
                  }`}
              >
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  ⚠ {error}
                </div>
              </div>

              {/* Login Form */}
              <form onSubmit={handleLogin}>
                {/* Inputs */}
                <div className="mt-5 space-y-3">
                  {/* Email */}
                  <div className="flex h-11 items-center rounded-xl border border-white/15 px-4">
                    <FaUser className="mr-3 text-gray-400" />
                    <input
                      type="email"
                      placeholder="User ID / Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-transparent text-sm text-white placeholder:text-gray-400 outline-none"
                    />
                  </div>

                  {/* Password */}
                  <div className="flex h-11 items-center rounded-xl border border-white/15 px-4">
                    <FaLock className="mr-3 text-gray-400" />

                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full bg-transparent text-sm text-white placeholder:text-gray-400 outline-none"
                    />

                    {showPassword ? (
                      <FaEyeSlash
                        onClick={() => setShowPassword(false)}
                        className="cursor-pointer text-gray-400"
                      />
                    ) : (
                      <FaEye
                        onClick={() => setShowPassword(true)}
                        className="cursor-pointer text-gray-400"
                      />
                    )}
                  </div>
                </div>

                {/* Remember / Forgot */}
                <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <label className="flex items-center gap-2 text-sm text-gray-300">
                    <input type="checkbox" className="accent-blue-500" />
                    Remember me
                  </label>

                  <button
                    type="button"
                    onClick={() => router.push("/forgot")}
                    className="text-sm text-[#2d8cff] hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-4 h-11 w-full rounded-xl bg-gradient-to-b from-[#1f8dff] to-[#005fe0] text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? "LOGGING IN..." : "LOGIN"}
                </button>
              </form>

              {/* Divider */}
              <div className="my-5 flex items-center">
                <div className="h-px flex-1 bg-white/10" />
                <span className="px-4 text-xs text-gray-400">OR</span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* Group Login */}
              <button
                type="button"
                className="flex h-11 w-full items-center justify-center gap-3 rounded-xl border border-white/15 text-sm text-white transition-all duration-300 hover:bg-white/10"
              >
                <HiOutlineUserGroup className="text-lg text-[#2d8cff]" />
                <span>Login with Group / Customer Code</span>
              </button>

              {/* Contact */}
              <p className="mt-5 text-center text-sm text-gray-400">
                New User?{" "}
                <span
                  onClick={() => router.push("/register")}
                  className="cursor-pointer text-[#2d8cff] hover:underline"
                >
                  Contact Administrator
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-white/10 bg-[#03162d]/95 px-4 py-4 text-white lg:px-6">
          <div className="flex flex-col items-center justify-center gap-4 lg:flex-row lg:justify-between">
            {/* Left */}
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3 lg:flex lg:w-auto lg:items-center lg:gap-5">
              {/* Secure */}
              <div className="flex items-center justify-center gap-2 lg:justify-start">
                <FaShieldAlt className="text-base text-[#2d8cff]" />
                <div>
                  <p className="text-xs font-medium">Secure & Safe</p>
                  <p className="text-[10px] text-gray-400">
                    Your data is secure
                  </p>
                </div>
              </div>

              {/* Privacy */}
              <div className="flex items-center justify-center gap-2 lg:justify-start">
                <FaUserShield className="text-base text-[#2d8cff]" />
                <div>
                  <p className="text-xs font-medium">Privacy Protected</p>
                  <p className="text-[10px] text-gray-400">
                    We respect your privacy
                  </p>
                </div>
              </div>

              {/* ISO */}
              <div className="flex items-center justify-center gap-2 lg:justify-start">
                <FaAward className="text-base text-[#2d8cff]" />
                <div>
                  <p className="text-xs font-medium">ISO Certified</p>
                  <p className="text-[10px] text-gray-400">
                    Quality management
                  </p>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="flex flex-col items-center text-[11px] text-gray-400 lg:flex-row lg:gap-4">
              <p>© 2024 SUBRA CATALOGUE</p>
              <div className="hidden h-4 w-px bg-white/10 lg:block" />
              <p>Powered by SUBRA SCIENTIFIC</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}