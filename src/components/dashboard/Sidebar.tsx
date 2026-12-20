
"use client";

import { useEffect } from "react";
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
} from "lucide-react";

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      {
        name: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "My Habits",
        href: "/dashboard/habits",
        icon: CheckCircle2,
      },
      {
        name: "My Routine",
        href: "/dashboard/routine",
        icon: CalendarDays,
      },
      {
        name: "My Tasks",
        href: "/dashboard/tasks",
        icon: ListTodo,
      },
    ],
  },
  {
    title: "YOUR GROWTH",
    items: [
      {
        name: "Challenges",
        href: "/dashboard/challenges",
        icon: Trophy,
      },
      {
        name: "Analytics",
        href: "/dashboard/analytics",
        icon: ChartNoAxesCombined,
      },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  // AUTH STATE
  const { user, isLoading } = useAppSelector(
    (state) => state.auth
  );

  // FETCH USER PROFILE
  useEffect(() => {
    if (!user && !isLoading) {
      dispatch(UserProfile());
    }
  }, [dispatch, user, isLoading]);

  // ACTIVE NAVIGATION
  const isActive = (href: string) => {
    return href === "/dashboard"
      ? pathname === href
      : pathname === href ||
          pathname.startsWith(`${href}/`);
  };

  // USER INITIAL
  const userInitial = user?.username?.charAt(0)?.toUpperCase() || "U";

  return (
    <aside
      className="sticky top-0 flex h-screen w-[260px] shrink-0 flex-col overflow-hidden border-r p-5"
      style={{
        backgroundColor: "var(--section-bg)",
        borderColor: "var(--border-color)",
        color: "var(--text-primary)",
      }}
    >
      {/* BRAND */}
      <Link
        href="/dashboard"
        className="mb-10 flex shrink-0 items-center gap-3 px-1"
      >
        <div
          className="flex h-11 w-11 items-center justify-center rounded-2xl shadow-sm"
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
      <nav className="flex-1 space-y-8 overflow-y-auto">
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
                      aria-current={
                        active ? "page" : undefined
                      }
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
                        <ChevronRight
                          size={16}
                          strokeWidth={2.5}
                        />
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
        aria-current={
          isActive("/dashboard/settings")
            ? "page"
            : undefined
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

      {/* AUTHENTICATED USER PROFILE */}
      <div
        className="flex shrink-0 items-center gap-3 border-t px-1 pt-5"
        style={{
          borderColor: "var(--border-color)",
        }}
      >
        {/* USER AVATAR */}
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

        {/* USER DETAILS */}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">
            {user?.username || "Loading profile..."}
          </p>

          <p
            className="truncate text-xs"
            style={{
              color: "var(--text-secondary)",
            }}
          >
            {user?.email || "Personal account"}
          </p>
        </div>
      </div>
    </aside>
  );
}
