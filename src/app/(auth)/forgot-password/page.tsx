"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { AxiosError } from "axios";
import axios from "@/lib/axios";

const steps = {
  email: {
    title: "Reset your password",
    description: "Enter your registered email to receive a verification code.",
    label: "Email address",
    type: "email",
    button: "Send code",
    url: "/users/forgot-password",
  },
  otp: {
    title: "Verify your email",
    description: "Enter the 6-digit verification code sent to your email.",
    label: "Verification code",
    type: "text",
    button: "Verify code",
    url: "/users/verify-reset-otp",
  },
  password: {
    title: "Choose a new password",
    description: "Create a strong password to secure your account.",
    label: "New password (8+ characters)",
    type: "password",
    button: "Save password",
    url: "/users/reset-password",
  },
};

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<keyof typeof steps | "done">("email");
  const [email, setEmail] = useState("");
  const [value, setValue] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (step === "done") return;

    setLoading(true);
    setMessage("");

    try {
      const body =
        step === "email"
          ? { email: value }
          : step === "otp"
            ? { email, otp: value }
            : { newPassword: value };

      const { data } = await axios.post(steps[step].url, body);

      setMessage(data.message);

      if (step === "email") setEmail(value);

      setStep(
        step === "email"
          ? "otp"
          : step === "otp"
            ? "password"
            : "done"
      );

      setValue("");
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;

      setMessage(
        err.response?.data?.message ||
          "Something went wrong. Try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--background)] px-4 py-10 text-[var(--foreground)]">

      <div className="w-full max-w-lg rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-xl shadow-black/5 sm:p-9">

        {/* Header */}
        <div className="mb-7">

          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {step === "done"
              ? "Password changed!"
              : steps[step].title}
          </h1>

          <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
            {step === "done"
              ? "Your password has been successfully updated. You can now log in with your new password."
              : steps[step].description}
          </p>

        </div>

        {/* Progress Indicator */}
        {step !== "done" && (
          <div className="mb-7 flex items-center gap-2">
            {(["email", "otp", "password"] as const).map(
              (item, index) => {
                const activeIndex = {
                  email: 0,
                  otp: 1,
                  password: 2,
                }[step];

                return (
                  <div
                    key={item}
                    className={`h-1.5 flex-1 rounded-full transition-all ${
                      index <= activeIndex
                        ? "bg-[var(--accent)]"
                        : "bg-[var(--muted)]"
                    }`}
                  />
                );
              }
            )}
          </div>
        )}

        {/* Success / Error Message */}
        {message && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-[var(--border)] bg-[var(--accent)]/10 px-4 py-3 text-sm"
          >
            {message}
          </div>
        )}

        {/* Form */}
        {step !== "done" && (
          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold">
                {steps[step].label}
              </label>

              <input
                key={step}
                required
                type={steps[step].type}
                inputMode={
                  step === "otp" ? "numeric" : undefined
                }
                pattern={
                  step === "otp" ? "\\d{6}" : undefined
                }
                minLength={
                  step === "password" ? 8 : undefined
                }
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={
                  step === "email"
                    ? "Enter your email address"
                    : step === "otp"
                      ? "Enter 6-digit code"
                      : "Enter your new password"
                }
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3.5 text-sm outline-none transition-all placeholder:text-[var(--muted-foreground)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              />
            </div>

            <button
              disabled={loading}
              className="w-full rounded-xl bg-[var(--accent)] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[var(--accent)]/20 transition-all hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Please wait..." : steps[step].button}
            </button>

          </form>
        )}

        {/* Back to Login */}
        <div className="mt-7 border-t border-[var(--border)] pt-5 text-center">
          <Link
            href="/login"
            className="text-sm font-medium text-[var(--accent)] transition-opacity hover:opacity-75"
          >
            ← Back to login
          </Link>
        </div>

      </div>
    </main>
  );
}
