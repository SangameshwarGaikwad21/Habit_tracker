
"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  fetchChallenges,
  startChallenge,
} from "@/redux/fetures/challanges.slice";
import {
  Trophy,
  Target,
  Medal,
  ArrowRight,
  Clock,
  Sparkles,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

export default function ChallengesPage() {
  const dispatch = useAppDispatch();

  const { challenges, loading, error } = useAppSelector(
    (state) => state.challanges
  );

  // Track joined challenges in the current page
  const [joinedIds, setJoinedIds] = useState<string[]>([]);
  const [startingId, setStartingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    dispatch(fetchChallenges());
  }, [dispatch]);

  // START CHALLENGE USING REDUX TOOLKIT
  const handleStartChallenge = async (challengeId: string) => {
    try {
      setStartingId(challengeId);
      setActionError(null);
      setSuccessMessage("");

      const result = await dispatch(
        startChallenge(challengeId)
      ).unwrap();

      setJoinedIds((prev) =>
        prev.includes(challengeId)
          ? prev
          : [...prev, challengeId]
      );

      setSuccessMessage(result.message);

      console.log("User Challenge:", result.userChallenge);

    } catch (error) {
      const message =
        typeof error === "string"
          ? error
          : "Failed to start challenge";

      setActionError(message);
    } finally {
      setStartingId(null);
    }
  };

  const getDifficulty = (duration: number) => {
    if (duration <= 21) return "Beginner";
    if (duration <= 75) return "Advanced";
    return "Expert";
  };

  const getDifficultyColor = (duration: number) => {
    if (duration <= 21) {
      return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
    }

    if (duration <= 75) {
      return "bg-amber-500/10 text-amber-600 border-amber-500/20";
    }

    return "bg-purple-500/10 text-purple-600 border-purple-500/20";
  };

  // Common theme classes
  const cardClass =
    "rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 transition-colors duration-300 sm:p-6";

  const challengeCard =
    "group rounded-xl border border-[var(--border-color)] bg-[var(--input-bg)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]";

  const mutedText = "text-[var(--text-secondary)]";

  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-[var(--page-bg)] p-3 text-[var(--text-primary)] transition-colors duration-300 sm:p-5 lg:p-8">

      {/* HEADER */}
      <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <p className="mb-2 text-sm font-semibold text-[var(--accent)]">
            PERSONAL GROWTH
          </p>

          <h1 className="text-2xl font-bold sm:text-3xl">
            My Challenges
          </h1>

          <p className={`mt-2 ${mutedText}`}>
            Push yourself, build consistency and achieve more.
          </p>
        </div>

        <button
          type="button"
          onClick={() => dispatch(fetchChallenges())}
          disabled={loading}
          className="flex min-h-10 items-center gap-2 self-start text-sm text-[var(--accent)] transition hover:opacity-70 disabled:opacity-50 sm:self-auto"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh Challenges
        </button>

      </header>

      {/* STATISTICS */}
      <section className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">

        <StatCard
          title="Available Challenges"
          value={challenges.length}
          icon={<Trophy size={23} />}
          color="text-sky-500"
        />

        <StatCard
          title="Joined Challenges"
          value={joinedIds.length}
          icon={<Target size={23} />}
          color="text-emerald-500"
        />

        <StatCard
          title="Completed Challenges"
          value="—"
          icon={<Medal size={23} />}
          color="text-amber-500"
        />

      </section>

      {/* AVAILABLE CHALLENGES */}
      <section className={`${cardClass} md:p-7`}>

        <div className="mb-7">
          <h2 className="text-xl font-semibold">
            Explore Challenges
          </h2>

          <p className={`mt-2 text-sm ${mutedText}`}>
            Choose a challenge and start building better habits.
          </p>
        </div>

        {/* SUCCESS MESSAGE */}
        {successMessage && (
          <div className="mb-5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm text-emerald-600">
            <CheckCircle2 size={17} className="mr-2 inline" />
            {successMessage}
          </div>
        )}

        {/* ACTION ERROR */}
        {actionError && (
          <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-500">
            {actionError}
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-52 animate-pulse rounded-xl bg-[var(--input-bg)]"
              />
            ))}
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="py-12 text-center">
            <p className="mb-4 text-sm text-red-500">
              {error}
            </p>

            <button
              type="button"
              onClick={() => dispatch(fetchChallenges())}
              className="rounded-lg bg-[var(--accent)] px-5 py-2 font-semibold text-[var(--accent-contrast)] transition hover:opacity-80"
            >
              Try Again
            </button>
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && challenges.length === 0 && (
          <div className="py-16 text-center">

            <Sparkles
              size={40}
              className="mx-auto mb-4 text-[var(--accent)]"
            />

            <h3 className="text-lg font-semibold">
              No challenges available
            </h3>

            <p className={`mt-2 text-sm ${mutedText}`}>
              New challenges will appear here soon.
            </p>

          </div>
        )}

        {/* CHALLENGE CARDS */}
        {!loading && !error && challenges.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

            {challenges.map((challenge) => {
              const isJoined = joinedIds.includes(challenge._id);
              const isStarting = startingId === challenge._id;

              return (
                <article
                  key={challenge._id}
                  className={challengeCard}
                >

                  {/* CARD HEADER */}
                  <div className="mb-5 flex items-center justify-between">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                      <Trophy size={22} />
                    </div>

                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${getDifficultyColor(
                        challenge.duration
                      )}`}
                    >
                      {getDifficulty(challenge.duration)}
                    </span>

                  </div>

                  {/* CONTENT */}
                  <h3 className="text-lg font-semibold transition-colors group-hover:text-[var(--accent)]">
                    {challenge.title}
                  </h3>

                  <p className={`mt-2 line-clamp-2 text-sm leading-relaxed ${mutedText}`}>
                    {challenge.description}
                  </p>

                  {/* DURATION */}
                  <div className={`mt-5 flex items-center gap-2 text-sm ${mutedText}`}>
                    <Clock
                      size={16}
                      className="text-[var(--accent)]"
                    />

                    <span>
                      {challenge.duration} Days
                    </span>
                  </div>

                  {/* FOOTER */}
                  <div className="mt-5 border-t border-[var(--border-color)] pt-4">

                    <button
                      type="button"
                      onClick={() =>
                        handleStartChallenge(challenge._id)
                      }
                      disabled={isJoined || startingId !== null}
                      className={`flex w-full items-center justify-between text-sm font-semibold transition ${
                        isJoined
                          ? "cursor-not-allowed text-emerald-500"
                          : "text-[var(--accent)] hover:opacity-70 disabled:opacity-50"
                      }`}
                    >
                      <span className="flex items-center gap-2">

                        {isStarting ? (
                          <>
                            <RefreshCw
                              size={16}
                              className="animate-spin"
                            />
                            Starting...
                          </>
                        ) : isJoined ? (
                          <>
                            <CheckCircle2 size={17} />
                            Already Joined
                          </>
                        ) : (
                          "Start Challenge"
                        )}

                      </span>

                      {!isStarting && (
                        isJoined ? (
                          <CheckCircle2 size={18} />
                        ) : (
                          <ArrowRight
                            size={18}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        )
                      )}

                    </button>

                  </div>

                </article>
              );
            })}

          </div>
        )}

      </section>

    </main>
  );
}


// STATISTICS CARD COMPONENT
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
    <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 transition-colors duration-300 sm:p-6">

      <div className="mb-5 flex items-center justify-between">

        <p className="text-sm text-[var(--text-secondary)]">
          {title}
        </p>

        <div className={color}>
          {icon}
        </div>

      </div>

      <h3 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
        {value}
      </h3>

    </div>
  );
}
