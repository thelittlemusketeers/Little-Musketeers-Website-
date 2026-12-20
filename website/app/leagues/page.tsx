import Link from "next/link";

const schedule = [
  { date: "Saturday, January 30", title: "Team Practice & Training Camp" },
  { date: "Saturday, February 6", title: "Team Practice" },
  { date: "Saturday, February 13", title: "Game Day #1" },
  { date: "Saturday, February 20", title: "Game Day #2" },
  { date: "Saturday, February 27", title: "Game Day #3" },
  { date: "Saturday, March 6", title: "Game Day #4" },
  { date: "Saturday, March 13", title: "Game Day #5" },
  {
    date: "Saturday, March 20",
    title: "Final Game Day, Championship & Medals",
  },
];

const SQUARE_PAYMENT_URL = "https://square.link/u/GQuWxfna";

export default function LeaguesPage() {
  return (
    <main className="min-h-screen bg-amber-50 text-slate-900">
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
      <section className="warm-hero px-6 py-12 text-center">
        <span className="inline-block rounded-full border border-amber-300 bg-amber-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-950">
          Grades 1–4 &bull; Co-ed &bull; Saturdays
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-emerald-950">
          Co-ed Basketball League
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-600">
          Focused on skill development, teamwork, and game understanding in a
          positive and structured environment.
        </p>
        <div className="mt-6">
          <a
            href={SQUARE_PAYMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-amber-400 px-7 py-3 text-sm font-bold text-emerald-950 shadow-sm transition hover:bg-amber-300"
          >
            Register &amp; Pay: $175 &rarr;
          </a>
        </div>
      </section>

      {/* Info Cards & Schedule */}
      <section className="mx-auto max-w-4xl space-y-8 px-6 py-12">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-amber-100 border-t-4 border-t-emerald-800 bg-white p-6 shadow-md shadow-emerald-950/5">
            <h2 className="text-lg font-bold text-emerald-950">
              Divisions &amp; Times
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <strong className="text-slate-900">
                  Division 1 (Grades 1 &amp; 2):
                </strong>{" "}
                Saturdays at 9:00 AM
              </li>
              <li>
                <strong className="text-slate-900">
                  Division 2 (Grades 3 &amp; 4):
                </strong>{" "}
                Saturdays at 10:00 AM
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-amber-100 border-t-4 border-t-amber-400 bg-white p-6 shadow-md shadow-emerald-950/5">
            <div>
              <h2 className="text-lg font-bold text-emerald-950">Program Fee</h2>
              <p className="mt-3 text-sm text-slate-600">
                <strong className="text-slate-900">$175</strong> — Pay online via
                Card or Apple Pay. After checkout, you&apos;ll be redirected to
                submit your player&apos;s grade and shirt size.
              </p>
            </div>
            <a
              href={SQUARE_PAYMENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-lg bg-emerald-900 px-5 py-2.5 text-center text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800"
            >
              Register &amp; Pay: $175 &rarr;
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-emerald-950">
            Saturday Session Dates
          </h2>
          <div className="mt-4 divide-y divide-amber-100 overflow-hidden rounded-2xl border border-amber-100 bg-white shadow-md shadow-emerald-950/5">
            {schedule.map((item) => (
              <div
                key={item.date}
                className="flex flex-col justify-between px-6 py-4 transition hover:bg-amber-50 sm:flex-row sm:items-center"
              >
                <span className="font-semibold text-emerald-900">
                  {item.date}
                </span>
                <span className="text-sm font-medium text-slate-600">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link
            href="/schedules"
            className="inline-block rounded-lg bg-emerald-900 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
          >
            View Calendar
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
