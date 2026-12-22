import React from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/get-current-user";
import HabitModel from "@/models/habit.models";
import TaskModel from "@/models/task.models";

export default async function AnalyticsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const [habits, tasks] = await Promise.all([
    HabitModel.find({ userId: user._id }).select("status").lean(),
    TaskModel.find({ userId: user._id }).select("status").lean(),
  ]);

  const groups = [
    { name: "Habits", items: habits, icon: "↗" },
    { name: "Tasks", items: tasks, icon: "✓" },
  ];

  const totalItems = habits.length + tasks.length;

  const totalCompleted = [...habits, ...tasks].filter(
    (item) => item.status === "completed"
  ).length;

  const overallPercent = totalItems
    ? Math.round((totalCompleted / totalItems) * 100)
    : 0;

  return (
    <main className="min-h-screen w-full bg-[#0b1220] px-4 py-8 text-white sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-400">
            Personal Growth
          </p>

          <h1 className="text-3xl font-bold tracking-tight">
            Analytics
          </h1>

          <p className="text-base text-slate-400">
            Track your progress and see how consistently you are building better habits.
          </p>
        </div>

        {/* Overall Completion */}
        <section className="rounded-2xl border border-[#26364a] bg-[#111d2d] p-6 sm:p-8">

          <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-center">

            <div className="space-y-3">
              <p className="text-sm font-medium text-slate-400">
                Overall Completion
              </p>

              <h2 className="text-5xl font-bold tracking-tight">
                {overallPercent}%
              </h2>

              <p className="text-sm text-slate-400">
                {totalCompleted} of {totalItems} activities completed
              </p>
            </div>

            {/* Circular Progress */}
            <div
              className="flex h-28 w-28 shrink-0 items-center justify-center self-center rounded-full"
              style={{
                background: `conic-gradient(#38bdf8 ${overallPercent * 3.6}deg, #24364b 0deg)`,
              }}
            >
              <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-[#111d2d]">
                <span className="text-2xl font-bold text-sky-400">
                  {overallPercent}%
                </span>
              </div>
            </div>

          </div>

          {/* Progress Bar */}
          <div className="mt-8 h-2.5 w-full overflow-hidden rounded-full bg-[#24364b]">
            <div
              className="h-full rounded-full bg-sky-400 transition-all duration-500"
              style={{ width: `${overallPercent}%` }}
            />
          </div>

        </section>

        {/* Statistics Cards */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {/* Habits */}
          <div className="rounded-2xl border border-[#26364a] bg-[#111d2d] p-6 transition-all hover:border-sky-400/40">

            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Total Habits
              </p>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-xl text-sky-400">
                ↗
              </div>
            </div>

            <h3 className="mt-5 text-4xl font-bold">
              {habits.length}
            </h3>

          </div>

          {/* Tasks */}
          <div className="rounded-2xl border border-[#26364a] bg-[#111d2d] p-6 transition-all hover:border-sky-400/40">

            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Total Tasks
              </p>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-xl text-sky-400">
                ✓
              </div>
            </div>

            <h3 className="mt-5 text-4xl font-bold">
              {tasks.length}
            </h3>

          </div>

          {/* Completed */}
          <div className="rounded-2xl border border-[#26364a] bg-[#111d2d] p-6 transition-all hover:border-sky-400/40 sm:col-span-2 lg:col-span-1">

            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Completed Activities
              </p>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-xl text-sky-400">
                ✓
              </div>
            </div>

            <h3 className="mt-5 text-4xl font-bold text-sky-400">
              {totalCompleted}
            </h3>

          </div>

        </section>

        {/* Performance Breakdown */}
        <section className="space-y-5">

          <div>
            <h2 className="text-2xl font-bold">
              Performance Breakdown
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Check your habit and task completion separately.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

            {groups.map(({ name, items, icon }) => {

              const done = items.filter(
                (item) => item.status === "completed"
              ).length;

              const percent = items.length
                ? Math.round((done / items.length) * 100)
                : 0;

              return (
                <article
                  key={name}
                  className="space-y-6 rounded-2xl border border-[#26364a] bg-[#111d2d] p-6 transition-all hover:border-sky-400/40"
                >

                  {/* Card Header */}
                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-4">

                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-sky-500/10 text-2xl font-bold text-sky-400">
                        {icon}
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold">
                          {name}
                        </h3>

                        <p className="text-sm text-slate-400">
                          {items.length} total
                        </p>
                      </div>

                    </div>

                    <span className="text-3xl font-bold text-sky-400">
                      {percent}%
                    </span>

                  </div>

                  {/* Progress */}
                  <div className="space-y-3">

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">
                        Completion Progress
                      </span>

                      <span className="font-semibold text-white">
                        {done}/{items.length}
                      </span>
                    </div>

                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#24364b]">
                      <div
                        className="h-full rounded-full bg-sky-400 transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>

                  </div>

                  {/* Footer */}
                  <div className="border-t border-[#26364a] pt-5">

                    {items.length ? (
                      <p className="text-sm text-slate-400">
                        <span className="font-semibold text-white">
                          {done}
                        </span>{" "}
                        of {items.length} {name.toLowerCase()} completed
                      </p>
                    ) : (
                      <p className="text-sm text-slate-400">
                        No {name.toLowerCase()} yet. Add one to see your progress.
                      </p>
                    )}

                  </div>

                </article>
              );
            })}

          </div>

        </section>

      </div>

    </main>
  );
}