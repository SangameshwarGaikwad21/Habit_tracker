
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { UserProfile } from "@/redux/fetures/auth.Slice";

import {
  LayoutDashboard,
  CheckCircle2,
  CalendarDays,
  ListTodo,
  Trophy,
  ChartNoAxesCombined,
  Settings,
  ChevronRight,
  Sparkles,
  Leaf,
  Target,
  Loader2,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { name: "My Habits", href: "/dashboard/habits", icon: CheckCircle2 },
      { name: "My Routine", href: "/dashboard/routine", icon: CalendarDays },
      { name: "My Tasks", href: "/dashboard/tasks", icon: ListTodo },
    ],
  },
  {
    title: "YOUR GROWTH",
    items: [
      { name: "Challenges", href: "/dashboard/challenges", icon: Trophy },
      { name: "Analytics", href: "/dashboard/analytics", icon: ChartNoAxesCombined },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  const [isOpen, setIsOpen] = useState(false);

  const { user, isLoading } = useAppSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (!user && !isLoading) {
      dispatch(UserProfile());
    }
  }, [dispatch, user, isLoading]);

  // Close drawer after navigation
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close drawer with Escape and prevent background scrolling
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const isActive = (href: string) => {
    return href === "/dashboard"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);
  };

  const userInitial =
    user?.username?.charAt(0)?.toUpperCase() || "U";

  // Shared sidebar content
  const sidebarContent = (
    <>
      {/* BRAND */}
      <Link
        href="/dashboard"
        onClick={() => setIsOpen(false)}
        className="mb-10 flex shrink-0 items-center gap-3 px-1"
      >
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-sm"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-contrast)",
          }}
        >
          <Leaf size={23} strokeWidth={2.2} />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight">
            HabitFlow
          </h1>

          <p
            className="text-xs font-medium"
            style={{ color: "var(--text-secondary)" }}
          >
            Build better every day.
          </p>
        </div>
      </Link>

      {/* NAVIGATION */}
      <nav className="min-h-0 flex-1 space-y-8 overflow-y-auto overscroll-contain">
        {navigation.map((group) => (
          <div key={group.title}>
            <p
              className="mb-3 px-3 text-[10px] font-bold tracking-[0.16em]"
              style={{ color: "var(--text-secondary)" }}
            >
              {group.title}
            </p>

            <ul className="space-y-1.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`
                        group flex items-center justify-between
                        rounded-xl px-3 py-3 text-[13px]
                        font-semibold transition-all duration-200
                        ${
                          active
                            ? "shadow-sm"
                            : "hover:bg-black/[0.04] dark:hover:bg-white/[0.05]"
                        }
                      `}
                      style={{
                        backgroundColor: active
                          ? "var(--accent)"
                          : "transparent",
                        color: active
                          ? "var(--accent-contrast)"
                          : "var(--text-secondary)",
                      }}
                    >
                      <span className="flex items-center gap-3">
                        <Icon
                          size={19}
                          strokeWidth={active ? 2.4 : 1.8}
                          className="transition-transform duration-200 group-hover:scale-110"
                        />
                        {item.name}
                      </span>

                      {active && (
                        <ChevronRight size={16} strokeWidth={2.5} />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* MOTIVATION CARD */}
      <div
        className="mb-5 mt-5 shrink-0 rounded-2xl border p-4"
        style={{
          backgroundColor: "var(--background)",
          borderColor: "var(--border-color)",
        }}
      >
        <div
          className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-contrast)",
          }}
        >
          <Target size={19} />
        </div>

        <p className="text-sm font-bold">
          Small steps. Big changes.
        </p>

        <p
          className="mt-1 text-xs leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          Stay consistent. Your future self will thank you.
        </p>

        <div
          className="mt-3 flex items-center gap-1.5 text-xs font-semibold"
          style={{ color: "var(--accent)" }}
        >
          <Sparkles size={13} />
          Keep growing
        </div>
      </div>

      {/* SETTINGS */}
      <Link
        href="/dashboard/settings"
        onClick={() => setIsOpen(false)}
        aria-current={
          isActive("/dashboard/settings") ? "page" : undefined
        }
        className="mb-4 flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.05]"
        style={{
          backgroundColor: isActive("/dashboard/settings")
            ? "var(--accent)"
            : "transparent",
          color: isActive("/dashboard/settings")
            ? "var(--accent-contrast)"
            : "var(--text-secondary)",
        }}
      >
        <Settings size={19} strokeWidth={1.8} />
        Settings
      </Link>

      {/* USER PROFILE */}
      <div
        className="flex shrink-0 items-center gap-3 border-t px-1 pt-5"
        style={{ borderColor: "var(--border-color)" }}
      >
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-contrast)",
          }}
        >
          {isLoading && !user ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            userInitial
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">
            {user?.username || "Loading profile..."}
          </p>

          <p
            className="truncate text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            {user?.email || "Personal account"}
          </p>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* MOBILE TOP BAR */}
      <header
        className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b px-4 lg:hidden"
        style={{
          backgroundColor: "var(--section-bg)",
          borderColor: "var(--border-color)",
          color: "var(--text-primary)",
        }}
      >
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5"
        >
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
            }}
          >
            <Leaf size={20} />
          </div>

          <span className="text-lg font-bold">
            HabitFlow
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          className="flex h-10 w-10 items-center justify-center rounded-xl transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          style={{ color: "var(--text-primary)" }}
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </header>

      {/* MOBILE OVERLAY */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* SIDEBAR / MOBILE DRAWER */}
      <aside
        id="dashboard-sidebar"
        aria-label="Main navigation"
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-dvh w-[280px] max-w-[85vw] shrink-0
          flex-col overflow-hidden border-r p-5
          transition-transform duration-300 ease-in-out
          lg:sticky lg:top-0 lg:z-auto lg:h-screen
          lg:w-[260px] lg:max-w-none lg:translate-x-0
          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
        style={{
          backgroundColor: "var(--section-bg)",
          borderColor: "var(--border-color)",
          color: "var(--text-primary)",
        }}
      >
        {/* MOBILE CLOSE BUTTON */}
        <div className="mb-5 flex justify-end lg:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-2 hover:bg-black/5 dark:hover:bg-white/10"
          >
            <X size={20} />
          </button>
        </div>

        {sidebarContent}
      </aside>
    </>
  );
}
