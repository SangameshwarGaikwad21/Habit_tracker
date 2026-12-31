"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { registerUser } from "@/redux/fetures/auth.Slice";
import { toast } from "sonner";

const perks = [
  { icon: "✓", label: "Build consistent habits" },
  { icon: "↗", label: "See your progress" },
  { icon: "◎", label: "Own your routine" },
];

const inputClass =
  "mt-1.5 w-full rounded-xl border border-[#F2DED3] bg-[#FFFCF9] px-4 py-3 text-sm text-[#40332F] outline-none transition placeholder:text-[#A99A92] focus:border-[#F08068] focus:ring-2 focus:ring-[#F08068]/15";

export default function RegisterPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { isLoading, error, successMessage } = useAppSelector(
    (state) => state.auth
  );

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [validationError, setValidationError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setValidationError("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError("");

    if (
      !formData.username.trim() ||
      !formData.email.trim() ||
      !formData.password
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    if (formData.password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }

    try {
      const result = await dispatch(
        registerUser({
          username: formData.username.trim(),
          email: formData.email.trim(),
          password: formData.password,
        })
      ).unwrap();

      if (result.success) {
        router.push("/dashboard");
      }
    } catch (err) {
      console.error("Registration failed:", err);
    }
  };

  const passwordType = showPassword ? "text" : "password";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FFF7F1] px-4 py-10 text-[#40332F] transition-colors duration-300 sm:px-6">
      {/* Soft Coral + Peach background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#F08068]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-16 h-96 w-96 rounded-full bg-[#FFE0D0]/70 blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo above the card */}
        <Link
          href="/"
          className="mx-auto mb-6 flex w-fit items-center gap-3 text-2xl font-bold tracking-tight text-[#40332F]"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F08068] text-xl text-white shadow-lg shadow-[#F08068]/20">
            H
          </span>
          habitflow
        </Link>

        {/* Registration card */}
        <div className="rounded-3xl border border-[#F2DED3] bg-white p-6 shadow-[0_24px_70px_rgba(91,61,47,0.10)] sm:p-9">
          <h1 className="text-3xl font-bold tracking-tight text-[#40332F]">
            Create your account
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#918078]">
            Small habits, big changes. Join Habitflow and start today.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
            <div>
              <label
                htmlFor="name"
                className="text-sm font-medium text-[#5B4941]"
              >
                Full name
              </label>
              <input
                id="name"
                name="username"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                className={inputClass}
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>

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
                  onClick={() => setShowPassword((s) => !s)}
                  className="text-xs font-semibold text-[#C96B50] transition hover:text-[#DE7059] hover:underline"
                  aria-pressed={showPassword}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              <input
                id="password"
                name="password"
                type={passwordType}
                autoComplete="new-password"
                placeholder="At least 8 characters"
                className={inputClass}
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="text-sm font-medium text-[#5B4941]"
              >
                Confirm password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={passwordType}
                autoComplete="new-password"
                placeholder="Enter password again"
                className={inputClass}
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            {validationError && (
              <p className="text-sm text-[#D95C5C]" role="alert">
                {validationError}
              </p>
            )}
            {error && (
              <p className="text-sm text-[#D95C5C]" role="alert">
                {error}
              </p>
            )}
            {successMessage && (
              <p className="text-sm text-[#5B9468]" role="status">
                {successMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F08068] px-4 py-3.5 font-semibold text-white shadow-md shadow-[#F08068]/20 transition hover:-translate-y-0.5 hover:bg-[#DE7059] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {isLoading ? "Creating account..." : "Create account"}
              {!isLoading && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#918078]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#C96B50] hover:text-[#DE7059] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>

        {/* Perks under the card */}
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#918078]">
          {perks.map((p) => (
            <li key={p.label} className="flex items-center gap-2">
              <span className="text-[#F08068]" aria-hidden="true">
                {p.icon}
              </span>
              {p.label}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-xs text-[#A99A92]">
          © 2026 Habitflow. Built for your growth.
        </p>
      </motion.div>
    </main>
  );
}
