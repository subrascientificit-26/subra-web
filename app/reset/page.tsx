"use client";

import { useState } from "react";
import { Inter } from "next/font/google";
import { FaLock, FaEye, FaEyeSlash, FaKey } from "react-icons/fa";

const inter = Inter({ subsets: ["latin"] });

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
              <FaKey className="text-2xl text-[#2d8cff]" />
            </div>
          </div>

          {/* TITLE */}
          <h2 className="text-center text-2xl font-medium text-white">
            Reset Password
          </h2>

          <p className="mt-2 text-center text-sm text-gray-300">
            Create a new strong password for your account
          </p>

          <div className="mx-auto mt-4 h-[3px] w-10 bg-[#1d8fff]" />

          {/* FORM */}
          <div className="mt-6 space-y-4">

            {/* NEW PASSWORD */}
            <div className="flex h-11 items-center rounded-xl border border-white/15 px-4">
              <FaLock className="mr-3 text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="New Password"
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

            {/* CONFIRM PASSWORD */}
            <div className="flex h-11 items-center rounded-xl border border-white/15 px-4">
              <FaLock className="mr-3 text-gray-400" />

              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
                className="w-full bg-transparent text-sm text-white placeholder:text-gray-400 outline-none"
              />

              {showConfirmPassword ? (
                <FaEyeSlash
                  onClick={() => setShowConfirmPassword(false)}
                  className="cursor-pointer text-gray-400"
                />
              ) : (
                <FaEye
                  onClick={() => setShowConfirmPassword(true)}
                  className="cursor-pointer text-gray-400"
                />
              )}
            </div>

          </div>

          {/* RESET BUTTON */}
          <button className="mt-6 h-11 w-full rounded-xl bg-gradient-to-b from-[#1f8dff] to-[#005fe0] text-sm font-semibold text-white transition hover:scale-[1.01]">
            RESET PASSWORD
          </button>

          {/* BACK TO LOGIN */}
          <p className="mt-5 text-center text-sm text-gray-400">
            Remember password?{" "}
            <span className="cursor-pointer text-[#2d8cff] hover:underline">
              Back to Login
            </span>
          </p>

        </div>
      </div>
    </div>
  );
}