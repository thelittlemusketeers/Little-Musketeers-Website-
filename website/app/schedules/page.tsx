"use client";

import { useState } from "react";
import Link from "next/link";

type ProgramCategory = "All" | "FUNdamentals" | "Club Sports" | "Leagues";

interface SessionItem {
  program: Exclude<ProgramCategory, "All">;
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
    program: "FUNdamentals",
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
    title: "Track & Field (Session 2)",
    grades: "PK4 & Kindergarten",
    days: "Mondays & Wednesdays",
    time: "5:00 PM – 5:40 PM",
    dates: "Feb 24 | Mar 1, 3, 8, 10, 17, 22, 24",
    weatherFlex: "To be announced",
    href: "/fundamentals",
  },
  {
    program: "FUNdamentals",
    title: "Volleyball (Session 1)",
    grades: "Grades 1–3",
    days: "Tuesdays & Thursdays",
    time: "5:00 PM – 5:40 PM",
    dates: "Jan 12, 14, 19, 21, 26, 28 | Feb 2, 4",
    weatherFlex: "Feb 9, 11",
    href: "/fundamentals",
  },
  {
    program: "FUNdamentals",
    title: "Flag Football (Session 2)",
    grades: "Grades K–2",
    days: "Tuesdays & Thursdays",
    time: "5:00 PM – 5:40 PM",
    dates: "Feb 16, 18, 23, 25 | Mar 2, 4, 9, 11",
    weatherFlex: "Mar 16, 18",
    href: "/fundamentals",
  },
  {
    program: "Club Sports",
    title: "Friday Volleyball (Session 1)",
    grades: "Grades 3–8",
    days: "Fridays",
    time: "3:00 PM – 5:00 PM",
    dates: "Jan 8, 15, 22, 29",
    href: "/club-sports",
  },
  {
    program: "Club Sports",
    title: "Friday Flag-Football (Session 2)",
    grades: "Grades 3–8",
    days: "Fridays",
    time: "3:00 PM – 5:00 PM",
    dates: "Feb 5, 19, 26 | Mar 5",
    href: "/club-sports",
  },
  {
    program: "Leagues",
    title: "Co-ed Basketball League",
    grades: "Grades 1–4",
    days: "Saturdays",
    time: "9:00 AM (Grades 1–2) • 10:00 AM (Grades 3–4)",
    dates: "Practices: Jan 30, Feb 6 | Games: Feb 13, 20, 27, Mar 6, 13 | Championship: Mar 20",
    href: "/leagues",
  },
];

export default function SchedulesPage() {
  const [filter, setFilter] = useState<ProgramCategory>("All");

  const visibleSessions =
    filter === "All"
      ? sessions
      : sessions.filter((item) => item.program === filter);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Banner */}
      <header className="border-b-4 border-amber-400 bg-emerald-900 px-6 py-4 text-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight hover:opacity-90"
          >
            Little Musketeers <span className="text-amber-400">Sports</span>
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-emerald-100 hover:text-amber-300"
          >
            &larr; Back to Home
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-slate-100 px-6 py-12 text-center">
        <span className="inline-block rounded-full border border-amber-300 bg-amber-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-950">
          Winter / Spring 2027
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-emerald-950">
          Master Schedule &amp; Calendar
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-600">
          View practice dates, game days, and session times across Little Musketeers Sports.
        </p>

        {/* Filter Buttons */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {(["All", "FUNdamentals", "Club Sports", "Leagues"] as ProgramCategory[]).map(
            (category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                  filter === category
                    ? "bg-emerald-900 text-white shadow-sm"
                    : "border border-slate-300 bg-white text-slate-700 hover:bg-emerald-50"
                }`}
              >
                {category === "All" ? "All Programs" : category}
              </button>
            )
          )}
        </div>
      </section>

      {/* Schedule List */}
      <section className="mx-auto max-w-4xl space-y-4 px-6 py-12">
        {visibleSessions.map((item) => (
          <div
            key={item.title}
            className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 border-t-4 border-t-emerald-800 bg-white p-6 shadow-sm sm:flex-row sm:items-center"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-emerald-950">
                  {item.program}
                </span>
                <span className="text-xs font-bold uppercase text-emerald-800">
                  {item.grades}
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
              className="inline-block shrink-0 rounded-lg border border-emerald-800 bg-white px-4 py-2 text-center text-xs font-bold text-emerald-900 transition hover:bg-emerald-50"
            >
              View Program &rarr;
            </Link>
          </div>
        ))}

        {/* Bottom Navigation */}
        <div className="flex flex-wrap justify-center gap-4 pt-6">
          <Link
            href="/announcements"
            className="inline-block rounded-lg bg-emerald-900 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
          >
            View Announcements
          </Link>
          <Link
            href="/"
            className="inline-block rounded-lg border-2 border-emerald-900 px-6 py-3 font-semibold text-emerald-900 transition hover:bg-emerald-50"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
