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
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-slate-100 px-4 py-3 text-emerald-950 sm:px-6">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="shrink-0 text-xl font-bold tracking-tight hover:opacity-90 sm:text-2xl"
          >
            Little Musketeers <span className="text-emerald-800">Sports</span>
          </Link>
          <Link
            href="/"
            className="self-start whitespace-nowrap text-sm font-medium text-emerald-900 hover:text-amber-700 sm:self-auto"
          >
            &larr; Back to Home
          </Link>
        </div>
      </header>

      <section className="border-b border-emerald-900/10 bg-emerald-950 px-4 py-8 text-white sm:px-6 sm:py-10">
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex rounded-full border border-amber-300/60 bg-white/5 px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-200">
            Grades 1–4 &bull; Co-ed &bull; Saturdays
          </span>
          <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Co-ed Basketball League
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-white/80 sm:text-lg">
                Focused on skill development, teamwork, and game understanding
                in a positive and structured environment.
              </p>
            </div>
            <a
              href={SQUARE_PAYMENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 shrink-0 items-center justify-center self-start rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-emerald-950 shadow-sm transition hover:bg-amber-300 md:self-auto"
            >
              Register &amp; Pay: $175 &rarr;
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-5 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-2 lg:px-8">
        <div className="rounded-2xl border border-slate-200 border-t-4 border-t-emerald-900 bg-white p-5 shadow-sm sm:p-6">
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

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 border-t-4 border-t-amber-500 bg-white p-5 shadow-sm sm:p-6">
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

        <section className="lg:col-span-2">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Season calendar
              </p>
              <h2 className="mt-1 text-2xl font-bold text-emerald-950">
                Saturday Session Dates
              </h2>
            </div>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {schedule.map((item) => (
              <div
                key={item.date}
                className="flex flex-col justify-between gap-1 rounded-xl border border-slate-200 bg-white px-4 py-3 transition hover:border-amber-300 hover:bg-amber-50 sm:flex-row sm:items-center"
              >
                <span className="font-semibold text-emerald-950">
                  {item.date}
                </span>
                <span className="text-sm font-medium text-slate-600">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Navigation */}
        <div className="flex flex-wrap justify-center gap-3 lg:col-span-2">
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
