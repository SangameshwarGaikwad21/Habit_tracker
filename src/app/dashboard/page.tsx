
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchHabits } from "@/redux/fetures/habit.slice";
import { fetchTasks } from "@/redux/fetures/task.Slice";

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
  TrendingUp,
  Sun,
  Loader2,
} from "lucide-react";

// --------------------------------------
// DATE HELPERS
// --------------------------------------

const getDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getLocalDate = (date: Date) => {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
};

const formatDate = (date: Date) => {
  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// --------------------------------------
// MAIN COMPONENT
// --------------------------------------

export default function OverviewPage() {
  const dispatch = useAppDispatch();

  // AUTH
  const { user } = useAppSelector((state) => state.auth);

  // HABITS
  const {
    habits,
    isFetching: habitsLoading,
    error: habitError,
  } = useAppSelector((state) => state.habit);

  // TASKS
  const {
    tasks,
    isLoading: tasksLoading,
    error: taskError,
  } = useAppSelector((state) => state.task);

  // CALENDAR STATE
  const today = useMemo(() => new Date(), []);

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [selectedDate, setSelectedDate] = useState(
    getDateKey(today)
  );

  // FETCH DATA
  useEffect(() => {
    dispatch(fetchHabits());
    dispatch(fetchTasks());
  }, [dispatch]);

  // --------------------------------------
  // REAL HABIT STATISTICS
  // --------------------------------------

  const totalHabits = habits.length;

  const completedHabits = habits.filter(
    (habit) => habit.status === "completed"
  ).length;

  const pendingHabits = habits.filter(
    (habit) => habit.status === "pending"
  ).length;

  const habitProgress =
    totalHabits > 0
      ? Math.round((completedHabits / totalHabits) * 100)
      : 0;

  // --------------------------------------
  // REAL TASK STATISTICS
  // --------------------------------------

  const totalTasks = tasks.length;

  // Current task model does not have a completed field.
  const pendingTasks = totalTasks;

  // --------------------------------------
  // SELECTED DATE HABITS
  // --------------------------------------

  const selectedDateObject = new Date(
    `${selectedDate}T12:00:00`
  );

  const selectedHabits = habits.filter((habit) => {
    const habitDate = getLocalDate(new Date(habit.date));

    return getDateKey(habitDate) === selectedDate;
  });

  const selectedCompleted = selectedHabits.filter(
    (habit) => habit.status === "completed"
  ).length;

  const selectedPending = selectedHabits.length - selectedCompleted;

  const selectedProgress =
    selectedHabits.length > 0
      ? Math.round(
          (selectedCompleted / selectedHabits.length) * 100
        )
      : 0;

  // --------------------------------------
  // CALENDAR
  // --------------------------------------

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

  const isToday = (day: number) => {
    return (
      getDateKey(
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth(),
          day
        )
      ) === getDateKey(today)
    );
  };

  const isSelected = (day: number) => {
    return (
      getDateKey(
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth(),
          day
        )
      ) === selectedDate
    );
  };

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

  // --------------------------------------
  // REAL WEEKLY HABIT DATA
  // --------------------------------------

  const weeklyData = useMemo(() => {
    const startOfWeek = getLocalDate(today);
    startOfWeek.setDate(today.getDate() - today.getDay());

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + index);

      const dateKey = getDateKey(date);

      const dayHabits = habits.filter(
        (habit) =>
          getDateKey(getLocalDate(new Date(habit.date))) === dateKey
      );

      const completed = dayHabits.filter(
        (habit) => habit.status === "completed"
      ).length;

      const total = dayHabits.length;

      return {
        day: weekdays[index],
        date: dateKey,
        total,
        completed,
        percentage:
          total > 0
            ? Math.round((completed / total) * 100)
            : 0,
      };
    });
  }, [habits, today]);

  // This is an average of the available current-status records,
  // not historical completion history.
  const weeklyAverage = Math.round(
    weeklyData.reduce(
      (sum, item) => sum + item.percentage,
      0
    ) / 7
  );

  // --------------------------------------
  // LOADING
  // --------------------------------------

  const isLoading = habitsLoading || tasksLoading;

  const firstName = user?.username?.split(" ")[0] || "there";

  const hasError = habitError || taskError;

  // --------------------------------------
  // UI
  // --------------------------------------

  return (
    <main className="h-full min-h-0 overflow-y-auto bg-[#0b1220] p-4 text-white md:p-6 lg:p-8">

      <div className="mx-auto max-w-7xl space-y-6">

        {/* HEADER */}
        <header className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-sky-400">
              <Sun size={16} />
              {formatDate(today)}
            </div>

            <h1 className="text-2xl font-bold md:text-3xl">
              Good day, {firstName}! 👋
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Every small step takes you closer to your goals.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-[#111d2e] px-4 py-3">
            <Sparkles size={18} className="text-sky-400" />
            <span className="text-sm text-slate-300">
              Your productivity space
            </span>
          </div>

        </header>

        {/* ERROR */}
        {hasError && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            {habitError || taskError}
          </div>
        )}

        {/* LOADING */}
        {isLoading && (
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Loader2 size={16} className="animate-spin" />
            Refreshing your dashboard data...
          </div>
        )}

        {/* STATISTICS */}
        <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">

          {/* TOTAL HABITS */}
          <StatCard
            title="Total Habits"
            value={totalHabits}
            subtitle="Your tracked habits"
            icon={<Target size={20} />}
            color="text-sky-400"
            bg="bg-sky-400/10"
          />

          {/* COMPLETED */}
          <StatCard
            title="Completed"
            value={completedHabits}
            subtitle="Currently completed"
            icon={<CheckCircle2 size={20} />}
            color="text-emerald-400"
            bg="bg-emerald-400/10"
          />

          {/* PENDING */}
          <StatCard
            title="Pending Habits"
            value={pendingHabits}
            subtitle="Waiting for completion"
            icon={<Clock3 size={20} />}
            color="text-amber-400"
            bg="bg-amber-400/10"
          />

          {/* TASKS */}
          <StatCard
            title="Total Tasks"
            value={totalTasks}
            subtitle={`${pendingTasks} currently pending`}
            icon={<ListTodo size={20} />}
            color="text-purple-400"
            bg="bg-purple-400/10"
          />

        </section>

        {/* DAILY PROGRESS */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">

          <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-5 lg:col-span-2">

            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">
                  Habit completion progress
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Based on your currently stored habit statuses.
                </p>
              </div>

              <TrendingUp className="text-sky-400" size={21} />
            </div>

            <div className="mt-7 flex items-end justify-between gap-3">

              <div>
                <h3 className="text-4xl font-bold">
                  {habitProgress}%
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  Completion ratio
                </p>
              </div>

              <span className="text-sm font-medium text-sky-400">
                {completedHabits} / {totalHabits} habits
              </span>

            </div>

            <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-700">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-500"
                style={{ width: `${habitProgress}%` }}
              />
            </div>

            <div className="mt-4 flex justify-between text-xs text-slate-400">
              <span>0%</span>
              <span>100%</span>
            </div>

            {totalHabits === 0 && (
              <p className="mt-4 text-xs text-slate-400">
                Add your first habit to start tracking your progress.
              </p>
            )}

            <Link
              href="/dashboard/habits"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300"
            >
              Manage habits
              <ArrowUpRight size={16} />
            </Link>

          </div>

          {/* HABIT SUMMARY */}
          <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-5">

            <h2 className="text-lg font-bold">
              Habit summary
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Your current habit status.
            </p>

            <div className="mt-6 space-y-5">

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-400">Completed</span>
                  <span className="font-semibold text-emerald-400">
                    {completedHabits}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-700">
                  <div
                    className="h-full bg-emerald-400"
                    style={{
                      width: `${totalHabits ? completedHabits / totalHabits * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-400">Pending</span>
                  <span className="font-semibold text-amber-400">
                    {pendingHabits}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-700">
                  <div
                    className="h-full bg-amber-400"
                    style={{
                      width: `${totalHabits ? pendingHabits / totalHabits * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>

            </div>

            <div className="mt-7 rounded-xl border border-slate-700 bg-[#1b2739] p-4">
              <p className="text-xs text-slate-400">
                Total tracked habits
              </p>

              <p className="mt-1 text-2xl font-bold">
                {totalHabits}
              </p>
            </div>

          </div>

        </section>

        {/* CALENDAR AND WEEKLY DATA */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">

          {/* CALENDAR */}
          <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-5">

            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">
                  Activity calendar
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Explore dates and their stored habits.
                </p>
              </div>

              <CalendarDays className="text-sky-400" size={21} />
            </div>

            <div className="mt-6 flex items-center justify-between">

              <h3 className="font-semibold">
                {currentMonth.toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </h3>

              <div className="flex gap-2">

                <button
                  type="button"
                  onClick={goToPreviousMonth}
                  className="rounded-lg border border-slate-700 p-2 hover:bg-slate-700"
                  aria-label="Previous month"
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
                  className="rounded-lg border border-slate-700 px-3 text-xs hover:bg-slate-700"
                >
                  Today
                </button>

                <button
                  type="button"
                  onClick={goToNextMonth}
                  className="rounded-lg border border-slate-700 p-2 hover:bg-slate-700"
                  aria-label="Next month"
                >
                  <ChevronRight size={17} />
                </button>

              </div>

            </div>

            <div className="mt-5 grid grid-cols-7 gap-1">

              {weekdays.map((day) => (
                <div
                  key={day}
                  className="py-2 text-center text-xs font-semibold text-slate-500"
                >
                  {day}
                </div>
              ))}

              {calendarDays.map((day, index) => {

                if (!day) {
                  return <div key={`empty-${index}`} />;
                }

                const date = new Date(
                  currentMonth.getFullYear(),
                  currentMonth.getMonth(),
                  day
                );

                const dateKey = getDateKey(date);

                const dateHabits = habits.filter(
                  (habit) =>
                    getDateKey(
                      getLocalDate(new Date(habit.date))
                    ) === dateKey
                );

                const dateCompleted = dateHabits.filter(
                  (habit) => habit.status === "completed"
                ).length;

                const allCompleted =
                  dateHabits.length > 0 &&
                  dateCompleted === dateHabits.length;

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDate(dateKey)}
                    className={`
                      relative flex aspect-square flex-col items-center justify-center
                      rounded-xl text-xs font-medium transition
                      ${
                        isSelected(day)
                          ? "bg-sky-400 text-[#081321]"
                          : isToday(day)
                            ? "border border-sky-400 text-sky-400"
                            : "text-slate-300 hover:bg-slate-700"
                      }
                    `}
                  >
                    {day}

                    {dateHabits.length > 0 && (
                      <span
                        className={`absolute bottom-1 h-1 w-1 rounded-full ${
                          allCompleted
                            ? "bg-emerald-400"
                            : "bg-amber-400"
                        }`}
                      />
                    )}

                  </button>
                );
              })}

            </div>

            <div className="mt-5 border-t border-slate-700 pt-4">

              <p className="text-xs font-semibold text-slate-300">
                Selected date: {formatDate(selectedDateObject)}
              </p>

              <div className="mt-4 space-y-3">

                {selectedHabits.length === 0 ? (
                  <p className="text-xs text-slate-400">
                    No habits are associated with this date.
                  </p>
                ) : (
                  <>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">
                        Completion
                      </span>

                      <span className="font-semibold text-sky-400">
                        {selectedProgress}%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-700">
                      <div
                        className="h-full rounded-full bg-emerald-400"
                        style={{
                          width: `${selectedProgress}%`,
                        }}
                      />
                    </div>

                    <p className="text-xs text-slate-400">
                      {selectedCompleted} completed · {selectedPending} pending
                    </p>

                    {selectedHabits.map((habit) => (
                      <div
                        key={habit._id}
                        className="flex items-center justify-between gap-3 rounded-lg bg-[#1b2739] p-3"
                      >
                        <span className="min-w-0 truncate text-xs font-medium">
                          {habit.title}
                        </span>

                        <span
                          className={
                            habit.status === "completed"
                              ? "shrink-0 text-xs text-emerald-400"
                              : "shrink-0 text-xs text-amber-400"
                          }
                        >
                          {habit.status}
                        </span>
                      </div>
                    ))}
                  </>
                )}

              </div>

            </div>

          </div>

          {/* WEEKLY ACTIVITY */}
          <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-5">

            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">
                  Weekly activity
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Current stored habit status by date.
                </p>
              </div>

              <TrendingUp className="text-emerald-400" size={21} />
            </div>

            <div className="mt-7 flex h-48 items-end justify-between gap-3">

              {weeklyData.map((item) => (
                <div
                  key={item.day}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                >

                  <span className="text-[10px] text-slate-400">
                    {item.percentage}%
                  </span>

                  <div className="flex h-32 w-full items-end overflow-hidden rounded-lg bg-slate-800">

                    <div
                      className="w-full rounded-lg bg-gradient-to-t from-sky-600 to-emerald-400 transition-all"
                      style={{
                        height: `${item.percentage}%`,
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

              <p className="text-xs text-slate-400">
                Weekly average of available records
              </p>

              <p className="mt-1 text-2xl font-bold text-emerald-400">
                {weeklyAverage}%
              </p>

              <p className="mt-1 text-[11px] text-slate-500">
                Not a historical completion trend.
              </p>

            </div>

          </div>

        </section>

        {/* QUICK ACCESS */}
        <section>

          <h2 className="mb-4 text-lg font-bold">
            Your workspace
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

            <QuickCard
              href="/dashboard/habits"
              title="My Habits"
              description="Build and track your habits."
              icon={<CheckCircle2 size={20} />}
              color="text-emerald-400"
            />

            <QuickCard
              href="/dashboard/routine"
              title="My Routine"
              description="Organize your daily schedule."
              icon={<Clock3 size={20} />}
              color="text-sky-400"
            />

            <QuickCard
              href="/dashboard/tasks"
              title="My Tasks"
              description="Plan and manage your tasks."
              icon={<ListTodo size={20} />}
              color="text-purple-400"
            />

            <QuickCard
              href="/dashboard/challenges"
              title="Challenges"
              description="Push yourself and grow stronger."
              icon={<Trophy size={20} />}
              color="text-orange-400"
            />

          </div>

        </section>

        {/* FOOTER */}
        <div className="rounded-2xl border border-slate-700/70 bg-gradient-to-r from-[#142b28] to-[#111d2e] p-5">

          <div className="flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-3">
              <Sparkles size={22} className="text-emerald-400" />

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
              className="rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-[#071a12] hover:bg-emerald-400"
            >
              View habits
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}

// --------------------------------------
// REUSABLE STAT CARD
// --------------------------------------

function StatCard({
  title,
  value,
  subtitle,
  icon,
  color,
  bg,
}: {
  title: string;
  value: number;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-4 md:p-5">

      <div className="flex items-center justify-between gap-2">

        <p className="text-xs font-medium text-slate-400">
          {title}
        </p>

        <div className={`rounded-xl p-2.5 ${bg} ${color}`}>
          {icon}
        </div>

      </div>

      <h2 className="mt-4 text-2xl font-bold">
        {value}
      </h2>

      <p className="mt-1 text-xs text-slate-400">
        {subtitle}
      </p>

    </div>
  );
}

// --------------------------------------
// QUICK ACCESS CARD
// --------------------------------------

function QuickCard({
  href,
  title,
  description,
  icon,
  color,
}: {
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-slate-700/70 bg-[#111d2e] p-4 transition hover:-translate-y-1 hover:border-slate-500"
    >

      <div className="flex items-center justify-between">

        <div className={`rounded-xl bg-slate-800 p-3 ${color}`}>
          {icon}
        </div>

        <ArrowUpRight
          size={18}
          className="text-slate-500 transition group-hover:text-white"
        />

      </div>

      <h3 className="mt-4 font-semibold">
        {title}
      </h3>

      <p className="mt-1 text-xs text-slate-400">
        {description}
      </p>

    </Link>
  );
}
