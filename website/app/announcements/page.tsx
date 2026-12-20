import Link from "next/link";
import { SiteFooter, SiteHeader } from "../site-chrome";

export default function AnnouncementsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <SiteHeader />

      {/* Page title */}
      <section className="bg-green-950 px-6 py-16 text-center text-white">
        <span className="inline-block rounded-full border border-yellow-400/50 px-4 py-1 text-xs font-bold uppercase tracking-wider text-yellow-300">
          Winter / Spring 2027
        </span>
        <h1 className="mt-4 text-4xl font-extrabold">
          Announcements
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-green-50">
          Latest program updates, registration notices, and important reminders
          for families.
        </p>
      </section>

      {/* Announcements List */}
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-12">
        {/* 1. Friday Club Sports Announcement */}
        <article className="rounded-2xl border border-slate-200 border-t-4 border-t-green-900 bg-white p-6 shadow-md shadow-green-950/5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-green-950">
              Starts January 8
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-bold text-green-950">
            2027 Friday Sports Club (Grades 3–8)
          </h2>

          <p className="mt-3 text-slate-600">
            Registration is open for our co-ed Friday afternoon sessions featuring
            Volleyball and Flag-Football skill development, friendly competitions,
            and modified games.
          </p>

          <ul className="mt-5 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800">
            <li>
              <strong>Session Dates:</strong> Fridays, January 8 – March 5
              (Volleyball in Jan; Flag-Football in Feb/Mar)
            </li>
            <li>
              <strong>Session Time:</strong> 3:00 PM – 5:00 PM
            </li>
            <li>
              <strong>Program Fee:</strong> $150 (1 Sport) &nbsp;|&nbsp; $275
              (Both Sports — Save $25) via Square
            </li>
          </ul>

          <div className="mt-6">
            <Link
              href="/club-sports"
              className="inline-block rounded-lg bg-yellow-400 px-6 py-3 text-sm font-semibold text-green-950 transition hover:bg-yellow-300"
            >
              View Club Sports &amp; Register &rarr;
            </Link>
          </div>
        </article>

        {/* 2. FUNdamentals PK4-3 Announcement */}
        <article className="rounded-2xl border border-slate-200 border-t-4 border-t-green-900 bg-white p-6 shadow-md shadow-green-950/5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-green-950">
              Starts January 11
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-bold text-green-950">
            Winter/Spring FUNdamentals (Grades PK4–3)
          </h2>

          <p className="mt-3 text-slate-600">
            Weekday skill-building sessions across Soccer, Track &amp; Field,
            Volleyball, and Flag Football designed to build coordination,
            confidence, and teamwork.
          </p>

          <ul className="mt-5 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800">
            <li>
              <strong>Mon / Wed (PK4 &amp; Kindergarten):</strong> Soccer (Jan 11 –
              Feb 8) &amp; Track &amp; Field (Feb 24 – Mar 24)
            </li>
            <li>
              <strong>Tue / Thu (Grades K–3):</strong> Volleyball for Grades 1–3
              (Jan 12 – Feb 4) &amp; Flag Football for Grades K–2 (Feb 16 – Mar 11)
            </li>
            <li>
              <strong>Session Time:</strong> 5:00 PM – 5:40 PM
            </li>
          </ul>

          <div className="mt-6">
            <Link
              href="/fundamentals"
              className="inline-block rounded-lg bg-yellow-400 px-6 py-3 text-sm font-semibold text-green-950 transition hover:bg-yellow-300"
            >
              View FUNdamentals &amp; Register &rarr;
            </Link>
          </div>
        </article>

        {/* 3. Basketball League Announcement */}
        <article className="rounded-2xl border border-slate-200 border-t-4 border-t-green-900 bg-white p-6 shadow-md shadow-green-950/5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-green-950">
              Starts January 30
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-bold text-green-950">
            Co-ed Basketball League (Grades 1–4)
          </h2>

          <p className="mt-3 text-slate-600">
            Registration is now open for our Saturday Co-ed Basketball League
            focused on skill development, teamwork, and game understanding in a
            positive, structured environment.
          </p>

          <ul className="mt-5 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800">
            <li>
              <strong>Season Dates:</strong> Saturdays, January 30 – March 20
              (opens with Training Camp on Jan. 30)
            </li>
            <li>
              <strong>Session Times:</strong> 9:00 AM (Grades 1 &amp; 2)
              &nbsp;|&nbsp; 10:00 AM (Grades 3 &amp; 4)
            </li>
            <li>
              <strong>Program Fee:</strong> $175 — Pay online via Square (or
              Check payable to Variable Y Sports)
            </li>
          </ul>

          <div className="mt-6">
            <Link
              href="/leagues"
              className="inline-block rounded-lg bg-yellow-400 px-6 py-3 text-sm font-bold text-green-950 shadow-sm transition hover:bg-yellow-300"
            >
              View Full League Details &amp; Register &rarr;
            </Link>
          </div>
        </article>

        {/* Email-Only Contact Note */}
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-center text-xs text-slate-600 shadow-md shadow-green-950/5">
          Have a question? Email us anytime at{" "}
          <a
            href="mailto:VariableYSports@Gmail.com"
            className="font-semibold text-green-900 underline"
          >
            VariableYSports@Gmail.com
          </a>
          .
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link
            href="/"
            className="inline-block rounded-lg border-2 border-green-900 bg-slate-50 px-6 py-3 font-semibold text-green-900 transition hover:bg-slate-200"
          >
            Back to Home
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
