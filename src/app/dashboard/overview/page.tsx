"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useAppSelector } from "@/redux/hooks";

import {
  CalendarDays,
  Flame,
  Target,
  CheckCircle2,
  ListTodo,
  Trophy,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Clock3,
  Plus,
  TrendingUp,
  Circle,
  Sun,
} from "lucide-react";

// ------------------------------------
// DATE HELPERS
// ------------------------------------

const getDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getMonthName = (date: Date) =>
  date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const weeklyDays = [
  { day: "Mon", value: 0 },
  { day: "Tue", value: 0 },
  { day: "Wed", value: 0 },
  { day: "Thu", value: 0 },
  { day: "Fri", value: 0 },
  { day: "Sat", value: 0 },
  { day: "Sun", value: 0 },
];

// ------------------------------------
// MAIN COMPONENT
// ------------------------------------

export default function OverviewPage() {
  const { user } = useAppSelector((state) => state.auth);

  const today = useMemo(() => new Date(), []);

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [selectedDate, setSelectedDate] = useState(
    getDateKey(today)
  );

  // ------------------------------------
  // CALENDAR LOGIC
  // ------------------------------------

  const firstDay = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay();

  const totalDays = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate();

  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  const goToPreviousMonth = () => {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() - 1,
        1
      )
    );
  };

  const goToNextMonth = () => {
    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + 1,
        1
      )
    );
  };

  const isToday = (day: number) => {
    return getDateKey(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        day
      )
    ) === getDateKey(today);
  };

  const isSelected = (day: number) => {
    return getDateKey(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        day
      )
    ) === selectedDate;
  };

  const selectedDateLabel = new Date(
    Number(selectedDate.slice(0, 4)),
    Number(selectedDate.slice(5, 7)) - 1,
    Number(selectedDate.slice(8, 10))
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // ------------------------------------
  // DASHBOARD METRICS
  // ------------------------------------

  // Connect these values to your actual habit,
  // task and challenge Redux slices.
  const totalHabits = 0;
  const completedHabits = 0;
  const currentStreak = 0;
  const longestStreak = 0;
  const pendingTasks = 0;
  const activeChallenges = 0;

  const dailyProgress =
    totalHabits > 0
      ? Math.round((completedHabits / totalHabits) * 100)
      : 0;

  const firstName = user?.username?.split(" ")[0] || "there";

  const formattedToday = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="h-full min-h-0 overflow-y-auto bg-[#0b1220] p-4 text-white md:p-6 lg:p-8">

      <div className="mx-auto max-w-7xl space-y-6">

        {/* -------------------------------- */}
        {/* HEADER */}
        {/* -------------------------------- */}

        <header className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-sky-400">
              <Sun size={16} />
              <span>{formattedToday}</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
              Good day, {firstName}! 👋
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Every small step takes you closer to your goals.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-[#111d2e] px-4 py-3">
            <Sparkles size={18} className="text-sky-400" />
            <span className="text-sm font-medium text-slate-300">
              Your productivity space
            </span>
          </div>

        </header>

        {/* -------------------------------- */}
        {/* STATISTICS */}
        {/* -------------------------------- */}

        <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">

          {/* DAILY PROGRESS */}
          <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-4 md:p-5">

            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-sky-400/10 p-2.5">
                <Target size={20} className="text-sky-400" />
              </div>

              <span className="text-xs text-slate-500">
                Today
              </span>
            </div>

            <h2 className="mt-4 text-2xl font-bold">
              {dailyProgress}%
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Daily progress
            </p>

            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-700">
              <div
                className="h-full rounded-full bg-sky-400 transition-all"
                style={{ width: `${dailyProgress}%` }}
              />
            </div>

          </div>

          {/* STREAK */}
          <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-4 md:p-5">

            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-orange-400/10 p-2.5">
                <Flame size={20} className="text-orange-400" />
              </div>

              <span className="text-xs text-slate-500">
                Current
              </span>
            </div>

            <h2 className="mt-4 text-2xl font-bold">
              {currentStreak} Days
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Current streak
            </p>

            <p className="mt-4 text-xs text-orange-400">
              Best: {longestStreak} days
            </p>

          </div>

          {/* HABITS */}
          <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-4 md:p-5">

            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-emerald-400/10 p-2.5">
                <CheckCircle2
                  size={20}
                  className="text-emerald-400"
                />
              </div>

              <span className="text-xs text-slate-500">
                Today
              </span>
            </div>

            <h2 className="mt-4 text-2xl font-bold">
              {completedHabits}/{totalHabits}
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Habits completed
            </p>

            <p className="mt-4 text-xs text-emerald-400">
              Keep building consistency
            </p>

          </div>

          {/* TASKS */}
          <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-4 md:p-5">

            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-purple-400/10 p-2.5">
                <ListTodo size={20} className="text-purple-400" />
              </div>

              <span className="text-xs text-slate-500">
                Remaining
              </span>
            </div>

            <h2 className="mt-4 text-2xl font-bold">
              {pendingTasks}
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Pending tasks
            </p>

            <p className="mt-4 text-xs text-purple-400">
              Stay focused today
            </p>

          </div>

        </section>

        {/* -------------------------------- */}
        {/* DAILY PROGRESS + STREAK */}
        {/* -------------------------------- */}

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">

          {/* DAILY PROGRESS */}
          <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-5 lg:col-span-2">

            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">
                  Your daily progress
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Track your daily habit completion.
                </p>
              </div>

              <div className="rounded-xl bg-sky-400/10 p-2.5">
                <TrendingUp size={20} className="text-sky-400" />
              </div>
            </div>

            <div className="mt-7 flex items-end justify-between">

              <div>
                <h3 className="text-4xl font-bold">
                  {dailyProgress}%
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  Overall completion today
                </p>
              </div>

              <p className="text-sm font-medium text-sky-400">
                {completedHabits} of {totalHabits} habits
              </p>

            </div>

            <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-700">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-500"
                style={{ width: `${dailyProgress}%` }}
              />
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
              <span>Start your day</span>
              <span>Daily goal</span>
              <span>100%</span>
            </div>

          </div>

          {/* STREAK CARD */}
          <div className="relative overflow-hidden rounded-2xl border border-orange-500/20 bg-gradient-to-br from-[#292015] to-[#111d2e] p-5">

            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-orange-400/10 blur-2xl" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">
                  Your streak
                </h2>

                <Flame size={22} className="text-orange-400" />
              </div>

              <div className="mt-7 flex items-center gap-3">
                <Flame
                  size={40}
                  className="text-orange-400"
                />

                <div>
                  <h3 className="text-4xl font-bold">
                    {currentStreak}
                  </h3>

                  <p className="text-xs text-slate-400">
                    Days in a row
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl border border-orange-400/10 bg-black/20 p-3">

                <p className="text-xs text-slate-400">
                  Your personal best
                </p>

                <p className="mt-1 text-lg font-bold text-orange-300">
                  {longestStreak} days
                </p>

              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                Consistency matters more than perfection. Show up every day!
              </p>

            </div>

          </div>

        </section>

        {/* -------------------------------- */}
        {/* CALENDAR + WEEKLY PROGRESS */}
        {/* -------------------------------- */}

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">

          {/* CALENDAR */}
          <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-5">

            <div className="flex items-center justify-between">

              <div>
                <h2 className="text-lg font-bold">
                  Activity calendar
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Select a date to view your day.
                </p>
              </div>

              <CalendarDays size={21} className="text-sky-400" />

            </div>

            {/* MONTH NAVIGATION */}
            <div className="mt-6 flex items-center justify-between">

              <h3 className="font-semibold">
                {getMonthName(currentMonth)}
              </h3>

              <div className="flex gap-2">

                <button
                  type="button"
                  onClick={goToPreviousMonth}
                  aria-label="Previous month"
                  className="rounded-lg border border-slate-700 p-2 transition hover:bg-slate-700"
                >
                  <ChevronLeft size={17} />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCurrentMonth(
                      new Date(today.getFullYear(), today.getMonth(), 1)
                    );
                    setSelectedDate(getDateKey(today));
                  }}
                  className="rounded-lg border border-slate-700 px-3 text-xs font-medium text-slate-300 transition hover:bg-slate-700"
                >
                  Today
                </button>

                <button
                  type="button"
                  onClick={goToNextMonth}
                  aria-label="Next month"
                  className="rounded-lg border border-slate-700 p-2 transition hover:bg-slate-700"
                >
                  <ChevronRight size={17} />
                </button>

              </div>

            </div>

            {/* WEEKDAYS */}
            <div className="mt-5 grid grid-cols-7 gap-1">

              {weekdays.map((day) => (
                <div
                  key={day}
                  className="py-2 text-center text-xs font-semibold text-slate-500"
                >
                  {day}
                </div>
              ))}

            </div>

            {/* CALENDAR DATES */}
            <div className="grid grid-cols-7 gap-1">

              {calendarDays.map((day, index) => {

                if (!day) {
                  return (
                    <div key={`empty-${index}`} className="aspect-square" />
                  );
                }

                const active = isSelected(day);
                const todayDate = isToday(day);

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => {
                      setSelectedDate(
                        getDateKey(
                          new Date(
                            currentMonth.getFullYear(),
                            currentMonth.getMonth(),
                            day
                          )
                        )
                      );
                    }}
                    className={`
                      relative flex aspect-square flex-col items-center justify-center
                      rounded-xl text-xs font-medium transition-all
                      ${
                        active
                          ? "bg-sky-400 text-[#081321] shadow-lg shadow-sky-400/10"
                          : todayDate
                            ? "border border-sky-400/60 text-sky-400 hover:bg-sky-400/10"
                            : "text-slate-300 hover:bg-slate-700"
                      }
                    `}
                  >

                    {day}

                    {todayDate && !active && (
                      <span className="absolute bottom-1 h-1 w-1 rounded-full bg-sky-400" />
                    )}

                  </button>
                );
              })}

            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-700 pt-4">

              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-sky-400" />

                <span className="text-xs text-slate-400">
                  Today
                </span>
              </div>

              <p className="text-xs text-slate-400">
                Selected: {selectedDateLabel}
              </p>

            </div>

          </div>

          {/* WEEKLY PROGRESS */}
          <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-5">

            <div className="flex items-center justify-between">

              <div>
                <h2 className="text-lg font-bold">
                  Weekly activity
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Your daily habit consistency.
                </p>
              </div>

              <TrendingUp size={21} className="text-emerald-400" />

            </div>

            <div className="mt-7 flex h-48 items-end justify-between gap-3">

              {weeklyDays.map((item) => (

                <div
                  key={item.day}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                >

                  <span className="text-[10px] font-medium text-slate-400">
                    {item.value}%
                  </span>

                  <div className="flex h-32 w-full items-end overflow-hidden rounded-lg bg-slate-800">

                    <div
                      className="w-full rounded-lg bg-gradient-to-t from-sky-600 to-emerald-400 transition-all"
                      style={{
                        height: `${item.value}%`,
                        minHeight: item.value > 0 ? "4px" : "0px",
                      }}
                    />

                  </div>

                  <span className="text-[11px] text-slate-400">
                    {item.day}
                  </span>

                </div>

              ))}

            </div>

            <div className="mt-6 rounded-xl border border-slate-700 bg-[#1b2739] p-4">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm font-semibold">
                    Weekly average
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Based on completed habits
                  </p>
                </div>

                <h3 className="text-2xl font-bold text-emerald-400">
                  0%
                </h3>

              </div>

            </div>

          </div>

        </section>

        {/* -------------------------------- */}
        {/* QUICK ACTIONS */}
        {/* -------------------------------- */}

        <section>

          <div className="mb-4 flex items-center justify-between">

            <div>
              <h2 className="text-lg font-bold">
                Your workspace
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Continue building your daily routine.
              </p>
            </div>

          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

            {/* HABITS */}
            <Link
              href="/dashboard/habits"
              className="group rounded-2xl border border-slate-700/70 bg-[#111d2e] p-4 transition hover:-translate-y-1 hover:border-emerald-400/50"
            >

              <div className="flex items-center justify-between">

                <div className="rounded-xl bg-emerald-400/10 p-3">
                  <CheckCircle2
                    size={20}
                    className="text-emerald-400"
                  />
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-slate-500 transition group-hover:text-emerald-400"
                />

              </div>

              <h3 className="mt-4 font-semibold">
                My Habits
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                Build and track better habits.
              </p>

            </Link>

            {/* ROUTINE */}
            <Link
              href="/dashboard/routine"
              className="group rounded-2xl border border-slate-700/70 bg-[#111d2e] p-4 transition hover:-translate-y-1 hover:border-sky-400/50"
            >

              <div className="flex items-center justify-between">

                <div className="rounded-xl bg-sky-400/10 p-3">
                  <Clock3 size={20} className="text-sky-400" />
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-slate-500 transition group-hover:text-sky-400"
                />

              </div>

              <h3 className="mt-4 font-semibold">
                My Routine
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                Organize your daily schedule.
              </p>

            </Link>

            {/* TASKS */}
            <Link
              href="/dashboard/tasks"
              className="group rounded-2xl border border-slate-700/70 bg-[#111d2e] p-4 transition hover:-translate-y-1 hover:border-purple-400/50"
            >

              <div className="flex items-center justify-between">

                <div className="rounded-xl bg-purple-400/10 p-3">
                  <ListTodo size={20} className="text-purple-400" />
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-slate-500 transition group-hover:text-purple-400"
                />

              </div>

              <h3 className="mt-4 font-semibold">
                My Tasks
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                Plan and manage your tasks.
              </p>

            </Link>

            {/* CHALLENGES */}
            <Link
              href="/dashboard/challenges"
              className="group rounded-2xl border border-slate-700/70 bg-[#111d2e] p-4 transition hover:-translate-y-1 hover:border-orange-400/50"
            >

              <div className="flex items-center justify-between">

                <div className="rounded-xl bg-orange-400/10 p-3">
                  <Trophy size={20} className="text-orange-400" />
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-slate-500 transition group-hover:text-orange-400"
                />

              </div>

              <h3 className="mt-4 font-semibold">
                Challenges
              </h3>

              <p className="mt-1 text-xs text-slate-400">
                Push yourself and grow stronger.
              </p>

            </Link>

          </div>

        </section>

        {/* -------------------------------- */}
        {/* FOOTER MOTIVATION */}
        {/* -------------------------------- */}

        <div className="rounded-2xl border border-slate-700/70 bg-gradient-to-r from-[#142b28] to-[#111d2e] p-5">

          <div className="flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-emerald-400/10 p-3">
                <Sparkles size={22} className="text-emerald-400" />
              </div>

              <div>
                <h3 className="font-semibold">
                  Progress over perfection.
                </h3>

                <p className="mt-1 text-xs text-slate-400">
                  Show up today. Your future self will thank you.
                </p>
              </div>

            </div>

            <Link
              href="/dashboard/habits"
              className="flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-[#071a12] transition hover:bg-emerald-400"
            >
              <Plus size={16} />
              Start today
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}
