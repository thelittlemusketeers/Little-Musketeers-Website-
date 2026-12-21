"use client";

import { useState } from "react";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "./site-chrome";

type Filter = "PK3" | "PK4–Grade 3" | "Club Sports" | "Camps";

// Update program details, links, and filter groups here.
const programs: ({
  title: string;
  grades?: string;
  description?: string;
  filters: Filter[];
  accent: string;
} & ({ href: string; action: string } | { href?: never; action?: never }))[] = [
  {
    title: "FUNdamentals",
    grades: "PK4–Grade 3",
    description: "Build skills, confidence, and a love of sports through fun, active play.",
    filters: ["PK4–Grade 3"],
    href: "/fundamentals",
    action: "View Details",
    accent: "border-t-green-900",
  },
  {
    title: "Saturday Sports",
    description: "A playful introduction to movement and sports.",
    filters: ["PK3"],
    accent: "border-t-yellow-600",
  },
  {
    title: "Club Sports",
    grades: "Grades 3–8",
    description: "Explore multiple sports on Fridays while building skills, confidence, and teamwork.",
    filters: ["Club Sports"],
    href: "/club-sports",
    action: "View Details",
    accent: "border-t-green-900",
  },
  {
    title: "Leagues",
    grades: "See league details",
    filters: ["PK4–Grade 3"],
    href: "/leagues",
    action: "View Details",
    accent: "border-t-yellow-600",
  },
  {
    title: "Summer Camp",
    grades: "Grades PK4–7",
    filters: ["PK4–Grade 3", "Camps"],
    accent: "border-t-green-900",
  },
];

const filters: Filter[] = ["PK3", "PK4–Grade 3", "Club Sports", "Camps"];

export default function Home() {
  const [filter, setFilter] = useState<Filter | null>(null);
  const visiblePrograms = programs.filter(
    (program) => filter === null || program.filters.includes(filter),
  );

  return (
    <main id="home" className="min-h-screen bg-white text-slate-800">
      <SiteHeader home />

      <section className="relative overflow-hidden bg-green-950 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10 sm:h-[36rem] sm:w-[36rem]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-16 h-64 w-64 rounded-full border border-yellow-400/20 sm:h-96 sm:w-96" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-yellow-300">
              <span className="h-px w-8 bg-yellow-400" /> A foundation for every athlete
            </p>
            <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl">
              Find Your Game.<br /><span className="text-yellow-300">Build Your Skills.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-green-50 sm:text-lg sm:leading-8">
              Open to every student from PK3 through Grade 8, Little Musketeers delivers high-energy, multi-sport training centered on real fundamentals, teamwork, and sportsmanship. Whether your child is stepping onto the field for the first time or sharpening their competitive edge, every session builds confident athletes and great teammates.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/announcements" className="inline-flex min-h-12 items-center justify-center rounded-md bg-yellow-400 px-6 py-3 text-sm font-bold text-green-950 transition hover:bg-yellow-300">
                Announcements <span aria-hidden="true" className="ml-3">→</span>
              </Link>
              <Link href="/schedules" className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/50 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">
                View Schedule
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="programs" className="scroll-mt-40 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-black tracking-tight text-green-950 sm:text-4xl">Programs for every athlete.</h2>
            <p className="mt-4 leading-7 text-slate-600">From first steps to team play, there&apos;s a place to learn, grow, and have fun.</p>
          </div>
          <div aria-label="Filter programs" className="mt-8 flex flex-wrap gap-2" role="group">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(filter === item ? null : item)}
                className={`min-h-11 rounded-full border px-4 py-2 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-900 ${
                  filter === item ? "border-yellow-600 bg-yellow-400 text-green-950" : "border-slate-300 bg-white text-green-950 hover:bg-slate-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-slate-600">Select a filter again to clear it.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visiblePrograms.map((program) => {
              const content = (
                <div>
                  <h3 className="text-lg font-black text-green-950">{program.title}</h3>
                  {program.grades && !(filter === "PK4–Grade 3" && program.title === "FUNdamentals") && (
                    <p className="mt-1 text-sm font-semibold text-slate-600">{program.grades}</p>
                  )}
                  {program.description && (
                    <p className="mt-1 text-sm text-slate-600">{program.description}</p>
                  )}
                </div>
              );
              const cardClass = `flex min-h-28 items-center justify-between gap-4 rounded-xl border border-slate-200 border-t-4 ${program.accent} bg-white p-5 shadow-sm`;

              return program.href ? (
                <Link
                  key={program.title}
                  href={program.href}
                  aria-label={`${program.action}: ${program.title}`}
                  className={`${cardClass} group transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-900`}
                >
                  {content}
                  <span aria-hidden="true" className="text-xl font-bold text-green-800 transition group-hover:translate-x-1">→</span>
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
