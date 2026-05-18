"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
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

// Main font
const inter = Inter({
  subsets: ["latin"],
});

// Logo font
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["800"],
});

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const validate = () => {
    setError("");

    if (!fullName || !email || !password || !confirmPassword) {
      setError("All fields are required");
      return false;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setError("Enter a valid email address");
      return false;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return false;
    }

    return true;
  };

  const handleRegister = async () => {
    if (!validate()) return;

    try {
      setLoading(true);

      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      alert("Registration successful");
      router.push("/login");
    } catch (err) {
      setError("Server error. Please try again");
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

      {/* MAIN */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="flex flex-1 flex-col lg:flex-row">

          <div className="flex w-full items-center justify-start px-4 py-6 sm:px-6 md:px-10 lg:w-1/2 lg:px-0 lg:pl-16 lg:pr-[15%]">
            <div className="w-full max-w-[650px] text-center text-white lg:text-left">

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

              <h2 className="text-[24px] font-semibold leading-tight sm:text-[30px] lg:text-[40px]">
                Your Trusted Partner in Scientific Solutions
              </h2>

              <div className="mx-auto mt-4 h-[3px] w-14 bg-[#1d8fff] lg:mx-0" />

              <p className="mt-5 max-w-[550px] text-sm leading-7 text-gray-300 lg:text-[15px]">
                Explore our extensive range of high-quality specialty
                chemicals, laboratory reagents, instruments and lab
                consumables.
              </p>

              {/* FEATURES */}
              <div className="mt-8 flex flex-col gap-6 sm:grid sm:grid-cols-3 sm:gap-5">
                {/* QUALITY */}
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

                {/* RANGE */}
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

                {/* SUPPORT */}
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

          <div className="flex w-full items-center justify-center px-4 py-6 lg:w-1/2 lg:px-8">
            <div className="w-full max-w-[440px] rounded-[24px] border border-white/15 bg-white/5 p-5 shadow-[0_0_40px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:p-6">

              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-[#0f2646]">
                  <FaUser className="text-2xl text-[#2d8cff]" />
                </div>
              </div>

              <h2 className="text-center text-2xl font-medium text-white">
                Create Account
              </h2>

              <p className="mt-2 text-center text-sm text-gray-300">
                Register to get started
              </p>

              <div className="mx-auto mt-4 h-[3px] w-10 bg-[#1d8fff]" />

              {error && (
                <div className="mt-4 rounded-lg border border-red-500/50 bg-red-500/20 p-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              <div className="mt-5 space-y-3">

                {/* FULL NAME */}
                <div className="flex h-11 items-center rounded-xl border border-white/15 px-4">
                  <FaUser className="mr-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) =>
                      setFullName(e.target.value)
                    }
                    className="w-full bg-transparent text-sm text-white outline-none placeholder-gray-500"
                  />
                </div>

                {/* EMAIL */}
                <div className="flex h-11 items-center rounded-xl border border-white/15 px-4">
                  <FaUser className="mr-3 text-gray-400" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    className="w-full bg-transparent text-sm text-white outline-none placeholder-gray-500"
                  />
                </div>

                {/* PASSWORD */}
                <div className="flex h-11 items-center rounded-xl border border-white/15 px-4">
                  <FaLock className="mr-3 text-gray-400" />
                  <input
                    type={
                      showPassword ? "text" : "password"
                    }
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    className="w-full bg-transparent text-sm text-white outline-none placeholder-gray-500"
                  />
                  {showPassword ? (
                    <FaEyeSlash
                      onClick={() =>
                        setShowPassword(false)
                      }
                      className="cursor-pointer text-gray-400"
                    />
                  ) : (
                    <FaEye
                      onClick={() =>
                        setShowPassword(true)
                      }
                      className="cursor-pointer text-gray-400"
                    />
                  )}
                </div>

                {/* CONFIRM PASSWORD */}
                <div className="flex h-11 items-center rounded-xl border border-white/15 px-4">
                  <FaLock className="mr-3 text-gray-400" />
                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(
                        e.target.value
                      )
                    }
                    className="w-full bg-transparent text-sm text-white outline-none placeholder-gray-500"
                  />
                  {showConfirmPassword ? (
                    <FaEyeSlash
                      onClick={() =>
                        setShowConfirmPassword(false)
                      }
                      className="cursor-pointer text-gray-400"
                    />
                  ) : (
                    <FaEye
                      onClick={() =>
                        setShowConfirmPassword(true)
                      }
                      className="cursor-pointer text-gray-400"
                    />
                  )}
                </div>
              </div>

              <button
                onClick={handleRegister}
                disabled={loading}
                className="mt-5 h-11 w-full rounded-xl bg-gradient-to-b from-[#1f8dff] to-[#005fe0] text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "REGISTERING..."
                  : "REGISTER"}
              </button>

              <p className="mt-5 text-center text-sm text-gray-400">
                Already have an account?{" "}

                <Link
                  href="/login"
                  className="cursor-pointer text-[#2d8cff] hover:underline"
                >
                  Login
                </Link>
              </p>

            </div>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="border-t border-white/10 bg-[#03162d]/95 px-4 py-4 text-white lg:px-6">
          <div className="flex flex-col items-center justify-center gap-4 lg:flex-row lg:justify-between">
            {/* LEFT */}
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3 lg:flex lg:w-auto lg:items-center lg:gap-5">
              {/* SECURE */}
              <div className="flex items-center justify-center gap-2 lg:justify-start">
                <FaShieldAlt className="text-base text-[#2d8cff]" />
                <div>
                  <p className="text-xs font-medium">
                    Secure & Safe
                  </p>
                  <p className="text-[10px] text-gray-400">
                    Your data is secure
                  </p>
                </div>
              </div>

              {/* PRIVACY */}
              <div className="flex items-center justify-center gap-2 lg:justify-start">
                <FaUserShield className="text-base text-[#2d8cff]" />
                <div>
                  <p className="text-xs font-medium">
                    Privacy Protected
                  </p>
                  <p className="text-[10px] text-gray-400">
                    We respect your privacy
                  </p>
                </div>
              </div>

              {/* ISO */}
              <div className="flex items-center justify-center gap-2 lg:justify-start">
                <FaAward className="text-base text-[#2d8cff]" />
                <div>
                  <p className="text-xs font-medium">
                    ISO Certified
                  </p>
                  <p className="text-[10px] text-gray-400">
                    Quality management
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT */}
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