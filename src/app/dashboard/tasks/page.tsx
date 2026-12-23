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
  const [updatingTaskId, setUpdatingTaskId] = useState<string | null>(null);

  // THEME CLASSES
  const cardClass =
    "rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] transition-colors duration-300";

  const mutedText = "text-[var(--text-secondary)]";

  const inputClass =
    "min-w-0 rounded-xl border border-[var(--border-color)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/10";

  // FETCH TASKS
  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  // CREATE TASK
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

  // UPDATE TASK TITLE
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

  // TOGGLE TASK STATUS
  const handleToggleTask = async (
    id: string,
    currentStatus: "pending" | "completed"
  ) => {
    const newStatus =
      currentStatus === "completed" ? "pending" : "completed";

    setUpdatingTaskId(id);

    try {
      await dispatch(
        updateTask({
          id,
          status: newStatus,
        })
      ).unwrap();
    } catch (error) {
      console.error("Failed to update task status:", error);
    } finally {
      setUpdatingTaskId(null);
    }
  };

  // DELETE TASK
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

  // STATISTICS
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => (task.status ?? "pending") === "completed"
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  return (
    <main className="flex min-h-full w-full min-w-0 flex-col overflow-x-hidden bg-[var(--page-bg)] p-3 text-[var(--text-primary)] transition-colors duration-300 sm:p-4 lg:p-6">

      <div className="mx-auto flex min-h-full w-full max-w-7xl flex-col">

        {/* HEADER */}
        <header className="mb-5 flex shrink-0 flex-wrap items-center justify-between gap-3">

          <div>
            <div className="mb-1 flex items-center gap-2">
              <ListTodo
                size={15}
                className="text-[var(--accent)]"
              />

              <p className="text-xs font-bold tracking-[0.15em] text-[var(--accent)]">
                TASK MANAGEMENT
              </p>
            </div>

            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
              My Tasks
            </h1>

            <p className={`mt-1 text-xs md:text-sm ${mutedText}`}>
              Stay organized and make every day productive.
            </p>
          </div>

          <div className="hidden items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] px-4 py-3 sm:flex">
            <Sparkles
              size={17}
              className="text-[var(--accent)]"
            />

            <span className={`text-sm font-medium ${mutedText}`}>
              Daily Planner
            </span>
          </div>

        </header>

        {/* STATISTICS */}
        <section className="mb-5 grid shrink-0 grid-cols-1 gap-3 min-[420px]:grid-cols-3">

          {/* TOTAL */}
          <div className={`${cardClass} p-3 md:p-4`}>
            <div className="flex items-center justify-between gap-1">
              <p className={`text-[11px] font-medium md:text-sm ${mutedText}`}>
                Total Tasks
              </p>

              <ClipboardList
                size={19}
                className="shrink-0 text-sky-500"
              />
            </div>

            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              {totalTasks}
            </h2>

            <p className={`mt-1 hidden text-xs sm:block ${mutedText}`}>
              All your tasks
            </p>
          </div>

          {/* COMPLETED */}
          <div className={`${cardClass} p-3 md:p-4`}>
            <div className="flex items-center justify-between gap-1">
              <p className={`text-[11px] font-medium md:text-sm ${mutedText}`}>
                Completed
              </p>

              <CheckCircle2
                size={19}
                className="shrink-0 text-emerald-500"
              />
            </div>

            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              {completedTasks}
            </h2>

            <p className={`mt-1 hidden text-xs sm:block ${mutedText}`}>
              Tasks finished
            </p>
          </div>

          {/* PENDING */}
          <div className={`${cardClass} p-3 md:p-4`}>
            <div className="flex items-center justify-between gap-1">
              <p className={`text-[11px] font-medium md:text-sm ${mutedText}`}>
                Pending
              </p>

              <Clock3
                size={19}
                className="shrink-0 text-amber-500"
              />
            </div>

            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              {pendingTasks}
            </h2>

            <p className={`mt-1 hidden text-xs sm:block ${mutedText}`}>
              Tasks remaining
            </p>
          </div>

        </section>

        {/* ADD TASK */}
        <section className={`${cardClass} mb-5 shrink-0 p-4`}>

          <div className="mb-3">
            <h2 className="text-base font-semibold md:text-lg">
              Add New Task
            </h2>

            <p className={`mt-1 text-xs ${mutedText}`}>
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
              maxLength={150}
              className={`${inputClass} flex-1`}
            />

            <button
              type="submit"
              disabled={!title.trim() || isLoading}
              className="flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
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
          <div className="mb-4 shrink-0 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
            {error}
          </div>
        )}

        {/* TASK LIST */}
        <section className={`${cardClass} flex min-h-0 flex-col p-3 sm:p-4 lg:flex-1 lg:overflow-hidden lg:p-5`}>

          {/* TASK HEADER */}
          <div className="mb-4 flex shrink-0 items-center justify-between gap-3">

            <div>
              <h2 className="text-base font-semibold md:text-lg">
                My Daily Tasks
              </h2>

              <p className={`mt-1 text-xs ${mutedText}`}>
                Your personal task list.
              </p>
            </div>

            <span className="shrink-0 rounded-lg border border-[var(--border-color)] bg-[var(--input-bg)] px-3 py-2 text-xs font-medium text-[var(--accent)]">
              {totalTasks} Tasks
            </span>

          </div>

          {/* SCROLLABLE AREA */}
          <div className="min-h-0 flex-1 overflow-y-visible pr-0 lg:overflow-y-auto lg:pr-2 [scrollbar-width:thin]">

            {/* LOADING */}
            {isLoading && tasks.length === 0 ? (

              <div className="flex h-full min-h-40 items-center justify-center">
                <div className="text-center">
                  <Loader2
                    size={30}
                    className="mx-auto animate-spin text-[var(--accent)]"
                  />

                  <p className={`mt-3 text-sm ${mutedText}`}>
                    Loading your tasks...
                  </p>
                </div>
              </div>

            ) : tasks.length === 0 ? (

              /* EMPTY STATE */
              <div className="flex min-h-60 flex-col items-center justify-center text-center">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--input-bg)]">
                  <ClipboardList
                    size={30}
                    className="text-[var(--accent)]"
                  />
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  No tasks added yet
                </h3>

                <p className={`mt-2 max-w-xs text-sm ${mutedText}`}>
                  Your task list is waiting. Add your first task and get started!
                </p>

              </div>

            ) : (

              /* TASK CARDS */
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">

                {tasks.map((task) => {
                  const status = task.status ?? "pending";
                  const isCompleted = status === "completed";
                  const isUpdating = updatingTaskId === task._id;

                  return (
                    <div
                      key={task._id}
                      className="rounded-xl border border-[var(--border-color)] bg-[var(--input-bg)] p-4 transition duration-200 hover:border-[var(--accent)]/50"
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
                            maxLength={150}
                            className={`${inputClass} flex-1`}
                          />

                          <div className="flex gap-2">

                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateTask(task._id)
                              }
                              disabled={!editTitle.trim() || isLoading}
                              className="flex items-center justify-center rounded-lg bg-[var(--accent)] p-3 text-[var(--accent-contrast)] transition hover:opacity-80 disabled:opacity-50"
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
                              className="flex items-center justify-center rounded-lg border border-[var(--border-color)] p-3 text-[var(--text-secondary)] transition hover:bg-[var(--card-bg)]"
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

                              <div className="shrink-0 rounded-xl bg-[var(--card-bg)] p-3">
                                <ClipboardList
                                  size={20}
                                  className="text-[var(--accent)]"
                                />
                              </div>

                              <div className="min-w-0">

                                <h3 className={`break-words text-sm font-semibold ${
                                  isCompleted
                                    ? "text-[var(--text-secondary)] line-through"
                                    : ""
                                }`}>
                                  {task.title}
                                </h3>

                                <p className={`mt-1 text-xs ${mutedText}`}>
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

                            {/* STATUS BADGE */}
                            <span
                              className={`shrink-0 rounded-full border px-3 py-1 text-[11px] font-medium ${
                                isCompleted
                                  ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-500"
                                  : "border-amber-500/20 bg-amber-500/10 text-amber-500"
                              }`}
                            >
                              {isCompleted ? "Completed" : "Pending"}
                            </span>

                          </div>

                          {/* DIVIDER */}
                          <div className="my-4 border-t border-[var(--border-color)]" />

                          {/* TASK STATUS */}
                          <div className="flex flex-col items-start justify-between gap-3 min-[480px]:flex-row min-[480px]:items-center">

                            <span className={`text-xs ${mutedText}`}>
                              Task status
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                handleToggleTask(task._id, status)
                              }
                              disabled={isUpdating}
                              className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-50 ${
                                isCompleted
                                  ? "border-amber-500/20 bg-amber-500/10 text-amber-500 hover:bg-amber-500/20"
                                  : "border-emerald-500/20 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20"
                              }`}
                            >
                              {isUpdating ? (
                                <Loader2
                                  size={14}
                                  className="animate-spin"
                                />
                              ) : isCompleted ? (
                                <Clock3 size={14} />
                              ) : (
                                <CheckCircle2 size={14} />
                              )}

                              {isUpdating
                                ? "Updating..."
                                : isCompleted
                                  ? "Undo Completion"
                                  : "Mark as Done"}
                            </button>

                          </div>

                          {/* DIVIDER */}
                          <div className="my-4 border-t border-[var(--border-color)]" />

                          {/* ACTION BUTTONS */}
                          <div className="flex flex-wrap justify-end gap-2">

                            <button
                              type="button"
                              onClick={() => {
                                setEditId(task._id);
                                setEditTitle(task.title);
                              }}
                              className="flex items-center gap-2 rounded-lg border border-[var(--border-color)] px-3 py-2 text-xs font-medium text-[var(--accent)] transition hover:bg-[var(--accent)]/10"
                            >
                              <Pencil size={14} />
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleDeleteTask(task._id)
                              }
                              className="flex items-center gap-2 rounded-lg border border-red-500/20 px-3 py-2 text-xs font-medium text-red-500 transition hover:bg-red-500/10"
                            >
                              <Trash2 size={14} />
                              Delete
                            </button>

                          </div>

                        </>

                      )}

                    </div>
                  );
                })}

              </div>

            )}

          </div>

        </section>

      </div>

    </main>
  );
}
