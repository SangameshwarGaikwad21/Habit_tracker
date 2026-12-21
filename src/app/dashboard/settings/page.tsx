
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
} from "lucide-react";

export default function SettingsPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    user,
    isLoading,
    error,
    successMessage,
  } = useAppSelector((state) => state.auth);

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

    if (!trimmedUsername) {
      return;
    }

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

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <div className="mx-auto max-w-5xl p-8">
        <div className="flex items-center gap-3">
          <Loader2 className="h-5 w-5 animate-spin text-sky-600" />
          <p className="text-sm text-gray-500">
            Loading settings...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8">

      {/* HEADER */}
      <div>
        <div className="flex items-center gap-3">
          <Settings className="h-7 w-7 text-sky-600" />

          <h1 className="text-2xl font-bold text-gray-900">
            Account Settings
          </h1>
        </div>

        <p className="mt-2 text-sm text-gray-500">
          Manage your profile and account preferences.
        </p>
      </div>

      {/* LOADING */}
      {isLoading && !user && (
        <div className="flex items-center justify-center gap-2 rounded-xl border p-8">
          <Loader2 className="h-5 w-5 animate-spin text-sky-600" />
          Loading profile...
        </div>
      )}

      {/* ERROR MESSAGE */}
      {error && (
        <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          <span>{error}</span>

          <button
            onClick={() => dispatch(clearAuthMessages())}
            aria-label="Dismiss error"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* SUCCESS MESSAGE */}
      {successMessage && (
        <div className="flex items-center justify-between rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-700">
          <span>{successMessage}</span>

          <button
            onClick={() => dispatch(clearAuthMessages())}
            aria-label="Dismiss success message"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* PROFILE */}
      {user && (
        <>
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Profile Information
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Manage your personal information.
                </p>
              </div>

              {!isEditing && (
                <button
                  onClick={() => {
                    dispatch(clearAuthMessages());
                    setIsEditing(true);
                  }}
                  className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-700"
                >
                  Edit Profile
                </button>
              )}
            </div>

            {/* USER AVATAR */}
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sky-100 text-2xl font-bold text-sky-700">
                {user.username?.charAt(0).toUpperCase()}
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">
                  {user.username}
                </h3>

                <p className="text-sm text-gray-500">
                  Habit Tracker Member
                </p>
              </div>
            </div>

            {/* PROFILE FORM */}
            <div className="grid gap-6 md:grid-cols-2">

              {/* USERNAME */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Username
                </label>

                <div className="relative">
                  <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={!isEditing || isLoading}
                    minLength={3}
                    maxLength={30}
                    className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 disabled:bg-gray-50"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Email Address
                </label>

                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />

                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-gray-500"
                  />
                </div>
              </div>
            </div>

            {/* EMAIL VERIFICATION */}
            <div className="mt-6 flex items-center gap-2">
              {user.isVerified ? (
                <>
                  <ShieldCheck className="h-5 w-5 text-sky-600" />

                  <span className="text-sm font-medium text-sky-600">
                    Email Verified
                  </span>
                </>
              ) : (
                <>
                  <ShieldAlert className="h-5 w-5 text-amber-500" />

                  <span className="text-sm font-medium text-amber-600">
                    Email Not Verified
                  </span>
                </>
              )}
            </div>

            {/* ACTION BUTTONS */}
            {isEditing && (
              <div className="mt-6 flex justify-end gap-3">

                <button
                  onClick={handleCancel}
                  disabled={isLoading}
                  className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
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
                  className="flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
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
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

            <h2 className="mb-2 text-lg font-semibold text-gray-900">
              Account Security
            </h2>

            <p className="mb-5 text-sm text-gray-500">
              Keep your account secure.
            </p>

            <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 p-4">

              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-sky-50 p-3">
                  <Lock className="h-5 w-5 text-sky-600" />
                </div>

                <div>
                  <h3 className="font-medium text-gray-900">
                    Password
                  </h3>

                  <p className="text-sm text-gray-500">
                    Manage your account password.
                  </p>
                </div>
              </div>

              <button
                onClick={() => router.push("/forgot-password")}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
              >
                Change Password
              </button>
            </div>
          </section>

          {/* ACCOUNT INFORMATION */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              Account Information
            </h2>

            <div className="space-y-4 text-sm">

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">
                  Account status
                </span>

                <span className="font-medium text-sky-600">
                  Active
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">
                  Email address
                </span>

                <span className="font-medium text-gray-700">
                  {user.email}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">
                  Verification
                </span>

                <span className="font-medium text-sky-600">
                  {user.isVerified ? "Verified" : "Pending"}
                </span>
              </div>
            </div>
          </section>

          {/* LOGOUT */}
          <section className="rounded-2xl border border-red-200 bg-white p-6">

            <h2 className="font-semibold text-gray-900">
              Sign Out
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Sign out from your current account.
            </p>

            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="mt-4 flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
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
