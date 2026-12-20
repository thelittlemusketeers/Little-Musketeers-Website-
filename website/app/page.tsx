"use client";

import { useState } from "react";
import Link from "next/link";

type Filter = "All" | "PK3" | "PK4–Grade 3" | "Grades 3–8" | "Camps";

// Update program dates, times, descriptions, and filter groups here.
const programs: {
  title: string;
  grades: string;
  schedule: string;
  status: string;
  description: string;
  skills: string[];
  filters: Filter[];
  href: string;
  action: string;
  accent: string;
}[] = [
  {
    title: "FUNdamentals",
    grades: "Grades PK3–8 / All Grades",
    schedule: "Mon/Wed & Tue/Thu · 5:00–5:40 PM",
    status: "Explore sessions",
    description: "Build core skills and confidence through playful, purposeful sports.",
    skills: ["Coordination", "Core skills", "Confidence"],
    filters: ["PK3", "PK4–Grade 3", "Grades 3–8"],
    href: "/fundamentals",
    action: "View Details",
    accent: "border-t-green-900",
  },
  {
    title: "Saturday Sports",
    grades: "PK3",
    schedule: "Saturday Mornings · Dates Releasing Soon",
    status: "Dates coming soon",
    description: "A welcoming introduction to movement, games, and playing together.",
    skills: ["Movement", "Play", "Teamwork"],
    filters: ["PK3"],
    href: "mailto:VariableYSports@Gmail.com?subject=Saturday%20Sports%20Interest%20List&body=Please%20add%20me%20to%20the%20Saturday%20Sports%20interest%20list.",
    action: "Join the Interest List",
    accent: "border-t-yellow-600",
  },
  {
    title: "Club Sports",
    grades: "Grades 3–8",
    schedule: "Fridays · 3:00–5:00 PM",
    status: "Explore sessions",
    description: "Multi-sport sessions, friendly competitions, and games.",
    skills: ["Multi-sport", "Competition", "Teamwork"],
    filters: ["Grades 3–8"],
    href: "/club-sports",
    action: "View Details",
    accent: "border-t-green-900",
  },
  {
    title: "Leagues",
    grades: "All Ages",
    schedule: "Saturdays · 9:00 AM & 10:00 AM",
    status: "Explore leagues",
    description: "Organized team play for different ages and skill levels.",
    skills: ["Team play", "Game skills", "Sportsmanship"],
    filters: ["PK3", "PK4–Grade 3", "Grades 3–8"],
    href: "/leagues",
    action: "View Details",
    accent: "border-t-yellow-600",
  },
  {
    title: "Summer Camp",
    grades: "Grades PK4–7",
    schedule: "Seasonal Summer Sessions",
    status: "Seasonal program",
    description: "Seasonal camp sessions, games, and summer fun.",
    skills: ["Active play", "Friendship", "Fun"],
    filters: ["PK4–Grade 3", "Grades 3–8", "Camps"],
    href: "mailto:VariableYSports@Gmail.com?subject=Summer%20Camp%20Interest%20List&body=Please%20add%20me%20to%20the%20Summer%20Camp%20interest%20list.",
    action: "Join the Interest List",
    accent: "border-t-green-900",
  },
];

const filters: Filter[] = ["All", "PK3", "PK4–Grade 3", "Grades 3–8", "Camps"];

// Recurring schedule overview; consult the master schedule for session dates.
const week = [
  { day: "MON", session: "FUNdamentals", grades: "PK4 & Kindergarten", time: "5:00–5:40 PM" },
  { day: "TUE", session: "FUNdamentals", grades: "Grades K–3", time: "5:00–5:40 PM" },
  { day: "WED", session: "FUNdamentals", grades: "PK4 & Kindergarten", time: "5:00–5:40 PM" },
  { day: "THU", session: "FUNdamentals", grades: "Grades K–3", time: "5:00–5:40 PM" },
  { day: "FRI", session: "Club Sports", grades: "Grades 3–8", time: "3:00–5:00 PM" },
  { day: "SAT", session: "Basketball League", grades: "Grades 1–4", time: "9:00 & 10:00 AM" },
];

