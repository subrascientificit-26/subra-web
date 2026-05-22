"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Inter } from "next/font/google";
import { FaEnvelope, FaArrowLeft } from "react-icons/fa";

const inter = Inter({ subsets: ["latin"] });

export default function ForgotPasswordPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleForgotPassword = async () => {
    setError("");
    setSuccess("");
    setMessage("");

    if (!email) {
      setError("Email required");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        "/api/auth/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to send reset link");
        return;
      }

      const successMsg = "Reset link sent to your email! Check your inbox.";
      setSuccess(successMsg);
      setMessage(successMsg);

      setTimeout(() => {
        router.push("/login");
      }, 3000);
    } catch (error) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`${inter.className} relative min-h-screen bg-cover bg-center`}
      style={{ backgroundImage: "url('/Lab-test.jpg')" }}
    >
      <div className="absolute inset-0 bg-[#021126]/85" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">

        <div className="w-full max-w-[460px] rounded-[24px] border border-white/15 bg-white/5 p-6 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.55)]">

          <div className="mb-4 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0f2646] border border-white/10">
              <FaEnvelope className="text-2xl text-[#2d8cff]" />
            </div>
          </div>

          <h2 className="text-center text-2xl font-medium text-white">
            Forgot Password
          </h2>

          <p className="mt-2 text-center text-sm text-gray-300">
            Enter your email to receive reset link
          </p>

          <div className="mx-auto mt-4 h-[3px] w-10 bg-[#1d8fff]" />

          {error && (
            <div className="mt-4 rounded-lg border border-red-500/40 bg-red-500/20 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          {message && (
            <div className="mt-4 rounded-lg border border-green-500/40 bg-green-500/20 px-4 py-3 text-sm text-green-300">
              {message}
            </div>
          )}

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

          <button
            onClick={handleForgotPassword}
            disabled={loading}
            className="mt-6 h-11 w-full rounded-xl bg-gradient-to-b from-[#1f8dff] to-[#005fe0] text-sm font-semibold text-white cursor-pointer hover:opacity-90 disabled:opacity-70 disabled:cursor-not-allowed transition"
          >
            {loading ? "SENDING..." : "SEND RESET LINK"}
          </button>

          <div className="mt-5 text-center">
            <button
              onClick={() => router.push("/login")}
              className="flex items-center justify-center gap-2 text-sm text-[#2d8cff] hover:underline mx-auto cursor-pointer transition"
            >
              <FaArrowLeft />
              Back to Login
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}