"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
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


const inter = Inter({
  subsets: ["latin"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["800"],
});

export default function RegisterPage() {
  const router = useRouter();
  const [verified, setVerified] = useState<string | null>(null);



  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ✅ PASSWORD RULES (FIXED - OUTSIDE JSX)
  const passwordRules = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  const isPasswordValid =
    passwordRules.length &&
    passwordRules.uppercase &&
    passwordRules.lowercase &&
    passwordRules.number &&
    passwordRules.special;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setVerified(params.get("verified"));
  }, []);

  const validate = () => {
    setError("");
    setSuccess("");

    if (!email || !password || !confirmPassword) {
      setError("All fields are required");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Enter a valid email address");
      return false;
    }

    // ✅ FIXED PASSWORD VALIDATION
    if (!isPasswordValid) {
      setError(
        "Password must be 8+ chars with uppercase, lowercase, number & special character"
      );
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
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      setError("");
      setSuccess("Registration successful! Please check your email to verify your account.");

      setTimeout(() => {
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        router.push("");
      }, 2000);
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
      <div className="absolute inset-0 bg-[#021126]/85" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="flex flex-1 flex-col lg:flex-row">

          {/* LEFT SIDE (UNCHANGED) */}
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
                Explore our extensive range of high-quality specialty chemicals, laboratory reagents, instruments and lab consumables.
              </p>

              {/* FEATURES (UNCHANGED) */}
              <div className="mt-8 flex flex-col gap-6 sm:grid sm:grid-cols-3 sm:gap-5">

                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 flex h-[72px] w-[72px] items-center justify-center rounded-full border border-[#1d8fff]/30 bg-[#0a1d36]/60">
                    <FaShieldAlt className="text-[28px] text-[#1d8fff]" />
                  </div>
                  <p className="text-[13px] font-medium text-white">Quality Assured</p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 flex h-[72px] w-[72px] items-center justify-center rounded-full border border-[#1d8fff]/30 bg-[#0a1d36]/60">
                    <FaFlask className="text-[28px] text-[#1d8fff]" />
                  </div>
                  <p className="text-[13px] font-medium text-white">Wide Range</p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 flex h-[72px] w-[72px] items-center justify-center rounded-full border border-[#1d8fff]/30 bg-[#0a1d36]/60">
                    <FaHeadset className="text-[28px] text-[#1d8fff]" />
                  </div>
                  <p className="text-[13px] font-medium text-white">Reliable Support</p>
                </div>

              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex w-full items-center justify-center px-4 py-6 lg:w-1/2 lg:px-8">
            <div className="w-full max-w-[440px] rounded-[24px] border border-white/15 bg-white/5 p-5 backdrop-blur-2xl sm:p-6">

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
                <div className="mt-4 rounded-lg bg-red-500/20 p-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              {success && (
                <div className="mt-4 rounded-lg bg-green-500/20 p-3 text-sm text-green-300">
                  {success}
                </div>
              )}

              <div className="mt-5 space-y-3">

                {/* EMAIL */}
                <div className="flex h-11 items-center rounded-xl border border-white/15 px-4">
                  <FaUser className="mr-3 text-gray-400" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent text-sm text-white outline-none"
                  />
                </div>

                {/* PASSWORD */}
                <div className="flex h-11 items-center rounded-xl border border-white/15 px-4">
                  <FaLock className="mr-3 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent text-sm text-white outline-none"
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

                {/* PASSWORD RULES UI */}
                <div className="text-xs text-gray-400 pl-1">
                  {[
                    "8+ chars",
                    "Uppercase",
                    "Lowercase",
                    "Number",
                    "Special char",
                  ].map((text, i) => (
                    <span key={i} className={`
                        mr-2
                        ${[
                        passwordRules.length,
                        passwordRules.uppercase,
                        passwordRules.lowercase,
                        passwordRules.number,
                        passwordRules.special,
                      ][i] ? "text-green-400" : ""}
                      `}>
                      • {text}
                    </span>
                  ))}
                </div>

                {/* CONFIRM PASSWORD */}
                <div className="flex h-11 items-center rounded-xl border border-white/15 px-4">
                  <FaLock className="mr-3 text-gray-400" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-transparent text-sm text-white outline-none"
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

              {/* BUTTON */}
              <button
                onClick={handleRegister}
                disabled={loading || !isPasswordValid}
                className="mt-5 h-11 w-full rounded-xl bg-gradient-to-b from-[#1f8dff] to-[#005fe0] text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "REGISTERING..." : "REGISTER"}
              </button>

              <p className="mt-5 text-center text-sm text-gray-400">
                Already have an account?{" "}
                <Link href="/login" className="text-[#2d8cff] hover:underline">
                  Login
                </Link>
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}