"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";

import {
  UserProfile,
  updateUserProfile,
  logoutUser,
  clearAuthMessages,
} from "@/redux/fetures/auth.Slice";

import { useTheme } from "@/components/providers/ThemeProvider";

import {
  User,
  Mail,
  ShieldCheck,
  ShieldAlert,
  Lock,
  LogOut,
  Save,
  Loader2,
  Settings,
  X,
  CheckCircle2,
  Palette,
  Sun,
  Moon,
} from "lucide-react";

export default function SettingsPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { theme, setTheme } = useTheme();

  const { user, isLoading, error, successMessage } = useAppSelector(
    (state) => state.auth
  );

  const [mounted, setMounted] = useState(false);
  const [username, setUsername] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // Hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch user profile
  useEffect(() => {
    if (mounted && !user && !loggingOut) {
      dispatch(UserProfile());
    }
  }, [mounted, user, loggingOut, dispatch]);

  // Populate username
  useEffect(() => {
    if (user) {
      setUsername(user.username);
    }
  }, [user]);

  // Cancel editing
  const handleCancel = () => {
    setUsername(user?.username || "");
    setIsEditing(false);
    dispatch(clearAuthMessages());
  };

  // Update profile
  const handleUpdateProfile = async () => {
    const trimmedUsername = username.trim();

    if (!trimmedUsername) return;

    if (trimmedUsername === user?.username) {
      setIsEditing(false);
      return;
    }

    const result = await dispatch(
      updateUserProfile({
        username: trimmedUsername,
      })
    );

    if (updateUserProfile.fulfilled.match(result)) {
      setIsEditing(false);
    }
  };

  // Logout
  const handleLogout = async () => {
    setLoggingOut(true);

    const result = await dispatch(logoutUser());

    if (logoutUser.fulfilled.match(result)) {
      router.replace("/login");
      router.refresh();
    } else {
      setLoggingOut(false);
    }
  };

  if (!mounted) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-5xl items-center justify-center">
        <div className="flex items-center gap-3 text-slate-400">
          <Loader2 className="h-5 w-5 animate-spin text-sky-400" />
          <p className="text-sm">Loading settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-5xl space-y-5 px-0 text-[var(--text-primary)] sm:space-y-7">

      {/* HEADER */}
      <div className="flex flex-col items-start justify-between gap-4 min-[480px]:flex-row min-[480px]:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/20 bg-[var(--accent)]/10">
            <Settings className="h-6 w-6 text-[var(--accent)]" />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              Account Settings
            </h1>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Manage your profile and account preferences.
            </p>
          </div>
        </div>

        {/* THEME TOGGLE */}
        <div className="flex shrink-0 items-center gap-1 self-end min-[480px]:self-auto">
          <button
            type="button"
            onClick={() => setTheme("light")}
            aria-label="Switch to light theme"
            aria-pressed={theme === "light"}
            title="Light theme"
            className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
              theme === "light"
                ? "bg-sky-500/15 text-sky-500"
                : "text-[var(--text-secondary)] hover:bg-[var(--input-bg)] hover:text-sky-500"
            }`}
          >
            <Sun className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setTheme("blue")}
            aria-label="Switch to dark blue theme"
            aria-pressed={theme === "blue"}
            title="Dark blue theme"
            className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
              theme === "blue"
                ? "bg-sky-500/15 text-sky-500"
                : "text-[var(--text-secondary)] hover:bg-[var(--input-bg)] hover:text-sky-500"
            }`}
          >
            <Moon className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* LOADING */}
      {isLoading && !user && (
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-10 text-[var(--text-secondary)]">
          <Loader2 className="h-5 w-5 animate-spin text-[var(--accent)]" />
          Loading profile...
        </div>
      )}

      {/* ERROR MESSAGE */}
      {error && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          <span>{error}</span>

          <button
            onClick={() => dispatch(clearAuthMessages())}
            aria-label="Dismiss error"
            className="rounded-lg p-1 transition hover:bg-red-500/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* SUCCESS MESSAGE */}
      {successMessage && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5" />
            <span>{successMessage}</span>
          </div>

          <button
            onClick={() => dispatch(clearAuthMessages())}
            aria-label="Dismiss success message"
            className="rounded-lg p-1 transition hover:bg-emerald-500/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* PROFILE */}
      {user && (
        <>
          {/* PROFILE INFORMATION */}
          <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 shadow-sm transition-colors duration-300 sm:p-6 lg:p-7">

            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-semibold">
                  Profile Information
                </h2>

                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Manage your personal information.
                </p>
              </div>

              {!isEditing && (
                <button
                  onClick={() => {
                    dispatch(clearAuthMessages());
                    setIsEditing(true);
                  }}
                  className="w-fit rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition hover:opacity-90"
                >
                  Edit Profile
                </button>
              )}
            </div>

            {/* USER AVATAR */}
            <div className="mb-6 flex items-center gap-3 sm:mb-8 sm:gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/10 text-2xl font-bold text-[var(--accent)]">
                {user.username?.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0">
                <h3 className="truncate font-semibold">
                  {user.username}
                </h3>

                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Habit Tracker Member
                </p>
              </div>
            </div>

            {/* PROFILE FORM */}
            <div className="grid gap-6 md:grid-cols-2">

              {/* USERNAME */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Username
                </label>

                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />

                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={!isEditing || isLoading}
                    minLength={3}
                    maxLength={30}
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--input-bg)] py-3 pl-11 pr-4 text-[var(--text-primary)] outline-none transition placeholder:text-slate-500 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/10 disabled:cursor-not-allowed disabled:opacity-60"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-secondary)]">
                  Email Address
                </label>

                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />

                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--input-bg)] py-3 pl-11 pr-4 text-[var(--text-secondary)] outline-none"
                  />
                </div>
              </div>
            </div>

            {/* EMAIL VERIFICATION */}
            <div className="mt-6 flex items-center gap-2">
              {user.isVerified ? (
                <>
                  <ShieldCheck className="h-5 w-5 text-[var(--accent)]" />

                  <span className="text-sm font-medium text-[var(--accent)]">
                    Email Verified
                  </span>
                </>
              ) : (
                <>
                  <ShieldAlert className="h-5 w-5 text-amber-400" />

                  <span className="text-sm font-medium text-amber-400">
                    Email Not Verified
                  </span>
                </>
              )}
            </div>

            {/* ACTION BUTTONS */}
            {isEditing && (
              <div className="mt-7 flex flex-col-reverse justify-end gap-3 border-t border-[var(--border-color)] pt-6 sm:flex-row">

                <button
                  onClick={handleCancel}
                  disabled={isLoading}
                  className="rounded-xl border border-[var(--border-color)] px-5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--input-bg)] disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  onClick={handleUpdateProfile}
                  disabled={
                    isLoading ||
                    username.trim().length < 3 ||
                    username.trim().length > 30 ||
                    username.trim() === user.username
                  }
                  className="flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}

                  {isLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            )}
          </section>

          {/* ACCOUNT SECURITY */}
          <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 shadow-sm transition-colors duration-300 sm:p-6 lg:p-7">

            <div className="mb-6">
              <h2 className="text-lg font-semibold">
                Account Security
              </h2>

              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Keep your account secure.
              </p>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--border-color)] bg-[var(--section-bg)] p-4 sm:flex-row sm:items-center">

              <div className="flex items-center gap-3">
                <div className="rounded-xl border border-[var(--accent)]/10 bg-[var(--accent)]/10 p-3">
                  <Lock className="h-5 w-5 text-[var(--accent)]" />
                </div>

                <div>
                  <h3 className="font-medium">
                    Password
                  </h3>

                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    Manage your account password.
                  </p>
                </div>
              </div>

              <button
                onClick={() => router.push("/forgot-password")}
                className="w-full rounded-xl border border-[var(--border-color)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/10 hover:text-[var(--accent)] sm:w-auto"
              >
                Change Password
              </button>
            </div>
          </section>

          {/* ACCOUNT INFORMATION */}
          <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 shadow-sm transition-colors duration-300 sm:p-6 lg:p-7">

            <h2 className="mb-6 text-lg font-semibold">
              Account Information
            </h2>

            <div className="space-y-5 text-sm">

              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-color)] pb-4">
                <span className="text-[var(--text-secondary)]">
                  Account status
                </span>

                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 font-medium text-emerald-400">
                  Active
                </span>
              </div>

              <div className="flex flex-col justify-between gap-2 border-b border-[var(--border-color)] pb-4 sm:flex-row sm:items-center">
                <span className="text-[var(--text-secondary)]">
                  Email address
                </span>

                <span className="break-all font-medium">
                  {user.email}
                </span>
              </div>

              <div className="flex flex-col items-start justify-between gap-4 min-[480px]:flex-row min-[480px]:items-center">
                <span className="text-[var(--text-secondary)]">
                  Verification
                </span>

                <span
                  className={`font-medium ${
                    user.isVerified
                      ? "text-[var(--accent)]"
                      : "text-amber-400"
                  }`}
                >
                  {user.isVerified ? "Verified" : "Pending"}
                </span>
              </div>
            </div>
          </section>

          {/* LOGOUT */}
          <section className="rounded-2xl border border-red-500/20 bg-[var(--card-bg)] p-4 shadow-sm transition-colors duration-300 sm:p-6 lg:p-7">

            <div>
              <h2 className="font-semibold">
                Sign Out
              </h2>

              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Sign out from your current account.
              </p>
            </div>

            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-400 transition hover:border-red-500/40 hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50 sm:w-fit"
            >
              {loggingOut ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogOut className="h-4 w-4" />
              )}

              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </section>
        </>
      )}
    </div>
  );
}