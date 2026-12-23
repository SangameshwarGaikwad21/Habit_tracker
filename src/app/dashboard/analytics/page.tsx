
import { connection } from "next/server";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/get-current-user";
import HabitModel from "@/models/habit.models";
import TaskModel from "@/models/task.models";

export default function AnalyticsPage() {
  return (
    <Suspense fallback={<AnalyticsLoading />}>
      <AnalyticsContent />
    </Suspense>
  );
}

function AnalyticsLoading() {
  return (
    <main className="min-h-screen bg-[var(--page-bg)] p-5 text-[var(--text-primary)]">
      Loading analytics...
    </main>
  );
}

async function AnalyticsContent() {
  // Make this component request-dependent before reading cookies.
  await connection();

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  // Pass the authentication token to the helper.
  const user = await getCurrentUser(token);

  if (!user) {
    redirect("/login");
  }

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

  const cardClass =
    "rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] transition-colors duration-300";
  const mutedText = "text-[var(--text-secondary)]";
  const softBackground = "bg-[var(--input-bg)]";

  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-[var(--page-bg)] px-3 py-5 text-[var(--text-primary)] transition-colors duration-300 sm:px-5 sm:py-6 lg:px-8 lg:py-8">
      <div className="mx-auto w-full max-w-7xl space-y-5 sm:space-y-7 lg:space-y-8">

        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent)] sm:text-sm">
            Personal Growth
          </p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Analytics
          </h1>
          <p className={`max-w-2xl text-sm leading-relaxed sm:text-base ${mutedText}`}>
            Track your progress and see how consistently you are building better habits.
          </p>
        </header>

        <section className={`${cardClass} p-4 sm:p-6 lg:p-8`}>
          <div className="flex flex-col gap-5 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between sm:gap-7">
            <div className="min-w-0 space-y-2 sm:space-y-3">
              <p className={`text-sm font-medium ${mutedText}`}>
                Overall Completion
              </p>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                {overallPercent}%
              </h2>
              <p className={`text-sm ${mutedText}`}>
                {totalCompleted} of {totalItems} activities completed
              </p>
            </div>

            <div
              className="flex h-24 w-24 shrink-0 items-center justify-center self-center rounded-full sm:h-28 sm:w-28"
              style={{
                background: `conic-gradient(var(--accent) ${overallPercent * 3.6}deg, var(--input-bg) 0deg)`,
              }}
              role="img"
              aria-label={`${overallPercent}% overall completion`}
            >
              <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-[var(--card-bg)] sm:h-[88px] sm:w-[88px]">
                <span className="text-xl font-bold text-[var(--accent)] sm:text-2xl">
                  {overallPercent}%
                </span>
              </div>
            </div>
          </div>

          <div className={`mt-6 h-2.5 w-full overflow-hidden rounded-full sm:mt-8 ${softBackground}`}>
            <div
              className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </section>

        <section className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          <div className={`${cardClass} p-4 sm:p-6 hover:border-[var(--accent)]`}>
            <div className="flex items-center justify-between gap-3">
              <p className={`text-sm ${mutedText}`}>Total Habits</p>
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${softBackground} text-xl text-[var(--accent)] sm:h-10 sm:w-10`}>
                ↗
              </div>
            </div>
            <h3 className="mt-4 text-3xl font-bold sm:mt-5 sm:text-4xl">
              {habits.length}
            </h3>
          </div>

          <div className={`${cardClass} p-4 sm:p-6 hover:border-[var(--accent)]`}>
            <div className="flex items-center justify-between gap-3">
              <p className={`text-sm ${mutedText}`}>Total Tasks</p>
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${softBackground} text-xl text-[var(--accent)] sm:h-10 sm:w-10`}>
                ✓
              </div>
            </div>
            <h3 className="mt-4 text-3xl font-bold sm:mt-5 sm:text-4xl">
              {tasks.length}
            </h3>
          </div>

          <div className={`${cardClass} p-4 sm:p-6 hover:border-[var(--accent)] min-[420px]:col-span-2 lg:col-span-1`}>
            <div className="flex items-center justify-between gap-3">
              <p className={`text-sm ${mutedText}`}>Completed Activities</p>
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${softBackground} text-xl text-[var(--accent)] sm:h-10 sm:w-10`}>
                ✓
              </div>
            </div>
            <h3 className="mt-4 text-3xl font-bold text-[var(--accent)] sm:mt-5 sm:text-4xl">
              {totalCompleted}
            </h3>
          </div>
        </section>

        <section className="space-y-4 sm:space-y-5">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">
              Performance Breakdown
            </h2>
            <p className={`mt-2 text-sm ${mutedText}`}>
              Check your habit and task completion separately.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-5 lg:grid-cols-2">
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
                  className={`${cardClass} min-w-0 space-y-5 p-4 hover:border-[var(--accent)] sm:space-y-6 sm:p-6`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${softBackground} text-xl font-bold text-[var(--accent)] sm:h-14 sm:w-14 sm:text-2xl`}>
                        {icon}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-base font-semibold sm:text-lg">
                          {name}
                        </h3>
                        <p className={`text-xs sm:text-sm ${mutedText}`}>
                          {items.length} total
                        </p>
                      </div>
                    </div>

                    <span className="text-2xl font-bold text-[var(--accent)] sm:text-3xl">
                      {percent}%
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                      <span className={mutedText}>
                        Completion Progress
                      </span>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {done}/{items.length}
                      </span>
                    </div>

                    <div className={`h-2.5 w-full overflow-hidden rounded-full ${softBackground}`}>
                      <div
                        className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>

                  <div className="border-t border-[var(--border-color)] pt-4 sm:pt-5">
                    {items.length ? (
                      <p className={`text-sm ${mutedText}`}>
                        <span className="font-semibold text-[var(--text-primary)]">
                          {done}
                        </span>{" "}
                        of {items.length} {name.toLowerCase()} completed
                      </p>
                    ) : (
                      <p className={`text-sm leading-relaxed ${mutedText}`}>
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
