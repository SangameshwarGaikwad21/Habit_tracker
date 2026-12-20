
"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";

import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from "@/redux/fetures/task.Slice";

import {
  Plus,
  Trash2,
  Pencil,
  Check,
  X,
  ClipboardList,
  Loader2,
  ListTodo,
  CheckCircle2,
  Clock3,
  Sparkles,
} from "lucide-react";

export default function TasksPage() {
  const dispatch = useAppDispatch();

  const { tasks, isLoading, error } = useAppSelector(
    (state) => state.task
  );

  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");

  // Fetch tasks
  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  // Create task
  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      await dispatch(createTask(title.trim())).unwrap();
      setTitle("");
    } catch (error) {
      console.error(error);
    }
  };

  // Update task
  const handleUpdateTask = async (id: string) => {
    if (!editTitle.trim()) return;

    try {
      await dispatch(
        updateTask({
          id,
          title: editTitle.trim(),
        })
      ).unwrap();

      setEditId(null);
      setEditTitle("");
    } catch (error) {
      console.error(error);
    }
  };

  // Delete task
  const handleDeleteTask = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await dispatch(deleteTask(id)).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  const totalTasks = tasks.length;

  // Your current backend does not have a completed field.
  const completedTasks = 0;
  const pendingTasks = totalTasks;

  return (
    <main className="flex h-full min-h-0 flex-col overflow-hidden bg-[#0b1220] p-4 text-white md:p-6">

      {/* MAIN CONTAINER */}
      <div className="mx-auto flex h-full min-h-0 w-full max-w-7xl flex-col">

        {/* HEADER */}
        <header className="mb-5 flex shrink-0 items-center justify-between gap-4">

          <div>
            <div className="mb-1 flex items-center gap-2">
              <ListTodo size={15} className="text-sky-400" />

              <p className="text-xs font-bold tracking-[0.15em] text-sky-400">
                TASK MANAGEMENT
              </p>
            </div>

            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
              My Tasks
            </h1>

            <p className="mt-1 text-xs text-slate-400 md:text-sm">
              Stay organized and make every day productive.
            </p>
          </div>

          <div className="hidden items-center gap-2 rounded-xl border border-slate-700 bg-[#111d2e] px-4 py-3 sm:flex">
            <Sparkles size={17} className="text-sky-400" />

            <span className="text-sm font-medium text-slate-300">
              Daily Planner
            </span>
          </div>

        </header>

        {/* STATISTICS */}
        <section className="mb-5 grid shrink-0 grid-cols-3 gap-3">

          {/* TOTAL */}
          <div className="rounded-xl border border-slate-700/70 bg-[#111d2e] p-3 md:p-4">
            <div className="flex items-center justify-between gap-1">
              <p className="text-[11px] font-medium text-slate-400 md:text-sm">
                Total Tasks
              </p>

              <ClipboardList
                size={19}
                className="shrink-0 text-sky-400"
              />
            </div>

            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              {totalTasks}
            </h2>

            <p className="mt-1 hidden text-xs text-slate-500 sm:block">
              All your tasks
            </p>
          </div>

          {/* COMPLETED */}
          <div className="rounded-xl border border-slate-700/70 bg-[#111d2e] p-3 md:p-4">
            <div className="flex items-center justify-between gap-1">
              <p className="text-[11px] font-medium text-slate-400 md:text-sm">
                Completed
              </p>

              <CheckCircle2
                size={19}
                className="shrink-0 text-emerald-400"
              />
            </div>

            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              {completedTasks}
            </h2>

            <p className="mt-1 hidden text-xs text-slate-500 sm:block">
              Tasks finished
            </p>
          </div>

          {/* PENDING */}
          <div className="rounded-xl border border-slate-700/70 bg-[#111d2e] p-3 md:p-4">
            <div className="flex items-center justify-between gap-1">
              <p className="text-[11px] font-medium text-slate-400 md:text-sm">
                Pending
              </p>

              <Clock3
                size={19}
                className="shrink-0 text-amber-400"
              />
            </div>

            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              {pendingTasks}
            </h2>

            <p className="mt-1 hidden text-xs text-slate-500 sm:block">
              Tasks remaining
            </p>
          </div>

        </section>

        {/* ADD TASK */}
        <section className="mb-5 shrink-0 rounded-xl border border-slate-700/70 bg-[#111d2e] p-4">

          <div className="mb-3">
            <h2 className="text-base font-semibold md:text-lg">
              Add New Task
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              What do you want to accomplish today?
            </p>
          </div>

          <form
            onSubmit={handleCreateTask}
            className="flex flex-col gap-2 sm:flex-row"
          >

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Write your next task..."
              maxLength={200}
              className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-[#1b2739] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400 focus:ring-2 focus:ring-sky-400/10"
            />

            <button
              type="submit"
              disabled={!title.trim() || isLoading}
              className="flex items-center justify-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-[#081321] transition hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Plus size={18} />
              )}

              Add Task
            </button>

          </form>

        </section>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="mb-4 shrink-0 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* TASK LIST CONTAINER */}
        <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-700/70 bg-[#111d2e] p-4 md:p-5">

          {/* TASK HEADER - FIXED */}
          <div className="mb-4 flex shrink-0 items-center justify-between gap-3">

            <div>
              <h2 className="text-base font-semibold md:text-lg">
                My Daily Tasks
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Your personal task list.
              </p>
            </div>

            <span className="shrink-0 rounded-lg border border-slate-700 bg-[#1b2739] px-3 py-2 text-xs font-medium text-sky-400">
              {totalTasks} Tasks
            </span>

          </div>

          {/* SCROLLABLE AREA - ONLY THIS SECTION SCROLLS */}
          <div
            className="min-h-0 flex-1 overflow-y-auto pr-2 [scrollbar-color:#475569_transparent] [scrollbar-width:thin]"
          >

            {/* LOADING */}
            {isLoading && tasks.length === 0 ? (

              <div className="flex h-full min-h-40 items-center justify-center">
                <div className="text-center">
                  <Loader2
                    size={30}
                    className="mx-auto animate-spin text-sky-400"
                  />

                  <p className="mt-3 text-sm text-slate-400">
                    Loading your tasks...
                  </p>
                </div>
              </div>

            ) : tasks.length === 0 ? (

              /* EMPTY STATE */
              <div className="flex min-h-60 flex-col items-center justify-center text-center">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1b3045]">
                  <ClipboardList
                    size={30}
                    className="text-sky-400"
                  />
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  No tasks added yet
                </h3>

                <p className="mt-2 max-w-xs text-sm text-slate-400">
                  Your task list is waiting. Add your first task and get started!
                </p>

              </div>

            ) : (

              /* TASK CARDS */
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">

                {tasks.map((task) => (

                  <div
                    key={task._id}
                    className="rounded-xl border border-slate-700/80 bg-[#1a2739] p-4 transition duration-200 hover:border-sky-400/50 hover:bg-[#1d2b40]"
                  >

                    {editId === task._id ? (

                      /* EDIT MODE */
                      <div className="flex flex-col gap-3 sm:flex-row">

                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) =>
                            setEditTitle(e.target.value)
                          }
                          autoFocus
                          maxLength={200}
                          className="min-w-0 flex-1 rounded-xl border border-slate-600 bg-[#0b1220] px-4 py-3 text-sm text-white outline-none focus:border-sky-400"
                        />

                        <div className="flex gap-2">

                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateTask(task._id)
                            }
                            disabled={!editTitle.trim() || isLoading}
                            className="flex items-center justify-center rounded-lg bg-sky-400 p-3 text-[#081321] transition hover:bg-sky-300 disabled:opacity-50"
                            aria-label="Save changes"
                          >
                            <Check size={18} />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setEditId(null);
                              setEditTitle("");
                            }}
                            className="flex items-center justify-center rounded-lg border border-slate-600 p-3 text-slate-300 transition hover:bg-slate-700"
                            aria-label="Cancel editing"
                          >
                            <X size={18} />
                          </button>

                        </div>

                      </div>

                    ) : (

                      <>

                        {/* CARD HEADER */}
                        <div className="flex items-start justify-between gap-3">

                          <div className="flex min-w-0 items-center gap-3">

                            <div className="shrink-0 rounded-xl bg-[#1b3045] p-3">
                              <ClipboardList
                                size={20}
                                className="text-sky-400"
                              />
                            </div>

                            <div className="min-w-0">

                              <h3 className="break-words text-sm font-semibold text-white">
                                {task.title}
                              </h3>

                              <p className="mt-1 text-xs text-slate-400">
                                {new Date(task.date).toLocaleDateString(
                                  "en-IN",
                                  {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                  }
                                )}
                              </p>

                            </div>

                          </div>

                          <span className="shrink-0 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-400">
                            Pending
                          </span>

                        </div>

                        {/* DIVIDER */}
                        <div className="my-4 border-t border-slate-700" />

                        {/* TASK STATUS */}
                        <div className="flex items-center justify-between gap-2">

                          <span className="text-xs text-slate-400">
                            Task status
                          </span>

                          <span className="text-xs font-medium text-sky-400">
                            Keep going!
                          </span>

                        </div>

                        {/* DIVIDER */}
                        <div className="my-4 border-t border-slate-700" />

                        {/* ACTION BUTTONS */}
                        <div className="flex justify-end gap-2">

                          <button
                            type="button"
                            onClick={() => {
                              setEditId(task._id);
                              setEditTitle(task.title);
                            }}
                            className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-sky-400 transition hover:bg-sky-400/10"
                          >
                            <Pencil size={14} />
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleDeleteTask(task._id)
                            }
                            className="flex items-center gap-2 rounded-lg border border-red-500/20 px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/10"
                          >
                            <Trash2 size={14} />
                            Delete
                          </button>

                        </div>

                      </>

                    )}

                  </div>

                ))}

              </div>

            )}

          </div>

        </section>

      </div>

    </main>
  );
}
