"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { loginUser } from "@/redux/fetures/auth.Slice";

const perks = [
  { icon: "✓", label: "Stay consistent" },
  { icon: "↗", label: "Track your growth" },
  { icon: "◎", label: "Own your day" },
];

const inputClass =
  "mt-2 w-full rounded-xl border border-[#F2DED3] bg-[#FFFCF9] px-4 py-3.5 text-sm text-[#40332F] outline-none transition placeholder:text-[#A99A92] focus:border-[#F08068] focus:ring-4 focus:ring-[#F08068]/10";

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { isLoading } = useAppSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      return;
    }

    try {
      await dispatch(
        loginUser({
          email: formData.email.trim(),
          password: formData.password,
        })
      ).unwrap();

      router.push("/dashboard");
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FFF7F1] px-4 py-10 text-[#40332F] sm:px-6">
      {/* Soft Coral + Peach background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#F08068]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-96 w-96 rounded-full bg-[#FFE0D0]/70 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <Link
          href="/"
          className="mx-auto mb-6 flex w-fit items-center gap-3 text-2xl font-bold tracking-tight text-[#40332F]"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F08068] text-xl text-white shadow-lg shadow-[#F08068]/20">
            H
          </span>
          habitflow
        </Link>

        {/* Login Card */}
        <div className="rounded-3xl border border-[#F2DED3] bg-white p-6 shadow-[0_24px_80px_rgba(91,61,47,0.10)] sm:p-9">
          <h1 className="text-3xl font-bold tracking-tight text-[#40332F]">
            Welcome back!
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#918078]">
            Every day is a fresh start. Sign in and keep making progress.
          </p>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-[#5B4941]"
              >
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass}
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-[#5B4941]"
                >
                  Password
                </label>

                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-pressed={showPassword}
                  className="text-xs font-semibold text-[#C96B50] transition hover:text-[#DE7059] hover:underline"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                className={inputClass}
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-[#918078]">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded accent-[#F08068]"
                />
                Remember me
              </label>

              <Link
                href="/forgot-password"
                className="text-sm font-semibold text-[#C96B50] transition hover:text-[#DE7059] hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F08068] px-4 py-3.5 font-semibold text-white shadow-md shadow-[#F08068]/20 transition hover:-translate-y-0.5 hover:bg-[#DE7059] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Signing in..." : "Sign in"}
              {!isLoading && <span aria-hidden="true">→</span>}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="h-px flex-1 bg-[#F2DED3]" />
            <span className="px-4 text-xs text-[#A99A92]">or</span>
            <div className="h-px flex-1 bg-[#F2DED3]" />
          </div>

          <p className="text-center text-sm text-[#918078]">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#C96B50] hover:text-[#DE7059] hover:underline"
            >
              Create account
            </Link>
          </p>
        </div>

        {/* Perks */}
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#918078]">
          {perks.map((perk) => (
            <li key={perk.label} className="flex items-center gap-2">
              <span className="font-semibold text-[#F08068]" aria-hidden="true">
                {perk.icon}
              </span>
              {perk.label}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-xs text-[#A99A92]">
          © 2026 Habitflow. Every day, a better you.
        </p>
      </motion.div>
    </main>
  );
}
