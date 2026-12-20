"use client";

import { useState } from "react";
import Link from "next/link";

type ProgramCategory = "pk3" | "pk4-grade3" | "grade3-8" | "camps" | "all-ages";
type ProgramFilter = "all" | Exclude<ProgramCategory, "all-ages">;

interface Program {
  title: string;
  grades: string;
  category: ProgramCategory;
  schedule: string;
  description: string;
  status?: string;
  href: string;
}

// Keep program details here so dates, times, and descriptions are easy to update.
const programs: Program[] = [
  {
    title: "FUNdamentals",
    grades: "Grades PK4–3",
    category: "pk4-grade3",
    schedule: "Days & Times Coming Soon (Update in data file)",
    description: "Core sports skills, coordination, and playful games.",
    href: "/fundamentals",
  },
  {
    title: "Saturday Sports",
    grades: "PK3",
    category: "pk3",
    schedule: "Saturday dates and times coming soon",
    description: "Saturday sports opportunities for PK3 students.",
    status: "Dates Coming Soon",
    href: "#contact",
  },
  {
    title: "Club Sports",
    grades: "Grades 3–8",
    category: "grade3-8",
    schedule: "Days & Times Coming Soon (Update in data file)",
    description: "Multi-sport sessions, friendly competitions, and games.",
    href: "/club-sports",
  },
  {
    title: "Leagues",
    grades: "All Ages",
    category: "all-ages",
    schedule: "Season Dates Coming Soon",
    description: "Organized team play for different ages and skill levels.",
    href: "/leagues",
  },
  {
    title: "Summer Camp",
    grades: "All Ages",
    category: "camps",
    schedule: "Seasonal dates and times coming soon",
    description: "Seasonal camp sessions, games, and summer fun.",
    status: "Coming Soon",
    href: "#contact",
  },
];

const programFilters: { id: ProgramFilter; label: string }[] = [
  { id: "all", label: "All Programs" },
  { id: "pk3", label: "PK3" },
  { id: "pk4-grade3", label: "PK4–Grade 3" },
  { id: "grade3-8", label: "Grades 3–8" },
  { id: "camps", label: "Camps" },
];

const weeklySnapshot = [
  {
    day: "Monday",
    activity: "FUNdamentals",
    details: "5:00–5:40 PM",
  },
  {
    day: "Tuesday",
    activity: "FUNdamentals",
    details: "5:00–5:40 PM",
  },
  {
    day: "Wednesday",
    activity: "FUNdamentals",
    details: "5:00–5:40 PM",
  },
  {
    day: "Thursday",
    activity: "FUNdamentals",
    details: "5:00–5:40 PM",
  },
  {
    day: "Friday",
    activity: "Club Sports",
    details: "3:00–5:00 PM",
  },
  {
    day: "Saturday",
    activity: "Leagues & PK3 Saturday Sports",
    details: "League times vary • PK3 dates coming soon",
  },
];

