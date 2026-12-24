 "use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { useTheme } from "@/components/providers/ThemeProvider";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700", "800"],
});
const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const EASE = [0.22, 1, 0.36, 1] as const;

const demoHabits = [
  { id: "water", label: "Drink 2L of water", time: "All day", done: true },
  { id: "read", label: "Read 20 pages", time: "7:30 AM", done: true },
  { id: "workout", label: "30 min workout", time: "6:00 PM", done: false },
  { id: "plan", label: "Plan tomorrow", time: "9:30 PM", done: false },
];

const features = [
  {
    number: "01",
    icon: "✓",
    title: "Build habits that last",
    description:
      "Turn small actions into a repeatable rhythm. Create habits, set a cadence and keep your daily commitments visible.",
    className: "lg:col-span-7",
    visual: "habits",
  },
  {
    number: "02",
    icon: "◷",
    title: "Give your day a shape",
    description:
      "Organize activities into a routine and make room for the things that matter most.",
    className: "lg:col-span-5",
    visual: "routine",
  },
  {
    number: "03",
    icon: "↗",
    title: "See your consistency",
    description:
      "Review your activity over time, spot patterns and understand where your effort is adding up.",
    className: "lg:col-span-5",
    visual: "analytics",
  },
  {
    number: "04",
    icon: "◎",
    title: "Make progress together with a challenge",
    description:
      "Give yourself a clear finish line with focused challenges, from 21 days to 90 days.",
    className: "lg:col-span-7",
    visual: "challenge",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose what matters",
    description: "Add a few habits that support the person you want to become.",
  },
  {
    number: "02",
    title: "Show up each day",
    description: "Check off habits and follow your routine, one small action at a time.",
  },
  {
    number: "03",
    title: "Learn from your progress",
    description: "Use your activity and analytics to adjust your plan and keep moving.",
  },
];

const faqs = [
  {
    question: "What is Habitflow?",
    answer:
      "Habitflow helps you manage daily habits, organize routines, take on challenges and review your personal progress in one place.",
  },
  {
    question: "Can I create my own habits?",
    answer:
      "Yes. Create habits around your own goals and update or remove them as your routine changes.",
  },
  {
    question: "Can I plan more than my habits?",
    answer:
      "Yes. Habitflow includes daily task and routine planning so you can organize the activities around your habits.",
  },
  {
    question: "What if I miss a day?",
    answer:
      "A missed day does not erase the effort you have already made. Review your progress, make an adjustment and begin again.",
  },
  {
    question: "Does Habitflow work on mobile?",
    answer:
      "The landing page is designed to adapt to desktop, tablet and mobile screens. Your account features are available through the app.",
  },
];

