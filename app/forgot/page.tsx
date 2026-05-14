"use client";

import { useState } from "react";
import { Inter } from "next/font/google";
import { FaEnvelope, FaArrowLeft } from "react-icons/fa";

const inter = Inter({ subsets: ["latin"] });

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  return (
    <div
      className={`${inter.className} relative min-h-screen bg-cover bg-center`}
      style={{ backgroundImage: "url('/Lab-test.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#021126]/85" />

      {/* CENTER */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">

        <div className="w-full max-w-[460px] rounded-[24px] border border-white/15 bg-white/5 p-6 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.55)]">

          {/* ICON */}
          <div className="mb-4 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0f2646] border border-white/10">
              <FaEnvelope className="text-2xl text-[#2d8cff]" />
            </div>
          </div>

          {/* TITLE */}
          <h2 className="text-center text-2xl font-medium text-white">
            Forgot Password
          </h2>

          <p className="mt-2 text-center text-sm text-gray-300">
            Enter your email to receive OTP verification
          </p>

          <div className="mx-auto mt-4 h-[3px] w-10 bg-[#1d8fff]" />

          {/* INPUT */}
          <div className="mt-6">

            <div className="flex h-11 items-center rounded-xl border border-white/15 px-4">
              <FaEnvelope className="mr-3 text-gray-400" />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full bg-transparent text-sm text-white placeholder:text-gray-400 outline-none"
              />
            </div>

          </div>

          {/* BUTTON */}
          <button className="mt-6 h-11 w-full rounded-xl bg-gradient-to-b from-[#1f8dff] to-[#005fe0] text-sm font-semibold text-white transition hover:scale-[1.01]">
            SEND OTP
          </button>

          {/* BACK */}
          <div className="mt-5 text-center">
            <button className="flex items-center justify-center gap-2 text-sm text-[#2d8cff] hover:underline mx-auto">
              <FaArrowLeft />
              Back to Login
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}