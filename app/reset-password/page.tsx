"use client";

import { useState } from "react";
import {
  useRouter,
  useSearchParams,
} from "next/navigation";

import { Inter } from "next/font/google";

import {
  FaLock,
  FaEye,
  FaEyeSlash,
  FaKey,
} from "react-icons/fa";

const inter = Inter({
  subsets: ["latin"],
});

export default function ResetPasswordPage() {
  const router = useRouter();

  const searchParams = useSearchParams();

  // GET TOKEN FROM URL
  const token =
    searchParams.get("token") || "";

  const [password, setPassword] =
    useState("");

  const [confirmPassword,
    setConfirmPassword] = useState("");

  const [showPassword,
    setShowPassword] = useState(false);

  const [showConfirmPassword,
    setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  // RESET PASSWORD
  const handleResetPassword =
    async () => {

      setError("");
      setSuccess("");

      // VALIDATION
      if (
        !password ||
        !confirmPassword
      ) {
        setError(
          "All fields are required"
        );
        return;
      }

      if (password.length < 6) {
        setError(
          "Password must be at least 6 characters"
        );
        return;
      }

      if (
        password !==
        confirmPassword
      ) {
        setError(
          "Passwords do not match"
        );
        return;
      }

      try {
        setLoading(true);

        const res = await fetch(
          "/api/auth/reset-password",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              token,
              password,
            }),
          }
        );

        const data =
          await res.json();

        if (!res.ok) {
          setError(
            data.error ||
            "Reset failed"
          );
          return;
        }

        setSuccess(
          "Password reset successful"
        );

        setTimeout(() => {
          router.push("/login");
        }, 2000);

      } catch (err) {
        console.error(err);

        setError(
          "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

  return (
    <div
      className={`${inter.className} relative min-h-screen bg-cover bg-center`}
      style={{
        backgroundImage:
          "url('/Lab-test.jpg')",
      }}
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
            Create a new password
          </p>

          <div className="mx-auto mt-4 h-[3px] w-10 bg-[#1d8fff]" />

          {/* SUCCESS */}
          {success && (
            <div className="mt-4 rounded-lg border border-green-500/40 bg-green-500/20 px-4 py-3 text-sm text-green-300">
              {success}
            </div>
          )}

          {/* ERROR */}
          {error && (
            <div className="mt-4 rounded-lg border border-red-500/40 bg-red-500/20 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          {/* FORM */}
          <div className="mt-6 space-y-4">

            {/* PASSWORD */}
            <div className="flex h-11 items-center rounded-xl border border-white/15 px-4">

              <FaLock className="mr-3 text-gray-400" />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                placeholder="New Password"
                className="w-full bg-transparent text-sm text-white placeholder:text-gray-400 outline-none"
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
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(
                    e.target.value
                  )
                }
                placeholder="Confirm Password"
                className="w-full bg-transparent text-sm text-white placeholder:text-gray-400 outline-none"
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

          {/* BUTTON */}
          <button
            onClick={
              handleResetPassword
            }
            disabled={loading}
            className="mt-6 h-11 w-full rounded-xl bg-gradient-to-b from-[#1f8dff] to-[#005fe0] text-sm font-semibold text-white transition hover:scale-[1.01] disabled:opacity-50"
          >
            {loading
              ? "RESETTING..."
              : "RESET PASSWORD"}
          </button>

        </div>

      </div>
    </div>
  );
}