const heatmap = Array.from({ length: 49 }, (_, index) => {
  const week = Math.floor(index / 7);
  const day = index % 7;
  return Math.min(4, (week * 2 + day * 3 + (index % 5)) % 5);
});

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const { theme } = useTheme();
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const previous = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = previous;
    };
  }, [reduce]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <main
      data-theme={theme}
      className={`${display.variable} ${body.variable} landing-page min-h-screen overflow-hidden`}
    >
      <header className="site-header sticky top-0 z-50 border-b backdrop-blur-2xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8"
        >
          <Link href="/" className="brand flex items-center gap-2.5" aria-label="Habitflow home">
            <span className="brand-mark grid h-10 w-10 place-items-center rounded-xl text-lg font-extrabold">
              H
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight">
              habit<span className="accent-text">flow</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <a className="nav-link" href="#features">Features</a>
            <a className="nav-link" href="#how-it-works">How it works</a>
            <a className="nav-link" href="#faq">FAQ</a>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <Link href="/login" className="nav-link rounded-xl px-4 py-2.5 text-sm font-semibold">
              Sign in
            </Link>
            <Link href="/register" className="btn-primary rounded-xl px-5 py-2.5 text-sm">
              Get started <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <button
            type="button"
            className="menu-button grid h-10 w-10 place-items-center rounded-xl border sm:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="text-xl">{menuOpen ? "×" : "☰"}</span>
          </button>
        </nav>
        {menuOpen && (
          <div className="mobile-menu border-t px-5 py-4 sm:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {[
                ["Features", "#features"],
                ["How it works", "#how-it-works"],
                ["FAQ", "#faq"],
              ].map(([label, href]) => (
                <a key={href} href={href} className="mobile-link" onClick={() => setMenuOpen(false)}>
                  {label}
                </a>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <Link href="/login" className="secondary-button rounded-xl border px-4 py-3 text-center text-sm font-semibold">
                  Sign in
                </Link>
                <Link href="/register" className="btn-primary rounded-xl px-4 py-3 text-center text-sm">
                  Get started
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <Hero reduce={!!reduce} />

      <section className="trust-strip border-y">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-5 text-xs font-semibold sm:px-8 sm:text-sm">
          <span>MAKE SPACE FOR WHAT MATTERS</span>
          <span className="strip-dot">✳</span>
          <span>HABITS</span>
          <span className="strip-dot">✳</span>
          <span>ROUTINES</span>
          <span className="strip-dot">✳</span>
          <span>PROGRESS</span>
          <span className="strip-dot">✳</span>
          <span>CHALLENGES</span>
        </div>
      </section>

      <section className="intro-section px-5 py-24 sm:px-8 lg:py-36">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          <Reveal>
            <p className="eyebrow"><span /> A BETTER WAY TO BUILD CONSISTENCY</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display intro-heading text-4xl font-bold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              You don’t need a perfect day. You need a <span className="accent-text">next step</span> you can repeat.
            </h2>
            <p className="muted-text mt-6 max-w-2xl text-base leading-8 sm:text-lg">
              Habitflow brings your habits, daily plans and progress together, helping you focus on steady improvement instead of doing everything at once.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="features" className="section-wrap scroll-mt-24 px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="section-top">
            <div>
              <p className="eyebrow"><span /> THE HABITFLOW TOOLKIT</p>
              <h2 className="section-heading mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-6xl">
                A little structure. <span className="accent-text">A lot more momentum.</span>
              </h2>
            </div>
            <p className="muted-text max-w-sm leading-7">
              Everything you need to turn good intentions into everyday actions.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            {features.map((feature, index) => (
              <Reveal key={feature.number} className={feature.className} delay={index * 0.05}>
                <article className="feature-card h-full overflow-hidden rounded-[1.7rem] border p-6 sm:p-8">
                  <div className="flex items-start justify-between">
                    <span className="feature-icon grid h-11 w-11 place-items-center rounded-2xl text-xl font-bold">{feature.icon}</span>
                    <span className="muted-text font-mono text-xs">{feature.number}</span>
                  </div>
                  <h3 className="font-display mt-7 text-2xl font-bold tracking-tight sm:text-3xl">{feature.title}</h3>
                  <p className="muted-text mt-3 max-w-xl leading-7">{feature.description}</p>
                  <FeatureVisual type={feature.visual} />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="how-section scroll-mt-24 border-y px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="eyebrow"><span /> SIMPLE BY DESIGN</p>
            <h2 className="section-heading mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-6xl">
              Start where you are. <span className="accent-text">Build from there.</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.1}>
                <article className="step-card h-full rounded-3xl border p-7 sm:p-8">
                  <span className="step-number font-display">{step.number}</span>
                  <div className="step-rule my-8 h-px w-full" />
                  <h3 className="font-display text-2xl font-bold">{step.title}</h3>
                  <p className="muted-text mt-3 leading-7">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="quote-panel relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border px-6 py-14 sm:px-12 sm:py-20">
          <div className="quote-glow" aria-hidden="true" />
          <Reveal className="relative z-10 mx-auto max-w-4xl text-center">
            <p className="eyebrow justify-center"><span /> PROGRESS OVER PERFECTION</p>
            <h2 className="font-display mt-7 text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-6xl">
              The goal isn’t to change everything overnight. It’s to <span className="accent-text">keep showing up.</span>
            </h2>
            <p className="muted-text mx-auto mt-6 max-w-2xl leading-8">
              Make your next action clear, give it a place in your day, and let consistency do its work.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="faq" className="faq-section scroll-mt-24 border-t px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow"><span /> GOOD TO KNOW</p>
            <h2 className="section-heading mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] sm:text-6xl">
              Questions, <span className="accent-text">answered.</span>
            </h2>
            <p className="muted-text mt-5 max-w-sm leading-7">
              A few details to help you get started with Habitflow.
            </p>
          </Reveal>
          <div className="faq-list divide-y overflow-hidden rounded-3xl border">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="faq-item group p-5 sm:p-7" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-base font-semibold sm:text-lg [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="faq-plus grid h-8 w-8 shrink-0 place-items-center rounded-full text-xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="muted-text mt-4 max-w-2xl pr-8 leading-7">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 pt-10 sm:px-8 lg:pb-32">
        <div className="final-cta relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-12 sm:py-24">
          <div className="cta-orb cta-orb-one" aria-hidden="true" />
          <div className="cta-orb cta-orb-two" aria-hidden="true" />
          <Reveal className="relative z-10 mx-auto max-w-3xl">
            <p className="cta-eyebrow">YOUR NEXT CHAPTER STARTS SMALL</p>
            <h2 className="font-display mt-5 text-4xl font-extrabold leading-[1.04] tracking-[-0.05em] text-white sm:text-6xl">
              Make today the day you begin.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100/80">
              Create your account and take the first step toward a more intentional routine.
            </p>
            <Link href="/register" className="cta-button mt-9 inline-flex items-center gap-3 rounded-xl px-7 py-4 font-bold">
              Start building better habits <span aria-hidden="true">↗</span>
            </Link>
            <p className="mt-5 text-xs text-blue-100/65">Already have an account? <Link href="/login" className="font-semibold text-white underline underline-offset-4">Sign in</Link></p>
          </Reveal>
        </div>
      </section>

      <Footer />

      <style jsx global>{`
        .landing-page {
          --page: var(--page-bg);
          --surface: var(--card-bg);
          --surface-soft: var(--section-bg);
          --text: var(--text-primary);
          --muted: var(--text-secondary);
          --line: var(--border-color);
          --accent: var(--accent);
          --accent-strong: var(--accent);

          background: var(--page);
          color: var(--text);
          font-family: var(--font-body), system-ui, sans-serif;
        }
        .landing-page[data-theme="dark"] {
          --page: #071426;
          --surface: #0d1d33;
          --surface-soft: #122945;
          --text: #f3f7ff;
          --muted: #9aabc3;
          --line: #203653;
          --accent: #69a9ff;
          --accent-strong: #9bc5ff;
        }
        .landing-page[data-theme="light"] {
          --page: #f7faff;
          --surface: #ffffff;
          --surface-soft: #eef5ff;
          --text: #10213d;
          --muted: #66758d;
          --line: #dce6f3;
          --accent: #2478e5;
          --accent-strong: #155bc0;
        }
        .landing-page { color: var(--text); background: var(--page); }
        .landing-page * { box-sizing: border-box; }
        .font-display { font-family: var(--font-display), system-ui, sans-serif; }
        .site-header { background: color-mix(in srgb, var(--page) 86%, transparent); border-color: var(--line); }
        .brand-mark { color: white; background: linear-gradient(145deg, #57a4ff, #155bc0); box-shadow: 0 8px 22px #2478e52b; }
        .accent-text { color: var(--accent); }
        .muted-text { color: var(--muted); }
        .nav-link { color: var(--muted); transition: color .2s ease; }
        .nav-link:hover { color: var(--accent); }
        .btn-primary { display: inline-flex; align-items: center; justify-content: center; gap: .55rem; color: white; background: linear-gradient(135deg, #328df5, #155bc0); box-shadow: 0 8px 20px #2478e52b; transition: transform .2s ease, box-shadow .2s ease; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 26px #2478e53d; }
        .menu-button, .secondary-button { color: var(--text); border-color: var(--line); background: var(--surface); }
        .mobile-menu { background: var(--surface); border-color: var(--line); }
        .mobile-link { padding: .8rem .65rem; color: var(--muted); border-radius: .7rem; }
        .mobile-link:hover { color: var(--accent); background: var(--surface-soft); }
        .trust-strip { border-color: var(--line); background: var(--surface); color: var(--muted); }
        .strip-dot { color: var(--accent); }
        .eyebrow { display: flex; align-items: center; gap: .65rem; color: var(--accent); font-size: .68rem; font-weight: 800; letter-spacing: .16em; }
        .eyebrow > span { display: inline-block; width: 1.6rem; height: 2px; border-radius: 99px; background: var(--accent); }
        .hero-heading, .section-heading, .intro-heading { color: var(--text); }
        .hero-kicker { display: inline-flex; align-items: center; gap: .55rem; border: 1px solid var(--line); border-radius: 99px; padding: .5rem .8rem; background: var(--surface); color: var(--muted); font-size: .75rem; font-weight: 650; }
        .hero-kicker-dot { width: .45rem; height: .45rem; border-radius: 50%; background: #28b67a; box-shadow: 0 0 0 4px #28b67a20; }
        .hero-glow { position: absolute; pointer-events: none; width: 36rem; height: 36rem; border-radius: 50%; filter: blur(75px); opacity: .22; background: #4b9cff; top: -18rem; right: -8rem; }
        .landing-page[data-theme="dark"] .hero-glow { opacity: .15; }
        .hero-grid { background-image: linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px); background-size: 48px 48px; mask-image: linear-gradient(to bottom, black, transparent 82%); opacity: .35; }
        .hero-preview { border: 1px solid var(--line); background: var(--surface); box-shadow: 0 35px 90px #0d31551c; }
        .landing-page[data-theme="dark"] .hero-preview { box-shadow: 0 35px 90px #00000040; }
        .preview-topline { border-color: var(--line); }
        .preview-pill { color: #16845a; background: #21b77c18; }
        .preview-stat { background: var(--surface-soft); border: 1px solid var(--line); }
        .preview-habit { background: var(--surface-soft); border: 1px solid transparent; color: var(--text); }
        .preview-habit:hover { border-color: color-mix(in srgb, var(--accent) 35%, transparent); }
        .preview-check { border: 1px solid var(--line); color: transparent; }
        .preview-check.done { color: white; border-color: #2478e5; background: #2478e5; }
        .progress-track { background: var(--surface-soft); }
        .progress-fill { background: linear-gradient(90deg, #4b9cff, #1767d0); }
        .feature-card, .step-card, .faq-list { background: var(--surface); border-color: var(--line); }
        .feature-card { transition: transform .3s ease, border-color .3s ease, box-shadow .3s ease; }
        .feature-card:hover { transform: translateY(-4px); border-color: color-mix(in srgb, var(--accent) 40%, var(--line)); box-shadow: 0 18px 45px #164b8410; }
        .feature-icon { color: var(--accent); background: var(--surface-soft); }
        .feature-visual { margin-top: 2rem; min-height: 9rem; border: 1px solid var(--line); border-radius: 1.1rem; background: var(--page); padding: 1rem; overflow: hidden; }
        .mini-row { display: flex; align-items: center; justify-content: space-between; gap: .7rem; padding: .65rem .75rem; border-radius: .7rem; background: var(--surface); border: 1px solid var(--line); font-size: .75rem; }
        .mini-dots { display: flex; gap: .25rem; }
        .mini-dots span { width: .48rem; height: .48rem; border-radius: .18rem; background: var(--line); }
        .mini-dots span.active { background: #398ce9; }
        .routine-line { display: flex; align-items: center; gap: .75rem; padding: .45rem 0; font-size: .75rem; color: var(--muted); }
        .routine-line strong { color: var(--text); font-weight: 650; }
        .routine-dot { width: .48rem; height: .48rem; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 14%, transparent); }
        .heat-cell { width: 1.05rem; height: 1.05rem; border-radius: .25rem; background: var(--surface-soft); }
        .heat-cell.level-1 { background: #b9d8ff; }.heat-cell.level-2 { background: #80b8fa; }.heat-cell.level-3 { background: #438fe9; }.heat-cell.level-4 { background: #155bc0; }
        .landing-page[data-theme="dark"] .heat-cell.level-1 { background: #234c78; }.landing-page[data-theme="dark"] .heat-cell.level-2 { background: #2869a8; }.landing-page[data-theme="dark"] .heat-cell.level-3 { background: #398ce9; }.landing-page[data-theme="dark"] .heat-cell.level-4 { background: #80b8fa; }
        .challenge-bar { height: .5rem; overflow: hidden; border-radius: 99px; background: var(--surface-soft); }
        .challenge-bar > span { display: block; width: 60%; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #398ce9, #155bc0); }
        .how-section, .faq-section { background: var(--surface-soft); border-color: var(--line); }
        .step-number { color: var(--accent); font-size: 2.2rem; font-weight: 800; letter-spacing: -.06em; }
        .step-rule { background: linear-gradient(90deg, var(--accent), var(--line)); }
        .quote-panel { background: var(--surface); border-color: var(--line); }
        .quote-glow { position: absolute; width: 28rem; height: 28rem; left: 50%; top: 50%; transform: translate(-50%, -50%); border-radius: 50%; background: #398ce9; filter: blur(100px); opacity: .09; }
        .faq-item { border-color: var(--line); }
        .faq-item summary { color: var(--text); }
        .faq-plus { color: var(--accent); background: var(--surface-soft); }
        .final-cta { background: linear-gradient(125deg, #0d326b, #155bc0 58%, #2478e5); }
        .cta-orb { position: absolute; border-radius: 50%; border: 1px solid #ffffff20; pointer-events: none; }
        .cta-orb-one { width: 27rem; height: 27rem; top: -17rem; left: -8rem; box-shadow: 0 0 0 35px #ffffff08, 0 0 0 70px #ffffff05; }
        .cta-orb-two { width: 30rem; height: 30rem; right: -16rem; bottom: -23rem; box-shadow: 0 0 0 35px #ffffff08, 0 0 0 70px #ffffff05; }
        .cta-eyebrow { color: #bcd8ff; font-size: .68rem; font-weight: 800; letter-spacing: .16em; }
        .cta-button { color: #124b9b; background: white; transition: transform .2s ease, box-shadow .2s ease; box-shadow: 0 12px 28px #001d4a35; }
        .cta-button:hover { transform: translateY(-2px); box-shadow: 0 16px 34px #001d4a50; }
        .site-footer { background: var(--page); border-color: var(--line); }
        .footer-link { color: var(--muted); transition: color .2s ease; }.footer-link:hover { color: var(--accent); }
        .landing-page a:focus-visible, .landing-page button:focus-visible, .landing-page summary:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
        @media (prefers-reduced-motion: reduce) {
          .landing-page *, .landing-page *::before, .landing-page *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
        }
      `}</style>
    
    </main>
  );
}

function Hero({ reduce }: { reduce: boolean }) {
  const { scrollY } = useScroll();
  const visualY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 42]);
  return (
    <section className="relative isolate px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:pb-28 lg:pt-24">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-full" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-12">
        <div className="relative z-10">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6, ease: EASE }}
            className="hero-kicker"
          >
            <span className="hero-kicker-dot" /> A calmer way to stay consistent
          </motion.div>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .75, delay: .08, ease: EASE }}
            className="hero-heading font-display mt-7 max-w-3xl text-[clamp(3.2rem,7vw,6.25rem)] font-extrabold leading-[.98] tracking-[-.065em]"
          >
            Build habits.
            <br />
            <span className="accent-text">Find your flow.</span>
          </motion.h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7, delay: .2, ease: EASE }}
            className="muted-text mt-7 max-w-xl text-base leading-8 sm:text-lg"
          >
            Bring your daily habits, routines and goals into one clear space. Make progress feel simple, one day at a time.
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7, delay: .3, ease: EASE }}
            className="mt-9 flex flex-col gap-3 min-[440px]:flex-row"
          >
            <Link href="/register" className="btn-primary rounded-xl px-7 py-4 font-bold">
              Start for free <span aria-hidden="true">↗</span>
            </Link>
            <a href="#features" className="secondary-button inline-flex items-center justify-center rounded-xl border px-7 py-4 font-semibold">
              Explore Habitflow
            </a>
          </motion.div>
          <div className="muted-text mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium sm:text-sm">
            <span>✓ Personal habit tracking</span>
            <span>✓ Daily planning</span>
            <span>✓ Progress insights</span>
          </div>
        </div>
        <motion.div style={{ y: visualY }} className="relative mx-auto w-full max-w-[38rem]">
          <DashboardPreview />
          <div className="preview-float hidden sm:block">
            <span className="float-check">✓</span>
            <span><strong>One step at a time</strong><small>Consistency adds up.</small></span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DashboardPreview() {
  const [habits, setHabits] = useState(demoHabits);
  const done = habits.filter((habit) => habit.done).length;
  const percent = Math.round((done / habits.length) * 100);
  const next = habits.find((habit) => !habit.done);
  const radius = 43;
  const circumference = useMemo(() => 2 * Math.PI * radius, []);
  const offset = circumference * (1 - done / habits.length);

  return (
    <div className="hero-preview relative rounded-[1.7rem] p-3 shadow-2xl sm:p-4">
      <div className="preview-topline flex items-center justify-between border-b px-2 pb-4 pt-1">
        <div>
          <p className="font-display text-lg font-bold">Today overview</p>
          <p className="muted-text mt-1 text-xs">Your small wins, all in one place</p>
        </div>
        <span className="preview-pill rounded-full px-3 py-1.5 text-[.68rem] font-bold">● On track</span>
      </div>
      <div className="grid grid-cols-[1fr_auto] items-center gap-3 px-2 py-5">
        <div>
          <p className="muted-text text-xs font-semibold uppercase tracking-wider">Daily progress</p>
          <p className="font-display mt-1 text-4xl font-extrabold tracking-tight">{percent}%</p>
          <p className="muted-text mt-1 text-xs">{done} of {habits.length} habits completed</p>
          <div className="progress-track mt-4 h-2 w-full max-w-[12rem] overflow-hidden rounded-full">
            <motion.div className="progress-fill h-full rounded-full" animate={{ width: `${percent}%` }} transition={{ duration: .4 }} />
          </div>
        </div>
        <div className="relative h-24 w-24">
          <svg viewBox="0 0 100 100" className="-rotate-90">
            <circle cx="50" cy="50" r={radius} fill="none" stroke="var(--line)" strokeWidth="8" />
            <motion.circle
              cx="50" cy="50" r={radius} fill="none" stroke="#398ce9" strokeWidth="8"
              strokeLinecap="round" strokeDasharray={circumference} animate={{ strokeDashoffset: offset }}
              transition={{ duration: .45 }}
            />
          </svg>
          <span className="font-display absolute inset-0 grid place-items-center text-lg font-bold">{percent}%</span>
        </div>
      </div>
      <div className="space-y-2 px-1">
        {habits.map((habit) => (
          <button
            key={habit.id}
            type="button"
            aria-pressed={habit.done}
            onClick={() => setHabits((current) => current.map((item) => item.id === habit.id ? { ...item, done: !item.done } : item))}
            className="preview-habit flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition"
          >
            <span className={`preview-check grid h-6 w-6 shrink-0 place-items-center rounded-lg text-xs font-bold ${habit.done ? "done" : ""}`}>✓</span>
            <span className={`min-w-0 flex-1 text-xs font-semibold sm:text-sm ${habit.done ? "muted-text line-through" : ""}`}>{habit.label}</span>
            <span className="muted-text shrink-0 text-[.65rem]">{habit.time}</span>
          </button>
        ))}
      </div>
      <div className="preview-stat mt-3 flex items-center justify-between gap-3 rounded-xl px-3 py-3">
        <div>
          <p className="muted-text text-[.65rem] font-semibold uppercase tracking-wider">Up next</p>
          <p className="mt-1 text-xs font-bold">{next ? next.label : "Everything completed"}</p>
        </div>
        <span className="text-xl" aria-hidden="true">→</span>
      </div>
      <p className="muted-text px-2 pb-1 pt-3 text-center text-[.65rem]">Interactive sample preview · Your account data stays private</p>
    </div>
  );
}