const announcements = [
  { label: "CLUB SPORTS", title: "Friday Sports Club", detail: "Volleyball and flag football sessions for grades 3–8." },
  { label: "FUNDAMENTALS", title: "Weekday skill-building", detail: "Explore soccer, track & field, volleyball, and flag football." },
  { label: "LEAGUES", title: "Saturday basketball", detail: "Co-ed basketball for grades 1–4." },
];

export default function Home() {
  const [filter, setFilter] = useState<Filter>("All");
  const visiblePrograms = programs.filter(
    (program) => filter === "All" || program.filters.includes(filter),
  );

  return (
    <main id="home" className="min-h-screen bg-white text-slate-800">
      <div className="bg-green-950 px-5 py-2 text-center text-[11px] font-semibold tracking-wide text-white sm:text-xs">
        <span className="text-yellow-300">WEEKLY SCHEDULE</span>
        {" · "}Check announcements for updates{" · "}
        <a href="mailto:VariableYSports@Gmail.com" className="underline underline-offset-2">
          Questions? VariableYSports@Gmail.com
        </a>
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-green-900 shadow-lg">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3 whitespace-nowrap text-white">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-yellow-400 text-sm font-black tracking-tight text-yellow-300">LM</span>
            <span className="text-sm font-extrabold tracking-tight sm:text-lg">Little Musketeers Sports</span>
          </Link>
          <div className="flex w-full items-center gap-4 overflow-x-auto whitespace-nowrap pb-1 text-sm font-semibold text-white sm:gap-6 lg:w-auto lg:pb-0">
            <a href="#programs" className="hover:text-yellow-300">Programs</a>
            <a href="#this-week" className="hover:text-yellow-300">This Week</a>
            <Link href="/schedules" className="hover:text-yellow-300">Calendar</Link>
            <Link href="/announcements" className="hover:text-yellow-300">Announcements</Link>
            <a href="https://st-theresa-athletics.vercel.app/" className="rounded-md border border-yellow-400 px-3 py-2 text-yellow-300 transition hover:bg-yellow-400 hover:text-green-950">
              Varsity Athletics <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </header>

      <section className="relative overflow-hidden bg-green-950 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10 sm:h-[36rem] sm:w-[36rem]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-16 h-64 w-64 rounded-full border border-yellow-400/20 sm:h-96 sm:w-96" />
        <div className="relative mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-24">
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
              <a href="#programs" className="inline-flex min-h-12 items-center justify-center rounded-md bg-yellow-400 px-6 py-3 text-sm font-bold text-green-950 transition hover:bg-yellow-300">
                Explore Programs <span aria-hidden="true" className="ml-3">→</span>
              </a>
              <a href="#this-week" className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/50 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">
                This Week&apos;s Schedule
              </a>
            </div>
          </div>
          <div className="mt-16 grid grid-cols-1 divide-y divide-white/15 border-t border-white/15 sm:mt-24 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {["PK3 to Grade 8 Pathway", "Multi-Sport Foundation", "St. Theresa Athletics Led"].map((item, index) => (
              <div key={item} className="flex items-center gap-4 py-5 sm:px-6 sm:first:pl-0">
                <span className="text-xs font-bold text-yellow-300">0{index + 1}</span>
                <span className="text-sm font-bold">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="this-week" className="scroll-mt-40 border-b border-slate-200 bg-slate-50 px-5 py-10 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-800">The weekly lineup</p>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-green-950 sm:text-3xl">This Week</h2>
            </div>
            <Link href="/schedules" className="text-sm font-bold text-green-900 underline decoration-yellow-600 decoration-2 underline-offset-4">View full schedule →</Link>
          </div>
          <p className="mt-3 text-sm text-slate-600">Recurring program times shown below. Check the full schedule for dates and updates.</p>
          <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-xl border border-slate-200 bg-white sm:grid-cols-3 lg:grid-cols-6">
            {week.map((day) => (
              <div key={day.day} className="min-w-0 border-b border-r border-slate-200 p-4">
                <p className="text-xs font-black tracking-widest text-green-800">{day.day}</p>
                <p className="mt-3 text-sm font-bold text-green-950">{day.session}</p>
                <p className="mt-1 text-xs text-slate-600">{day.grades}</p>
                <p className="mt-2 text-xs font-semibold text-slate-800">{day.time}</p>
                <p className="mt-4 flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-green-800">
                  <span className="h-2 w-2 rounded-full bg-green-700" /> SCHEDULED
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="programs" className="scroll-mt-40 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-800">Find your place to play</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-green-950 sm:text-4xl">Programs for every athlete.</h2>
            <p className="mt-4 leading-7 text-slate-600">From first steps to team play, there&apos;s a place to learn, grow, and have fun.</p>
          </div>
          <div aria-label="Filter programs" className="mt-8 flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={`min-h-11 rounded-full border px-4 py-2 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-900 ${
                  filter === item ? "border-yellow-600 bg-yellow-400 text-green-950" : "border-slate-300 bg-white text-green-950 hover:bg-slate-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visiblePrograms.map((program) => (
              <article key={program.title} className={`flex flex-col rounded-xl border border-slate-200 border-t-4 ${program.accent} bg-white p-6 shadow-sm`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-green-950 px-3 py-1 text-xs font-bold text-white">{program.grades}</span>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">{program.status}</span>
                </div>
                <h3 className="mt-5 text-xl font-black text-green-950">{program.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{program.description}</p>
                <div className="mt-5 rounded-lg bg-slate-50 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-green-800">Schedule</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">{program.schedule}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {program.skills.map((skill) => <span key={skill} className="rounded-full border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600">{skill}</span>)}
                </div>
                <div className="mt-auto pt-6">
                  <Link href={program.href} className="flex min-h-11 w-full items-center justify-center rounded-md bg-yellow-400 px-4 py-3 text-sm font-bold text-green-950 transition hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-900">
                    {program.action} <span aria-hidden="true" className="ml-2">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-800">For our families</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-green-950 sm:text-4xl">The Parent Hub</h2>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <article className="rounded-xl border border-slate-200 border-t-4 border-t-yellow-600 bg-white p-7 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-green-800">A note to our community</p>
              <h3 className="mt-3 text-2xl font-black text-green-950">Welcome from the Athletic Director</h3>
              <p className="mt-4 leading-7 text-slate-600">
                Welcome to Little Musketeers Sports, where young athletes can discover new games, develop their skills, and build friendships. We believe great teammates are made through encouragement, teamwork, and the joy of playing together.
              </p>
              <p className="mt-5 text-sm font-bold text-green-900">Little Musketeers Athletics</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-7 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-black text-green-950">Announcements &amp; Updates</h3>
                <Link href="/announcements" className="text-sm font-bold text-green-900 underline decoration-yellow-600 decoration-2 underline-offset-4">View all →</Link>
              </div>
              <div className="mt-4 divide-y divide-slate-200">
                {announcements.map((item) => (
                  <div key={item.title} className="py-4">
                    <p className="text-[10px] font-bold tracking-widest text-green-800">{item.label}</p>
                    <h4 className="mt-1 font-bold text-green-950">{item.title}</h4>
                    <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <footer id="contact" className="scroll-mt-40 bg-green-950 px-5 py-10 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-lg font-extrabold">Little Musketeers Sports</p>
            <p className="mt-2 text-sm text-green-100">One for all. All for one.</p>
          </div>
          <div className="text-sm">
            <p className="text-green-100">Questions? We&apos;re here to help.</p>
            <a href="mailto:VariableYSports@Gmail.com" className="mt-1 inline-block font-bold text-yellow-300 underline underline-offset-4">VariableYSports@Gmail.com</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
