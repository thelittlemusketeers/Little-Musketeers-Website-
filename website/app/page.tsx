"use client";

import { useState } from "react";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "./site-chrome";

type Filter = "PK3" | "PK4–3rd Grade" | "Grades 3–8" | "Camps";

// Update program details, links, and filter groups here.
const programs: ({
  title: string;
  grades?: string;
  description?: string;
  status?: string;
  filters: Filter[];
} & ({ href: string; action: string } | { href?: never; action?: never }))[] = [
  {
    title: "FUNdamentals",
    grades: "PK4–Grade 3",
    description: "Build skills, confidence, and a love of sports through fun, active play.",
    filters: ["PK4–3rd Grade"],
    href: "/fundamentals",
    action: "View Details",
  },
  {
    title: "Saturday Sports",
    description: "A playful introduction to movement and sports.",
    status: "Coming soon",
    filters: ["PK3"],
  },
  {
    title: "Club Sports",
    description: "Two-hour Friday sports courses packed with skill-building, competitive play, and fun!",
    filters: ["Grades 3–8"],
    href: "/club-sports",
    action: "View Details",
  },
  {
    title: "Leagues",
    grades: "See league details",
    filters: [],
    href: "/leagues",
    action: "View Details",
  },
  {
    title: "Summer Camp",
    grades: "Grades PK4–7",
    status: "Coming soon",
    filters: ["Camps"],
  },
];

const filters: Filter[] = ["PK3", "PK4–3rd Grade", "Grades 3–8", "Camps"];
const filterDetails: Record<Filter, string> = {
  PK3: "Saturdays",
  "PK4–3rd Grade": "Monday–Thursday",
  "Grades 3–8": "Fridays",
  Camps: "Coming soon",
};

export default function Home() {
  const [filter, setFilter] = useState<Filter | null>(null);
  const visiblePrograms = programs.filter(
    (program) => filter !== null && program.filters.includes(filter),
  );

  return (
    <main id="home" className="min-h-screen bg-white text-slate-800">
      <SiteHeader home />

      <section className="relative overflow-hidden border-b-4 border-yellow-400 bg-gradient-to-r from-green-950 via-green-900 to-green-950 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10 sm:h-[36rem] sm:w-[36rem]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-16 h-64 w-64 rounded-full border border-yellow-400/20 sm:h-96 sm:w-96" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="max-w-3xl">
            <p className="inline-flex items-center rounded bg-yellow-400 px-3 py-1 text-xs font-black uppercase tracking-wide text-green-950">
              Co-ed basketball league
            </p>
            <h1 className="mt-5 text-4xl font-black uppercase leading-[1.08] tracking-tight sm:text-6xl">
              Ready to play?
            </h1>
            <p className="mt-6 max-w-2xl text-base font-bold leading-7 text-yellow-300 sm:text-lg sm:leading-8">
              Join our co-ed basketball league for grades 1–4.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/leagues" className="inline-flex min-h-12 items-center justify-center rounded-md bg-yellow-400 px-6 py-3 text-sm font-black uppercase text-green-950 transition hover:bg-yellow-300">
                Explore the League <span aria-hidden="true" className="ml-3">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="programs" className="scroll-mt-40 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl border-b-2 border-slate-300 pb-4">
            <h2 className="text-3xl font-black uppercase tracking-tight text-green-950 sm:text-4xl">Programs for every student.</h2>
            <p className="mt-4 leading-7 text-slate-600">Select a grade → Select a program</p>
          </div>
          <div aria-label="Choose a grade group or camps" className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" role="group">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(filter === item ? null : item)}
                className={`flex min-h-32 flex-col items-start justify-between rounded-xl border-2 p-5 text-left shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-900 ${
                  filter === item ? "border-green-950 bg-green-950 text-white" : "border-slate-300 bg-white text-green-950 hover:border-green-900 hover:bg-green-50 focus-visible:bg-green-50 active:bg-green-100"
                }`}
              >
                <span className="text-xl font-black">{item}</span>
                <span className={`mt-2 text-sm font-bold ${filter === item ? "text-yellow-300" : "text-green-800"}`}>
                  {filterDetails[item]}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visiblePrograms.map((program) => {
              const content = (
                <div>
                  <h3 className="text-lg font-black text-green-950">{program.title}</h3>
                  {program.grades && !(filter === "PK4–3rd Grade" && program.title === "FUNdamentals") && (
                    <p className="mt-1 text-sm font-semibold text-slate-600">{program.grades}</p>
                  )}
                  {program.description && (
                    <p className="mt-1 text-sm text-slate-600">{program.description}</p>
                  )}
                  {program.status && (
                    <p className="mt-2 text-sm font-bold text-green-800">{program.status}</p>
                  )}
                </div>
              );
              const cardClass = "flex min-h-28 items-center justify-between gap-4 rounded-lg border border-slate-300 bg-white p-5";

              return program.href ? (
                <Link
                  key={program.title}
                  href={program.href}
                  aria-label={`${program.action}: ${program.title}`}
                  className={`${cardClass} transition hover:border-green-900 hover:bg-green-50 focus-visible:bg-green-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-900 active:bg-green-100`}
                >
                  {content}
                </Link>
              ) : (
                <div key={program.title} className={cardClass}>{content}</div>
              );
            })}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