function FeatureVisual({ type }: { type: string }) {
  if (type === "habits") {
    return (
      <div className="feature-visual space-y-2">
        {[
          ["Morning walk", [1, 1, 1, 1, 0, 1, 1]],
          ["Read 20 pages", [1, 1, 0, 1, 1, 1, 0]],
          ["Stretch", [1, 0, 1, 1, 1, 0, 1]],
        ].map(([label, days]) => (
          <div key={label as string} className="mini-row">
            <span className="font-semibold">{label as string}</span>
            <span className="mini-dots">{(days as number[]).map((day, index) => <span key={index} className={day ? "active" : ""} />)}</span>
          </div>
        ))}
      </div>
    );
  }
  if (type === "routine") {
    return (
      <div className="feature-visual">
        <div className="routine-line"><span>06:30</span><i className="routine-dot" /><strong>Morning reset</strong></div>
        <div className="routine-line"><span>09:00</span><i className="routine-dot" /><strong>Focused work</strong></div>
        <div className="routine-line"><span>18:00</span><i className="routine-dot" /><strong>Move your body</strong></div>
      </div>
    );
  }
  if (type === "analytics") {
    return (
      <div className="feature-visual">
        <div className="flex items-center justify-between"><span className="muted-text text-xs font-semibold">Consistency preview</span><span className="accent-text text-xs font-bold">7 weeks</span></div>
        <div className="mt-4 grid w-max grid-flow-col grid-rows-7 gap-1">
          {heatmap.map((level, index) => <span key={index} className={`heat-cell level-${level}`} />)}
        </div>
      </div>
    );
  }
  return (
    <div className="feature-visual flex flex-col justify-center">
      <div className="flex items-center justify-between text-xs font-semibold"><span>21-day consistency challenge</span><span className="accent-text">Day 13 / 21</span></div>
      <div className="challenge-bar mt-4"><span /></div>
      <div className="muted-text mt-3 flex justify-between text-[.65rem]"><span>Keep going</span><span>8 days to go</span></div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer border-t px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-display text-2xl font-extrabold">habit<span className="accent-text">flow</span></Link>
            <p className="muted-text mt-4 max-w-sm text-sm leading-7">
              Build habits that support the life you want. Made for progress, not perfection.
            </p>
          </div>
          <FooterGroup title="Explore" links={[
            { label: "Features", href: "#features" },
            { label: "How it works", href: "#how-it-works" },
            { label: "FAQ", href: "#faq" },
          ]} />
          <FooterGroup title="Your account" links={[
            { label: "Sign in", href: "/login" },
            { label: "Create account", href: "/register" },
          ]} />
        </div>
        <div className="muted-text mt-12 flex flex-col gap-3 border-t border-[var(--line)] pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Habitflow. All rights reserved.</p>
          <p>Build habits. Find your flow.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterGroup({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-display text-sm font-bold">{title}</h2>
      <ul className="muted-text mt-4 space-y-3 text-sm">
        {links.map((link) => (
          <li key={link.href}><Link className="footer-link" href={link.href}>{link.label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
