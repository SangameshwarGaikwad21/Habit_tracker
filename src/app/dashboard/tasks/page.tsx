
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

  // Your current backend has no completed field
  const completedTasks = 0;
  const pendingTasks = totalTasks;

  return (
    <main className="min-h-screen bg-[#0b1220] p-5 text-white md:p-8">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <p className="text-sm font-semibold tracking-wide text-sky-400">
              TASK MANAGEMENT
            </p>

            <h1 className="mt-2 text-3xl font-bold text-white">
              My Tasks
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Stay organized, manage your work and complete your goals.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-400">
            <ListTodo size={20} className="text-sky-400" />
            <span>Daily Planner</span>
          </div>

        </div>

        {/* STATISTICS */}
        <div className="mb-9 grid grid-cols-1 gap-5 sm:grid-cols-3">

          {/* Total */}
          <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Total Tasks
              </p>

              <ClipboardList className="text-sky-400" size={23} />
            </div>

            <h2 className="mt-5 text-3xl font-bold">
              {totalTasks}
            </h2>
          </div>

          {/* Completed */}
          <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Completed
              </p>

              <Check className="text-emerald-400" size={23} />
            </div>

            <h2 className="mt-5 text-3xl font-bold">
              {completedTasks}
            </h2>
          </div>

          {/* Pending */}
          <div className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Pending
              </p>

              <ClipboardList className="text-amber-400" size={23} />
            </div>

            <h2 className="mt-5 text-3xl font-bold">
              {pendingTasks}
            </h2>
          </div>

        </div>

        {/* ADD TASK */}
        <div className="mb-9 rounded-2xl border border-slate-700/70 bg-[#111d2e] p-6">

          <div className="mb-5">
            <h2 className="text-xl font-semibold">
              Add New Task
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Write down what you want to accomplish today.
            </p>
          </div>

          <form
            onSubmit={handleCreateTask}
            className="flex flex-col gap-3 sm:flex-row"
          >

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Complete DSA practice, Learn PostgreSQL..."
              className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-[#1b2739] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 transition focus:border-sky-400"
            />

            <button
              type="submit"
              disabled={!title.trim() || isLoading}
              className="flex items-center justify-center gap-2 rounded-xl bg-sky-400 px-6 py-3 font-semibold text-[#081321] transition hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Plus size={19} />
              )}

              Add Task
            </button>

          </form>

        </div>

        {/* ERROR */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* TASK LIST */}
        <section className="rounded-2xl border border-slate-700/70 bg-[#111d2e] p-6">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

            <div>
              <h2 className="text-xl font-semibold">
                My Daily Tasks
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                Your personal task list.
              </p>
            </div>

            <span className="rounded-lg border border-slate-700 bg-[#1b2739] px-3 py-2 text-xs text-sky-400">
              {totalTasks} Tasks
            </span>

          </div>

          {/* LOADING */}
          {isLoading && tasks.length === 0 ? (
            <div className="flex justify-center py-16">
              <Loader2
                size={32}
                className="animate-spin text-sky-400"
              />
            </div>
          ) : tasks.length === 0 ? (

            /* EMPTY STATE */
            <div className="py-16 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1b3045]">
                <ClipboardList
                  size={30}
                  className="text-sky-400"
                />
              </div>

              <h3 className="mt-5 text-lg font-semibold">
                No tasks added yet
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Start by adding your first daily task.
              </p>

            </div>

          ) : (

            /* TASK CARDS */
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

              {tasks.map((task) => (

                <div
                  key={task._id}
                  className="rounded-2xl border border-slate-700 bg-[#1a2739] p-5 transition hover:border-sky-400/50"
                >

                  {editId === task._id ? (

                    /* EDIT MODE */
                    <div className="flex flex-col gap-3 sm:flex-row">

                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        autoFocus
                        className="min-w-0 flex-1 rounded-xl border border-slate-600 bg-[#0b1220] px-4 py-3 text-sm text-white outline-none focus:border-sky-400"
                      />

                      <div className="flex gap-2">

                        <button
                          type="button"
                          onClick={() => handleUpdateTask(task._id)}
                          disabled={!editTitle.trim() || isLoading}
                          className="rounded-lg bg-sky-400 p-3 text-[#081321] hover:bg-sky-300 disabled:opacity-50"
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
                          className="rounded-lg border border-slate-600 p-3 text-slate-300 hover:bg-slate-700"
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

                          <div className="rounded-xl bg-[#1b3045] p-3">
                            <ClipboardList
                              size={21}
                              className="text-sky-400"
                            />
                          </div>

                          <div className="min-w-0">
                            <h3 className="break-words font-semibold text-white">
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

                        <span className="shrink-0 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400">
                          Pending
                        </span>

                      </div>

                      {/* DIVIDER */}
                      <div className="my-5 border-t border-slate-700" />

                      {/* TASK STATUS */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-400">
                          Task status
                        </span>

                        <span className="text-sm font-medium text-sky-400">
                          Keep going
                        </span>
                      </div>

                      <div className="my-5 border-t border-slate-700" />

                      {/* ACTION BUTTONS */}
                      <div className="flex justify-end gap-3">

                        <button
                          type="button"
                          onClick={() => {
                            setEditId(task._id);
                            setEditTitle(task.title);
                          }}
                          className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-sky-400 transition hover:bg-sky-400/10"
                        >
                          <Pencil size={15} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteTask(task._id)}
                          className="flex items-center gap-2 rounded-lg border border-red-500/20 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