const parentUpdates = [
  {
    label: "Registration",
    title: "Friday Club Sports registration is open",
    description:
      "Fridays, January 8–March 5, 3:00–5:00 PM. FUNdamentals weekday sessions begin January 11.",
    href: "/club-sports",
  },
  {
    label: "Schedule",
    title: "Saturday basketball league",
    description:
      "Season runs January 30–March 20. Games are at 9:00 AM for Grades 1–2 and 10:00 AM for Grades 3–4.",
    href: "/leagues",
  },
  {
    label: "Weather & field updates",
    title: "No weather notice currently posted",
    description:
      "Check Announcements for confirmed weather-related schedule changes before heading to a session.",
    href: "/announcements",
  },
];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<ProgramFilter>("all");
  const visiblePrograms =
    activeFilter === "all"
      ? programs
      : programs.filter((program) => program.category === activeFilter);

  return (
    <main
      id="home"
      className="min-h-screen bg-amber-50 text-slate-800"
    >
      <header className="sticky top-0 z-50 shadow-sm">
        <div className="bg-emerald-900 px-4 py-2 text-sm text-white sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1 sm:flex-row">
            <p className="font-bold uppercase tracking-[0.14em] text-amber-300">
              This Week at Little Musketeers
            </p>
            <p className="text-center text-xs text-white sm:text-right sm:text-sm">
              Field status: Check confirmed updates
              <span className="mx-2 text-amber-400" aria-hidden="true">
                •
              </span>
              Questions?{" "}
              <a
                href="mailto:VariableYSports@Gmail.com"
                className="font-semibold text-amber-300 underline decoration-amber-400 underline-offset-2 hover:text-white"
              >
                VariableYSports@Gmail.com
              </a>
            </p>
          </div>
        </div>

        <nav
          aria-label="Main navigation"
          className="border-b border-amber-400 bg-emerald-900/95 px-4 text-white backdrop-blur sm:px-6"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 py-3 sm:flex-row">
            <Link
              href="/"
              className="shrink-0 text-lg font-extrabold tracking-tight text-white"
            >
              Little Musketeers{" "}
              <span className="text-amber-400">Sports</span>
            </Link>
            <div className="flex w-full items-center gap-5 overflow-x-auto pb-1 text-sm font-semibold text-white/90 sm:w-auto sm:gap-6 sm:pb-0">
              <Link className="whitespace-nowrap hover:text-amber-300" href="/">
                Home
              </Link>
              <a
                className="whitespace-nowrap hover:text-amber-300"
                href="#programs"
              >
                Programs
              </a>
              <Link
                className="whitespace-nowrap hover:text-amber-300"
                href="/schedules"
              >
                Weekly Schedule
              </Link>
              <Link
                className="whitespace-nowrap hover:text-amber-300"
                href="/announcements"
              >
                Announcements
              </Link>
              <a
                className="whitespace-nowrap hover:text-amber-300"
                href="#contact"
              >
                Contact / FAQ
              </a>
            </div>
          </div>
        </nav>
      </header>

      <section
        aria-labelledby="hero-heading"
        className="warm-hero px-5 py-16 text-emerald-950 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800 sm:text-sm">
            Little Musketeers • PK3 through Grade 8
          </p>
          <h1
            id="hero-heading"
            className="mt-4 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Find Your Game. Build Your Skills.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
            Little Musketeers Sports creates opportunities for students in PK3
            through Grade 8 to discover sports, develop athletic skills, build
            confidence, and experience the excitement of being part of a team.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#programs"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-amber-400 px-6 py-3 text-sm font-bold text-emerald-950 transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
            >
              View Programs
            </a>
            <Link
              href="/schedules"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-emerald-900 px-6 py-3 text-sm font-bold text-emerald-900 transition hover:bg-emerald-900/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              This Week&apos;s Schedule
            </Link>
          </div>
        </div>
      </section>

      <section
        id="programs"
        aria-labelledby="programs-heading"
        className="scroll-mt-36 bg-amber-50 px-5 py-14 sm:px-8 sm:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-800">
                Choose your next step
              </p>
              <h2
                id="programs-heading"
                className="mt-2 text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl"
              >
                Programs
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-700">
              From first skills to team play, there&apos;s a place to learn,
              grow, and enjoy the game.
            </p>
          </div>

          <div
            aria-label="Filter programs by age or type"
            className="mt-7 flex gap-2 overflow-x-auto pb-2"
          >
            {programFilters.map((filter) => {
              const isActive = activeFilter === filter.id;

              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-10 shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900 ${
                    isActive
                      ? "border-amber-400 bg-amber-400 text-emerald-950"
                      : "border-slate-300 bg-white text-slate-700 hover:border-amber-400 hover:bg-amber-50"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visiblePrograms.map((program) => (
              <article
                key={program.title}
                className="flex min-h-64 flex-col rounded-xl border border-amber-100 border-t-4 border-t-emerald-800 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-950">
                    {program.grades}
                  </span>
                  {program.status && (
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      {program.status}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-xl font-bold text-emerald-950">
                  {program.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-slate-700">
                  {program.schedule}
                </p>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                  {program.description}
                </p>
                <Link
                  href={program.href}
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-md bg-emerald-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  View Details
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="parent-hub"
        aria-labelledby="parent-hub-heading"
        className="scroll-mt-36 border-t border-emerald-100 bg-emerald-50 px-5 py-14 sm:px-8 sm:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-800">
              The latest for families
            </p>
            <h2
              id="parent-hub-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl"
            >
              Parent Hub
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <section
              aria-labelledby="weekly-snapshot-heading"
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    Plan the week
                  </p>
                  <h3
                    id="weekly-snapshot-heading"
                    className="mt-1 text-xl font-bold text-emerald-950"
                  >
                    Weekly Session Snapshot
                  </h3>
                </div>
                <Link
                  href="/schedules"
                  className="text-sm font-bold text-emerald-900 underline decoration-amber-500 underline-offset-4 hover:text-emerald-800"
                >
                  Full schedule
                </Link>
              </div>

              <ul className="mt-5 divide-y divide-slate-100">
                {weeklySnapshot.map((item) => (
                  <li
                    key={item.day}
                    className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <span className="w-24 shrink-0 text-sm font-bold text-emerald-900">
                      {item.day}
                    </span>
                    <span className="flex-1 text-sm text-slate-700">
                      {item.activity}
                    </span>
                    <span className="text-xs text-slate-500 sm:text-right">
                      {item.details}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 rounded-lg bg-amber-100 px-4 py-3 text-sm text-emerald-950">
                PK3 Saturday Sports dates are coming soon.
              </p>
            </section>

            <section
              aria-labelledby="parent-updates-heading"
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    Family information
                  </p>
                  <h3
                    id="parent-updates-heading"
                    className="mt-1 text-xl font-bold text-emerald-950"
                  >
                    Parent Announcements &amp; Weather Updates
                  </h3>
                </div>
                <Link
                  href="/announcements"
                  className="shrink-0 text-sm font-bold text-emerald-900 underline decoration-amber-500 underline-offset-4 hover:text-emerald-800"
                >
                  All updates
                </Link>
              </div>

              <div className="mt-5 divide-y divide-slate-100">
                {parentUpdates.map((update) => (
                  <article key={update.label} className="py-4 first:pt-0">
                    <p className="text-xs font-bold uppercase tracking-wide text-amber-800">
                      {update.label}
                    </p>
                    <h4 className="mt-1 font-bold text-slate-800">
                      {update.title}
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {update.description}
                    </p>
                    <Link
                      href={update.href}
                      className="mt-2 inline-block text-sm font-semibold text-emerald-900 underline decoration-slate-300 underline-offset-4 hover:decoration-amber-400"
                    >
                      Read details
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="scroll-mt-36 bg-emerald-900 px-5 py-9 text-white sm:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-bold">
              Little Musketeers{" "}
              <span className="text-amber-400">Sports</span>
            </p>
            <p className="mt-1 text-sm text-white/75">
              Questions? Email us at{" "}
              <a
                href="mailto:VariableYSports@Gmail.com"
                className="font-semibold text-amber-300 underline underline-offset-2 hover:text-white"
              >
                VariableYSports@Gmail.com
              </a>
            </p>
          </div>
          <Link
            href="/announcements"
            className="text-sm font-semibold text-white underline decoration-amber-400 underline-offset-4 hover:text-amber-300"
          >
            Parent announcements
          </Link>
        </div>
      </footer>
    </main>
  );
}
