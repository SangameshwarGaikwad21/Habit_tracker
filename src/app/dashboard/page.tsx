
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchHabits } from "@/redux/fetures/habit.slice";
import { fetchTasks } from "@/redux/fetures/task.Slice";

import {
  CalendarDays,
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

  const { user } = useAppSelector((state) => state.auth);

  const {
    habits,
    isFetching: habitsLoading,
    error: habitError,
  } = useAppSelector((state) => state.habit);

  const {
    tasks,
    isLoading: tasksLoading,
    error: taskError,
  } = useAppSelector((state) => state.task);

  // CALENDAR STATE
// CALENDAR STATE
const [today, setToday] = useState<Date>(
  new Date(2000, 0, 1)
);

const [currentMonth, setCurrentMonth] = useState<Date>(
  new Date(2000, 0, 1)
);

const [selectedDate, setSelectedDate] = useState<string>(
  getDateKey(new Date(2000, 0, 1))
);

useEffect(() => {
  const currentDate = new Date();

  setToday(currentDate);

  setCurrentMonth(
    new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      1
    )
  );

  setSelectedDate(getDateKey(currentDate));
}, []);

  // FETCH DATA
  useEffect(() => {
    dispatch(fetchHabits());
    dispatch(fetchTasks());
  }, [dispatch]);

  // --------------------------------------
  // THEME CLASSES
  // --------------------------------------

  const cardClass =
    "rounded-2xl border border-[#F2DED3] bg-white shadow-[0_4px_20px_rgba(201,107,80,0.04)] transition-colors duration-300";

  const mutedText = "text-[#918078]";

  const softBackground = "bg-[#FFF1E9]";

  const borderClass = "border-[#F2DED3]";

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

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status !== "completed"
  ).length;

  const taskProgress =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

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

  const selectedPending =
    selectedHabits.length - selectedCompleted;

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
  // WEEKLY HABIT DATA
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
          getDateKey(
            getLocalDate(new Date(habit.date))
          ) === dateKey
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
    <main className="min-h-full w-full min-w-0 overflow-x-hidden bg-[#FFF7F1] text-[#40332F] transition-colors duration-300">

      <div className="mx-auto w-full max-w-7xl space-y-4 sm:space-y-6">

        {/* HEADER */}
        <header className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-[#C96B50]">
              <Sun size={16} />
              {formatDate(today)}
            </div>

            <h1 className="break-words text-2xl font-bold sm:text-3xl">
              Good day, {firstName}! 👋
            </h1>

            <p className={`mt-2 text-sm ${mutedText}`}>
              Every small step takes you closer to your goals.
            </p>
          </div>

          <div className={`flex w-full max-w-full items-center gap-2 rounded-xl border ${borderClass} ${softBackground} px-3 py-2.5 text-xs sm:w-auto sm:px-4 sm:py-3 sm:text-sm`}>
            <Sparkles size={18} className="text-[#C96B50]" />
            <span className={`text-sm ${mutedText}`}>
              Your productivity space
            </span>
          </div>

        </header>

        {/* ERROR */}
        {hasError && (
          <div className="rounded-xl border border-[#E9B5A8] bg-[#FFF0EC] p-3 text-sm text-[#C65B4A]">
            {habitError || taskError}
          </div>
        )}

        {/* LOADING */}
        {isLoading && (
          <div className={`flex items-center gap-2 text-sm ${mutedText}`}>
            <Loader2 size={16} className="animate-spin" />
            Refreshing your dashboard data...
          </div>
        )}

        {/* STATISTICS */}
        <section className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Habits"
            value={totalHabits}
            subtitle="Your tracked habits"
            icon={<Target size={20} />}
            color="text-[#C96B50]"
            bg="bg-[#FFE0D0]"
          />

          <StatCard
            title="Completed"
            value={completedHabits}
            subtitle="Currently completed"
            icon={<CheckCircle2 size={20} />}
            color="text-[#6EAA7B]"
            bg="bg-[#E5F2E5]"
          />

          <StatCard
            title="Pending Habits"
            value={pendingHabits}
            subtitle="Waiting for completion"
            icon={<Clock3 size={20} />}
            color="text-[#C58B36]"
            bg="bg-[#FFF0D5]"
          />

          <StatCard
            title="Total Tasks"
            value={totalTasks}
            subtitle={`${completedTasks} completed · ${pendingTasks} pending`}
            icon={<ListTodo size={20} />}
            color="text-[#C96B50]"
            bg="bg-[#FCE5D7]"
          />

        </section>

        {/* ALL HABITS */}
        <section className={`${cardClass} min-w-0 p-4 sm:p-5`}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">All Habits</h2>
              <p className={`mt-1 text-xs ${mutedText}`}>View every habit in your workspace and its current status.</p>
            </div>
            <Link href="/dashboard/habits" className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F08068] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#DE7059] sm:px-4">
              Manage habits <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="mb-5 grid grid-cols-3 gap-2 sm:gap-3">
            <div className={`rounded-xl ${softBackground} p-3`}>
              <p className={`text-[11px] ${mutedText}`}>Total</p><p className="mt-1 text-xl font-bold">{totalHabits}</p>
            </div>
            <div className="rounded-xl bg-[#E5F2E5] p-3">
              <p className="text-[11px] text-[#6EAA7B]">Completed</p><p className="mt-1 text-xl font-bold text-[#6EAA7B]">{completedHabits}</p>
            </div>
            <div className="rounded-xl bg-[#FFF0D5] p-3">
              <p className="text-[11px] text-[#C58B36]">Pending</p><p className="mt-1 text-xl font-bold text-[#C58B36]">{pendingHabits}</p>
            </div>
          </div>
          {habitsLoading ? (
            <div className={`flex items-center justify-center gap-2 py-10 text-sm ${mutedText}`}><Loader2 size={16} className="animate-spin" /> Loading your habits...</div>
          ) : habits.length === 0 ? (
            <div className={`rounded-xl border border-dashed ${borderClass} px-4 py-10 text-center`}>
              <Target size={28} className={`mx-auto ${mutedText}`} />
              <p className="mt-3 text-sm font-semibold">No habits yet</p>
              <p className={`mt-1 text-xs ${mutedText}`}>Create your first habit to see it here.</p>
              <Link href="/dashboard/habits" className="mt-4 inline-flex text-sm font-semibold text-[#C96B50] hover:text-[#DE7059]">Create a habit <ArrowUpRight size={15} className="ml-1" /></Link>
            </div>
          ) : (
            <div className="space-y-3">
              {habits.map((habit) => {
                const isCompleted = habit.status === "completed";
                const habitDate = habit.date ? new Date(habit.date) : null;
                const formattedHabitDate = habitDate && !Number.isNaN(habitDate.getTime())
                  ? habitDate.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
                  : "Date not available";
                return (
                  <div key={habit._id} className={`flex flex-col gap-3 rounded-xl border ${borderClass} ${softBackground} p-4 sm:flex-row sm:items-center sm:justify-between`}>
                    <div className="flex min-w-0 items-start gap-3">
                      <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${isCompleted ? "bg-[#E5F2E5] text-[#6EAA7B]" : "bg-[#FFF0D5] text-[#C58B36]"}`}>
                        {isCompleted ? <CheckCircle2 size={18} /> : <Clock3 size={18} />}
                      </div>
                      <div className="min-w-0">
                        <p className={`break-words text-sm font-semibold ${isCompleted ? "text-[#918078] line-through" : "text-[#40332F]"}`}>{habit.title}</p>
                        <p className={`mt-1 text-xs ${mutedText}`}>{formattedHabitDate}</p>
                      </div>
                    </div>
                    <span className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${isCompleted ? "bg-[#E5F2E5] text-[#6EAA7B]" : "bg-[#FFF0D5] text-[#C58B36]"}`}>{isCompleted ? "Completed" : "Pending"}</span>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* ALL TASKS */}
        <section className={`${cardClass} min-w-0 p-4 sm:p-5`}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">All Tasks</h2>
              <p className={`mt-1 text-xs ${mutedText}`}>
                View every task in your workspace and its current status.
              </p>
            </div>

            <Link
              href="/dashboard/tasks"
              className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F08068] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#DE7059] sm:px-4"
            >
              Manage tasks
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="mb-5 grid grid-cols-3 gap-2 sm:gap-3">
            <div className={`rounded-xl ${softBackground} p-3`}>
              <p className={`text-[11px] ${mutedText}`}>Total</p>
              <p className="mt-1 text-xl font-bold">{totalTasks}</p>
            </div>

            <div className={`rounded-xl bg-[#E5F2E5] p-3`}>
              <p className="text-[11px] text-[#6EAA7B]">Completed</p>
              <p className="mt-1 text-xl font-bold text-[#6EAA7B]">
                {completedTasks}
              </p>
            </div>

            <div className={`rounded-xl bg-[#FFF0D5] p-3`}>
              <p className="text-[11px] text-[#C58B36]">Pending</p>
              <p className="mt-1 text-xl font-bold text-[#C58B36]">
                {pendingTasks}
              </p>
            </div>
          </div>

          {tasksLoading ? (
            <div className={`flex items-center justify-center gap-2 py-10 text-sm ${mutedText}`}>
              <Loader2 size={16} className="animate-spin" />
              Loading your tasks...
            </div>
          ) : tasks.length === 0 ? (
            <div className={`rounded-xl border border-dashed ${borderClass} px-4 py-10 text-center`}>
              <ListTodo size={28} className={`mx-auto ${mutedText}`} />
              <p className="mt-3 text-sm font-semibold">No tasks yet</p>
              <p className={`mt-1 text-xs ${mutedText}`}>
                Create your first task to see it here.
              </p>
              <Link
                href="/dashboard/tasks"
                className="mt-4 inline-flex text-sm font-semibold text-[#C96B50] hover:text-[#DE7059]"
              >
                Create a task
                <ArrowUpRight size={15} className="ml-1" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {tasks.map((task) => {
                const isCompleted = task.status === "completed";
                const taskDate = task.date ? new Date(task.date) : null;
                const formattedTaskDate =
                  taskDate && !Number.isNaN(taskDate.getTime())
                    ? taskDate.toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })
                    : "Date not available";

                return (
                  <div
                    key={task._id}
                    className={`flex flex-col gap-3 rounded-xl border ${borderClass} ${softBackground} p-4 sm:flex-row sm:items-center sm:justify-between`}
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          isCompleted
                            ? "bg-[#E5F2E5] text-[#6EAA7B]"
                            : "bg-[#FFF0D5] text-[#C58B36]"
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 size={18} />
                        ) : (
                          <Clock3 size={18} />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p
                          className={`break-words text-sm font-semibold ${
                            isCompleted
                              ? "text-[#918078] line-through"
                              : "text-[#40332F]"
                          }`}
                        >
                          {task.title}
                        </p>
                        <p className={`mt-1 text-xs ${mutedText}`}>
                          {formattedTaskDate}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        isCompleted
                          ? "bg-[#E5F2E5] text-[#6EAA7B]"
                          : "bg-[#FFF0D5] text-[#C58B36]"
                      }`}
                    >
                      {isCompleted ? "Completed" : "Pending"}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* TASK PROGRESS */}
        <section className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-3">

          {/* TASK COMPLETION PROGRESS */}
          <div className={`${cardClass} p-5 lg:col-span-2`}>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Task completion progress</h2>
                <p className={`mt-1 text-xs ${mutedText}`}>
                  Based on your currently stored task statuses.
                </p>
              </div>
              <TrendingUp className="text-[#C96B50]" size={21} />
            </div>

            <div className="mt-6 flex flex-wrap items-end justify-between gap-3 sm:mt-7">
              <div>
                <h3 className="text-3xl font-bold sm:text-4xl">{taskProgress}%</h3>
                <p className={`mt-2 text-xs ${mutedText}`}>Completion ratio</p>
              </div>
              <span className="text-sm font-medium text-[#C96B50]">
                {completedTasks} / {totalTasks} tasks
              </span>
            </div>

            <div className={`mt-5 h-3 overflow-hidden rounded-full ${softBackground}`}>
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F5A18A] to-[#F5B29B] transition-all duration-500"
                style={{ width: `${taskProgress}%` }}
              />
            </div>

            <div className={`mt-4 flex justify-between text-xs ${mutedText}`}>
              <span>0%</span>
              <span>100%</span>
            </div>

            {totalTasks === 0 && (
              <p className={`mt-4 text-xs ${mutedText}`}>
                Create your first task to start tracking your progress.
              </p>
            )}

            <Link
              href="/dashboard/tasks"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#C96B50] hover:text-[#DE7059]"
            >
              Manage tasks
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* TASK SUMMARY */}
          <div className={`${cardClass} min-w-0 p-4 sm:p-5`}>
            <h2 className="text-lg font-bold">Task summary</h2>
            <p className={`mt-1 text-xs ${mutedText}`}>Your current task status.</p>

            <div className="mt-6 space-y-5">
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className={mutedText}>Completed</span>
                  <span className="font-semibold text-[#6EAA7B]">{completedTasks}</span>
                </div>
                <div className={`h-2 overflow-hidden rounded-full ${softBackground}`}>
                  <div
                    className="h-full bg-[#6EAA7B] transition-all duration-500"
                    style={{ width: `${taskProgress}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className={mutedText}>Pending</span>
                  <span className="font-semibold text-[#C58B36]">{pendingTasks}</span>
                </div>
                <div className={`h-2 overflow-hidden rounded-full ${softBackground}`}>
                  <div
                    className="h-full bg-[#E6AC50] transition-all duration-500"
                    style={{ width: `${totalTasks ? (pendingTasks / totalTasks) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </div>

            <div className={`mt-7 rounded-xl border ${borderClass} ${softBackground} p-4`}>
              <p className={`text-xs ${mutedText}`}>Total tracked tasks</p>
              <p className="mt-1 text-2xl font-bold">{totalTasks}</p>
            </div>
          </div>
        </section>

        {/* DAILY PROGRESS */}
        <section className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-3">

          {/* HABIT PROGRESS */}
          <div className={`${cardClass} p-5 lg:col-span-2`}>

            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">
                  Habit completion progress
                </h2>

                <p className={`mt-1 text-xs ${mutedText}`}>
                  Based on your currently stored habit statuses.
                </p>
              </div>

              <TrendingUp className="text-[#C96B50]" size={21} />
            </div>

            <div className="mt-6 flex flex-wrap items-end justify-between gap-3 sm:mt-7">

              <div>
                <h3 className="text-3xl font-bold sm:text-4xl">
                  {habitProgress}%
                </h3>

                <p className={`mt-2 text-xs ${mutedText}`}>
                  Completion ratio
                </p>
              </div>

              <span className="text-sm font-medium text-[#C96B50]">
                {completedHabits} / {totalHabits} habits
              </span>

            </div>

            <div className={`mt-5 h-3 overflow-hidden rounded-full ${softBackground}`}>
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F5A18A] to-[#F5B29B] transition-all duration-500"
                style={{ width: `${habitProgress}%` }}
              />
            </div>

            <div className={`mt-4 flex justify-between text-xs ${mutedText}`}>
              <span>0%</span>
              <span>100%</span>
            </div>

            {totalHabits === 0 && (
              <p className={`mt-4 text-xs ${mutedText}`}>
                Add your first habit to start tracking your progress.
              </p>
            )}

            <Link
              href="/dashboard/habits"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#C96B50] hover:text-[#DE7059]"
            >
              Manage habits
              <ArrowUpRight size={16} />
            </Link>

          </div>

          {/* HABIT SUMMARY */}
          <div className={`${cardClass} min-w-0 p-4 sm:p-5`}>

            <h2 className="text-lg font-bold">
              Habit summary
            </h2>

            <p className={`mt-1 text-xs ${mutedText}`}>
              Your current habit status.
            </p>

            <div className="mt-6 space-y-5">

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className={mutedText}>Completed</span>
                  <span className="font-semibold text-[#6EAA7B]">
                    {completedHabits}
                  </span>
                </div>

                <div className={`h-2 overflow-hidden rounded-full ${softBackground}`}>
                  <div
                    className="h-full bg-[#6EAA7B]"
                    style={{
                      width: `${
                        totalHabits
                          ? (completedHabits / totalHabits) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className={mutedText}>Pending</span>
                  <span className="font-semibold text-[#C58B36]">
                    {pendingHabits}
                  </span>
                </div>

                <div className={`h-2 overflow-hidden rounded-full ${softBackground}`}>
                  <div
                    className="h-full bg-[#E6AC50]"
                    style={{
                      width: `${
                        totalHabits
                          ? (pendingHabits / totalHabits) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

            </div>

            <div className={`mt-7 rounded-xl border ${borderClass} ${softBackground} p-4`}>
              <p className={`text-xs ${mutedText}`}>
                Total tracked habits
              </p>

              <p className="mt-1 text-2xl font-bold">
                {totalHabits}
              </p>
            </div>

          </div>

        </section>

        {/* CALENDAR AND WEEKLY DATA */}
        <section className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">

          {/* CALENDAR */}
          <div className={`${cardClass} min-w-0 p-4 sm:p-5`}>

            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">
                  Activity calendar
                </h2>

                <p className={`mt-1 text-xs ${mutedText}`}>
                  Explore dates and their stored habits.
                </p>
              </div>

              <CalendarDays className="text-[#C96B50]" size={21} />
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
                  className={`rounded-lg border ${borderClass} p-2 transition hover:bg-[#FFF1E9]`}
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
                  className={`rounded-lg border ${borderClass} px-3 text-xs transition hover:bg-[#FFF1E9]`}
                >
                  Today
                </button>

                <button
                  type="button"
                  onClick={goToNextMonth}
                  className={`rounded-lg border ${borderClass} p-2 transition hover:bg-[#FFF1E9]`}
                  aria-label="Next month"
                >
                  <ChevronRight size={17} />
                </button>

              </div>

            </div>

            <div className="mt-5 grid grid-cols-7 gap-1 sm:gap-1.5">

              {weekdays.map((day) => (
                <div
                  key={day}
                  className={`py-2 text-center text-xs font-semibold ${mutedText}`}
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
                    aria-pressed={isSelected(day)}
                    className={`
                      relative flex aspect-square flex-col items-center justify-center
                      rounded-lg text-[11px] font-medium transition sm:rounded-xl sm:text-xs
                      ${
                        isSelected(day)
                          ? "bg-[#F08068] text-white"
                          : isToday(day)
                            ? "border border-[#F08068] text-[#C96B50]"
                            : `text-[#40332F] hover:bg-[#FFF1E9]`
                      }
                    `}
                  >
                    {day}

                    {dateHabits.length > 0 && (
                      <span
                        className={`absolute bottom-1 h-1 w-1 rounded-full ${
                          allCompleted
                            ? "bg-[#6EAA7B]"
                            : "bg-[#E6AC50]"
                        }`}
                      />
                    )}

                  </button>
                );
              })}

            </div>

            <div className={`mt-5 border-t ${borderClass} pt-4`}>

              <p className="text-xs font-semibold">
                Selected date: {formatDate(selectedDateObject)}
              </p>

              <div className="mt-4 space-y-3">

                {selectedHabits.length === 0 ? (
                  <p className={`text-xs ${mutedText}`}>
                    No habits are associated with this date.
                  </p>
                ) : (
                  <>
                    <div className="flex justify-between text-xs">
                      <span className={mutedText}>
                        Completion
                      </span>

                      <span className="font-semibold text-[#C96B50]">
                        {selectedProgress}%
                      </span>
                    </div>

                    <div className={`h-2 overflow-hidden rounded-full ${softBackground}`}>
                      <div
                        className="h-full rounded-full bg-[#6EAA7B]"
                        style={{
                          width: `${selectedProgress}%`,
                        }}
                      />
                    </div>

                    <p className={`text-xs ${mutedText}`}>
                      {selectedCompleted} completed · {selectedPending} pending
                    </p>

                    {selectedHabits.map((habit) => (
                      <div
                        key={habit._id}
                        className={`flex items-center justify-between gap-3 rounded-lg ${softBackground} p-3`}
                      >
                        <span className="min-w-0 truncate text-xs font-medium">
                          {habit.title}
                        </span>

                        <span
                          className={
                            habit.status === "completed"
                              ? "shrink-0 text-xs text-[#6EAA7B]"
                              : "shrink-0 text-xs text-[#C58B36]"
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
          <div className={`${cardClass} min-w-0 p-4 sm:p-5`}>

            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">
                  Weekly activity
                </h2>

                <p className={`mt-1 text-xs ${mutedText}`}>
                  Current stored habit status by date.
                </p>
              </div>

              <TrendingUp className="text-[#6EAA7B]" size={21} />
            </div>

            <div className="mt-7 flex h-44 items-end justify-between gap-1.5 sm:h-48 sm:gap-3">

              {weeklyData.map((item) => (
                <div
                  key={item.day}
                  className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2 sm:gap-3"
                >

                  <span className={`text-[10px] ${mutedText}`}>
                    {item.percentage}%
                  </span>

                  <div className={`flex h-28 w-full items-end overflow-hidden rounded-lg sm:h-32 ${softBackground}`}>
                    <div
                      className="w-full rounded-lg bg-gradient-to-t from-[#DE7059] to-[#F5B29B] transition-all"
                      style={{
                        height: `${item.percentage}%`,
                      }}
                    />
                  </div>

                  <span className={`text-[11px] ${mutedText}`}>
                    {item.day}
                  </span>

                </div>
              ))}

            </div>

            <div className={`mt-6 rounded-xl border ${borderClass} ${softBackground} p-4`}>

              <p className={`text-xs ${mutedText}`}>
                Weekly average of available records
              </p>

              <p className="mt-1 text-2xl font-bold text-[#6EAA7B]">
                {weeklyAverage}%
              </p>

              <p className={`mt-1 text-[11px] ${mutedText}`}>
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
              color="text-[#6EAA7B]"
            />

            <QuickCard
              href="/dashboard/routine"
              title="My Routine"
              description="Organize your daily schedule."
              icon={<Clock3 size={20} />}
              color="text-[#C96B50]"
            />

            <QuickCard
              href="/dashboard/tasks"
              title="My Tasks"
              description="Plan and manage your tasks."
              icon={<ListTodo size={20} />}
              color="text-[#C96B50]"
            />

            <QuickCard
              href="/dashboard/challenges"
              title="Challenges"
              description="Push yourself and grow stronger."
              icon={<Trophy size={20} />}
              color="text-[#C58B36]"
            />

          </div>

        </section>

        {/* FOOTER */}
        <div className={`${cardClass} bg-gradient-to-r from-[#FFE0D0] to-white p-4 sm:p-5`}>

          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">

            <div className="flex min-w-0 items-start gap-3 sm:items-center">
              <Sparkles size={22} className="text-[#C96B50]" />

              <div>
                <h3 className="font-semibold">
                  Progress over perfection.
                </h3>

                <p className={`mt-1 text-xs ${mutedText}`}>
                  Show up today. Your future self will thank you.
                </p>
              </div>
            </div>

            <Link
              href="/dashboard/habits"
              className="rounded-xl bg-[#F08068] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#DE7059]"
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
    <div className="rounded-2xl border border-[#F2DED3] bg-white p-4 transition-colors duration-300 md:p-5">

      <div className="flex items-center justify-between gap-2">

        <p className="min-w-0 break-words text-xs font-medium text-[#918078]">
          {title}
        </p>

        <div className={`rounded-xl p-2.5 ${bg} ${color}`}>
          {icon}
        </div>

      </div>

      <h2 className="mt-4 text-2xl font-bold">
        {value}
      </h2>

      <p className="mt-1 text-xs text-[#918078]">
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
      className="group rounded-2xl border border-[#F2DED3] bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#F08068]"
    >

      <div className="flex items-center justify-between">

        <div className={`rounded-xl bg-[#FFF1E9] p-3 ${color}`}>
          {icon}
        </div>

        <ArrowUpRight
          size={18}
          className="text-[#918078] transition group-hover:text-[#C96B50]"
        />

      </div>

      <h3 className="mt-4 font-semibold">
        {title}
      </h3>

      <p className="mt-1 text-xs text-[#918078]">
        {description}
      </p>

    </Link>
  );
}
