"use client";

import { useState } from "react";
import Link from "next/link";

type ProgramFilter = "All" | "FUNdamentals" | "Club Sports" | "Leagues";
type DayFilter = "All Days" | "Mon / Wed" | "Tue / Thu" | "Fridays" | "Saturdays";

interface SessionItem {
  program: Exclude<ProgramFilter, "All">;
  dayGroup: Exclude<DayFilter, "All Days">;
  sessionWave: "January Start" | "February Start";
  title: string;
  grades: string;
  days: string;
  time: string;
  dates: string;
  weatherFlex?: string;
  href: string;
}

const sessions: SessionItem[] = [
  {
    program: "Club Sports",
    dayGroup: "Fridays",
    sessionWave: "January Start",
    title: "Volleyball (Session 1)",
    grades: "Grades 3–8",
    days: "Fridays",
    time: "3:00 PM – 5:00 PM",
    dates: "Jan 8, 15, 22, 29",
    href: "/club-sports",
  },
  {
    program: "FUNdamentals",
    dayGroup: "Mon / Wed",
    sessionWave: "January Start",
    title: "Soccer (Session 1)",
    grades: "PK4 & Kindergarten",
    days: "Mondays & Wednesdays",
    time: "5:00 PM – 5:40 PM",
    dates: "Jan 11, 13, 20, 25, 27 | Feb 1, 3, 8",
    weatherFlex: "Feb 17, 22",
    href: "/fundamentals",
  },
  {
    program: "FUNdamentals",
    dayGroup: "Tue / Thu",
    sessionWave: "January Start",
    title: "Volleyball (Session 1)",
    grades: "Grades 1–3",
    days: "Tuesdays & Thursdays",
    time: "5:00 PM – 5:40 PM",
    dates: "Jan 12, 14, 19, 21, 26, 28 | Feb 2, 4",
    weatherFlex: "Feb 9, 11",
    href: "/fundamentals",
  },
  {
    program: "Leagues",
    dayGroup: "Saturdays",
    sessionWave: "January Start",
    title: "Co-ed Basketball League",
    grades: "Grades 1–4",
    days: "Saturdays",
    time: "9:00 AM (Grades 1–2) • 10:00 AM (Grades 3–4)",
    dates: "Practices: Jan 30, Feb 6 | Games: Feb 13, 20, 27, Mar 6, 13 | Championship: Mar 20",
    href: "/leagues",
  },
  {
    program: "Club Sports",
    dayGroup: "Fridays",
    sessionWave: "February Start",
    title: "Flag-Football (Session 2)",
    grades: "Grades 3–8",
    days: "Fridays",
    time: "3:00 PM – 5:00 PM",
    dates: "Feb 5, 19, 26 | Mar 5",
    href: "/club-sports",
  },
  {
    program: "FUNdamentals",
    dayGroup: "Tue / Thu",
    sessionWave: "February Start",
    title: "Flag Football (Session 2)",
    grades: "Grades K–2",
    days: "Tuesdays & Thursdays",
    time: "5:00 PM – 5:40 PM",
    dates: "Feb 16, 18, 23, 25 | Mar 2, 4, 9, 11",
    weatherFlex: "Mar 16, 18",
    href: "/fundamentals",
  },
  {
    program: "FUNdamentals",
    dayGroup: "Mon / Wed",
    sessionWave: "February Start",
    title: "Track & Field (Session 2)",
    grades: "PK4 & Kindergarten",
    days: "Mondays & Wednesdays",
    time: "5:00 PM – 5:40 PM",
    dates: "Feb 24 | Mar 1, 3, 8, 10, 17, 22, 24",
    weatherFlex: "To be announced",
    href: "/fundamentals",
  },
];

