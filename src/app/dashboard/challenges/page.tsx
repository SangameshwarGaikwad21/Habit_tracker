
"use client";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchChallenges } from "@/redux/fetures/challanges.slice";

import {
  Trophy,
  Target,
  Medal,
  ArrowRight,
  Clock,
  Sparkles,
  RefreshCw,
} from "lucide-react";

export default function ChallengesPage() {
  const dispatch = useAppDispatch();

  const { challenges, loading, error } = useAppSelector((state) => state.challanges);

  useEffect(() => {
    dispatch(fetchChallenges());
  }, [dispatch]);

  const getDifficulty = (duration: number) => {
    if (duration <= 21) return "Beginner";
    if (duration <= 75) return "Advanced";
    return "Expert";
  };

  const getDifficultyColor = (duration: number) => {
    if (duration <= 21)
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";

    if (duration <= 75)
      return "bg-amber-500/10 text-amber-400 border-amber-500/20";

    return "bg-purple-500/10 text-purple-400 border-purple-500/20";
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-white p-5 md:p-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-sky-400 font-semibold text-sm mb-2">
            PERSONAL GROWTH
          </p>

          <h1 className="text-3xl font-bold">
            My Challenges
          </h1>

          <p className="text-slate-400 mt-2">
            Push yourself, build consistency and achieve more.
          </p>
        </div>

        <button
          onClick={() => dispatch(fetchChallenges())}
          disabled={loading}
          className="flex items-center gap-2 text-sky-400 hover:text-sky-300 transition"
        >
          <RefreshCw size={17} />
          Refresh Challenges
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">

        <StatCard
          title="Available Challenges"
          value={challenges.length}
          icon={<Trophy size={23} />}
          color="text-sky-400"
        />

        <StatCard
          title="Joined Challenges"
          value="—"
          icon={<Target size={23} />}
          color="text-emerald-400"
        />

        <StatCard
          title="Completed Challenges"
          value="—"
          icon={<Medal size={23} />}
          color="text-amber-400"
        />

      </div>

      {/* Available Challenges */}
      <section className="bg-[#142235] border border-slate-700/60 rounded-2xl p-5 md:p-7">

        <div className="mb-7">
          <h2 className="text-xl font-semibold">
            Explore Challenges
          </h2>

          <p className="text-slate-400 text-sm mt-2">
            Choose a challenge and start building better habits.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-52 rounded-xl bg-slate-800/70 animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="text-center py-12">
            <p className="text-red-400 mb-4">{error}</p>

            <button
              onClick={() => dispatch(fetchChallenges())}
              className="px-5 py-2 rounded-lg bg-sky-500 text-slate-950 font-semibold"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && challenges.length === 0 && (
          <div className="text-center py-16">
            <Sparkles
              size={40}
              className="mx-auto text-sky-400 mb-4"
            />

            <h3 className="text-lg font-semibold">
              No challenges available
            </h3>

            <p className="text-slate-400 text-sm mt-2">
              New challenges will appear here soon.
            </p>
          </div>
        )}

        {/* Challenge Cards */}
        {!loading && !error && challenges.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            {challenges.map((challenge) => (
              <div
                key={challenge._id}
                className="group bg-[#1B2B3E] border border-slate-700/60 rounded-xl p-5 hover:border-sky-400/50 hover:-translate-y-1 transition-all duration-300"
              >

                {/* Card Header */}
                <div className="flex items-center justify-between mb-5">

                  <div className="w-11 h-11 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-400">
                    <Trophy size={22} />
                  </div>

                  <span
                    className={`text-xs font-semibold border px-3 py-1 rounded-full ${getDifficultyColor(
                      challenge.duration
                    )}`}
                  >
                    {getDifficulty(challenge.duration)}
                  </span>

                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold group-hover:text-sky-400 transition-colors">
                  {challenge.title}
                </h3>

                <p className="text-slate-400 text-sm mt-2 leading-relaxed line-clamp-2">
                  {challenge.description}
                </p>

                {/* Duration */}
                <div className="flex items-center gap-2 text-slate-400 text-sm mt-5">
                  <Clock size={16} className="text-sky-400" />

                  <span>
                    {challenge.duration} Days
                  </span>
                </div>

                {/* Footer */}
                <div className="border-t border-slate-700/60 mt-5 pt-4">

                  <button
                    onClick={() =>
                      console.log("Selected challenge:", challenge.slug)
                    }
                    className="w-full flex items-center justify-between text-sky-400 font-semibold text-sm hover:text-sky-300 transition"
                  >
                    <span>View Challenge</span>

                    <ArrowRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </section>

    </div>
  );
}


// Statistics Card Component
function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="bg-[#142235] border border-slate-700/60 rounded-2xl p-6 hover:border-slate-600 transition">
      <div className="flex items-center justify-between mb-5">

        <p className="text-slate-400 text-sm">
          {title}
        </p>

        <div className={color}>
          {icon}
        </div>

      </div>

      <h3 className="text-3xl font-bold">
        {value}
      </h3>
    </div>
  );
}
