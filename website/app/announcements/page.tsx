"use client";

import { useState } from "react";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../site-chrome";

const announcements = [
  {
    label: "Friday Club Sports",
    heading: "Friday Club Sports Now Available",
    date: "Starts January 8",
    grades: "Grades 3–8",
    description:
      "Registration is open for our co-ed Friday afternoon sessions featuring Volleyball and Flag-Football skill development, friendly competitions, and modified games.",
    details: [
      <><strong>Session Dates:</strong> Fridays, January 8 – March 5 (Volleyball in Jan; Flag-Football in Feb/Mar)</>,
      <><strong>Session Time:</strong> 3:00 PM – 5:00 PM</>,
      <><strong>Program Fee:</strong> $150 (1 Sport) | $275 (Both Sports — Save $25) via Square</>,
    ],
    href: "/club-sports",
    action: "View Club Sports & Register",
  },
  {
    label: "FUNdamentals",
    heading: "FUNdamentals Are Back",
    date: "Starts January 11",
    grades: "Grades PK4–3",
    description:
      "Weekday skill-building sessions across Soccer, Track & Field, Volleyball, and Flag Football designed to build coordination, confidence, and teamwork.",
    details: [
      <><strong>Mon / Wed (PK4 &amp; Kindergarten):</strong> Soccer (Jan 11 – Feb 8) &amp; Track &amp; Field (Feb 24 – Mar 24)</>,
      <><strong>Tue / Thu (Grades K–3):</strong> Volleyball for Grades 1–3 (Jan 12 – Feb 4) &amp; Flag Football for Grades K–2 (Feb 16 – Mar 11)</>,
      <><strong>Session Time:</strong> 5:00 PM – 5:40 PM</>,
    ],
    href: "/fundamentals",
    action: "View FUNdamentals & Register",
  },
  {
    label: "Basketball League",
    heading: "Co-ed Basketball League",
    date: "Starts January 30",
    grades: "Grades 1–4",
    description:
      "Registration is now open for our Saturday Co-ed Basketball League focused on skill development, teamwork, and game understanding in a positive, structured environment.",
    details: [
      <><strong>Season Dates:</strong> Saturdays, January 30 – March 20 (opens with Training Camp on Jan. 30)</>,
      <><strong>Session Times:</strong> 9:00 AM (Grades 1 &amp; 2) | 10:00 AM (Grades 3 &amp; 4)</>,
      <><strong>Program Fee:</strong> $175 — Pay online via Square (or Check payable to Variable Y Sports)</>,
    ],
    href: "/leagues",
    action: "View Full League Details & Register",
  },
];

export default function AnnouncementsPage() {
  const [active, setActive] = useState(0);
  const announcement = announcements[active];

  function moveSlide(direction: number) {
    setActive((current) => (current + direction + announcements.length) % announcements.length);
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-800">
      <SiteHeader />

      <section className="border-b-4 border-yellow-400 bg-green-950 px-6 py-16 text-center text-white">
        <span className="inline-block rounded-full border border-yellow-400/50 px-4 py-1 text-xs font-bold uppercase tracking-wider text-yellow-300">
          Winter / Spring 2027
        </span>
        <h1 className="mt-4 text-4xl font-black uppercase sm:text-5xl">
          Announcements
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-green-50">
          Latest program updates, registration notices, and important reminders for families.
        </p>
      </section>

      <section
        className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16"
        aria-label="Program announcements"
        aria-roledescription="carousel"
      >
        <div aria-live="polite" aria-atomic="true">
          <article
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-green-950/10"
            role="group"
            aria-roledescription="slide"
            aria-label={`${active + 1} of ${announcements.length}`}
          >
            <div className="relative overflow-hidden bg-gradient-to-br from-green-950 via-green-900 to-green-950 px-6 py-10 text-white sm:px-12 sm:py-14">
              <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full border-2 border-yellow-400/20 sm:h-72 sm:w-72" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 right-8 h-48 w-48 rounded-full border-2 border-white/10" />
              <div aria-hidden="true" className="pointer-events-none absolute right-8 top-6 text-7xl font-black leading-none text-white/10 sm:right-12 sm:text-9xl">
                {String(active + 1).padStart(2, "0")}
              </div>
              <div className="relative max-w-2xl">
                <span className="inline-block rounded bg-yellow-400 px-3 py-1 text-xs font-black uppercase tracking-wide text-green-950">
                  {announcement.date}
                </span>
                <h2 className="mt-5 text-3xl font-black leading-tight sm:text-5xl">
                  {announcement.heading}
                </h2>
                <p className="mt-4 text-sm font-bold uppercase tracking-widest text-yellow-300">
                  {announcement.label} · {announcement.grades}
                </p>
              </div>
            </div>

            <div className="px-6 py-8 sm:px-12 sm:py-10">
              <p className="max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">
                {announcement.description}
              </p>
              <ul className="mt-6 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-6 text-slate-800">
                {announcement.details.map((detail, index) => <li key={index}>{detail}</li>)}
              </ul>
              <Link
                href={announcement.href}
                className="mt-7 inline-flex min-h-12 items-center rounded-lg bg-yellow-400 px-6 py-3 text-sm font-bold text-green-950 transition hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-900"
              >
                {announcement.action} <span aria-hidden="true" className="ml-3">→</span>
              </Link>
            </div>
          </article>
        </div>

        <div className="mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => moveSlide(-1)}
            aria-label="Previous announcement"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-green-900 bg-white text-2xl font-bold text-green-950 transition hover:bg-green-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-900"
          >
            <span aria-hidden="true">←</span>
          </button>
          <p className="min-w-20 text-center text-sm font-bold text-green-950" aria-hidden="true">
            {active + 1} / {announcements.length}
          </p>
          <button
            type="button"
            onClick={() => moveSlide(1)}
            aria-label="Next announcement"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-green-900 bg-white text-2xl font-bold text-green-950 transition hover:bg-green-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-900"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div aria-label="Choose an announcement" className="mt-5 flex flex-wrap justify-center gap-2">
          {announcements.map((item, index) => (
            <button
              key={item.label}
              type="button"
              aria-current={active === index ? "true" : undefined}
              onClick={() => setActive(index)}
              className={`min-h-11 rounded-full border px-4 py-2 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-900 ${
                active === index
                  ? "border-green-950 bg-green-950 text-yellow-300"
                  : "border-slate-300 bg-white text-green-950 hover:border-green-900"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-center text-sm text-slate-600">
          Have a question? Email us anytime at{" "}
          <a href="mailto:VariableYSports@Gmail.com" className="font-semibold text-green-900 underline">
            VariableYSports@Gmail.com
          </a>
          .
        </div>
        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-block rounded-lg border-2 border-green-900 bg-white px-6 py-3 font-semibold text-green-900 transition hover:bg-slate-200"
          >
            Back to Home
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