export default function SchedulesPage() {
  const [programFilter, setProgramFilter] = useState<ProgramFilter>("All");
  const [dayFilter, setDayFilter] = useState<DayFilter>("All Days");

  const visibleSessions = sessions.filter((item) => {
    const matchesProgram =
      programFilter === "All" || item.program === programFilter;
    const matchesDay =
      dayFilter === "All Days" || item.dayGroup === dayFilter;
    return matchesProgram && matchesDay;
  });

  return (
    <main className="min-h-screen bg-stone-100 text-slate-800">
      {/* Top Banner */}
      <header className="border-b-4 border-amber-300 bg-emerald-900 px-6 py-4 text-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight hover:opacity-90"
          >
            Little Musketeers <span className="text-amber-300">Sports</span>
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-white hover:text-amber-300"
          >
            &larr; Back to Home
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-stone-300 bg-stone-100 px-6 py-12 text-center">
        <span className="inline-block rounded-full border border-stone-300 bg-stone-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-950">
          Winter / Spring 2027
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-emerald-950">
          Master Schedule &amp; Calendar
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-700">
          Ordered by start date. Filter by program or day of the week to find your child&apos;s sessions.
        </p>

        {/* Program Filter Buttons */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {(["All", "FUNdamentals", "Club Sports", "Leagues"] as ProgramFilter[]).map(
            (category) => (
              <button
                key={category}
                onClick={() => setProgramFilter(category)}
                aria-pressed={programFilter === category}
                className={`min-h-11 rounded-lg px-4 py-2 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900 ${
                  programFilter === category
                    ? "bg-emerald-900 text-white shadow-sm"
                    : "border border-stone-300 bg-white text-emerald-950 hover:bg-stone-200"
                }`}
              >
                {category === "All" ? "All Programs" : category}
              </button>
            )
          )}
        </div>

        {/* Day of the Week Filter Pills */}
        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {(
            ["All Days", "Mon / Wed", "Tue / Thu", "Fridays", "Saturdays"] as DayFilter[]
          ).map((day) => (
            <button
              key={day}
              onClick={() => setDayFilter(day)}
              aria-pressed={dayFilter === day}
              className={`min-h-11 rounded-full px-3 py-1 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900 ${
                dayFilter === day
                  ? "bg-emerald-900 text-white shadow-sm"
                  : "border border-stone-300 bg-white text-emerald-950 hover:bg-stone-200"
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </section>

      {/* Chronological Schedule List */}
      <section className="mx-auto max-w-4xl space-y-4 px-6 py-12">
        {visibleSessions.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center text-sm text-slate-600 shadow-md shadow-emerald-950/5">
            No sessions match both filters.{" "}
            <button
              onClick={() => {
                setProgramFilter("All");
                setDayFilter("All Days");
              }}
              className="font-bold text-emerald-900 underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          visibleSessions.map((item, idx) => (
            <div
              key={`${item.program}-${item.title}-${idx}`}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 border-t-4 border-t-emerald-800 bg-white p-6 shadow-md shadow-emerald-950/5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-stone-300 bg-stone-100 px-2.5 py-0.5 text-xs font-bold text-emerald-950">
                    {item.program}
                  </span>
                  <span className="text-xs font-bold uppercase text-emerald-800">
                    {item.grades}
                  </span>
                  <span className="text-xs font-semibold text-slate-600">
                    &bull; {item.sessionWave}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-bold text-emerald-950">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {item.days} &bull; {item.time}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  <strong>Dates:</strong> {item.dates}
                </p>
                {item.weatherFlex && (
                  <p className="mt-1 text-xs text-slate-500">
                    <strong>Weather Flex Dates:</strong> {item.weatherFlex}
                  </p>
                )}
              </div>

              <Link
                href={item.href}
                className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-emerald-900 px-4 py-2 text-center text-xs font-bold text-white transition hover:bg-emerald-800"
              >
                Register &rarr;
              </Link>
            </div>
          ))
        )}

        {/* Bottom Navigation */}
        <div className="flex flex-wrap justify-center gap-4 pt-6">
          <Link
            href="/"
            className="inline-block rounded-lg border-2 border-emerald-900 bg-stone-50 px-6 py-3 font-semibold text-emerald-900 transition hover:bg-stone-200"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
