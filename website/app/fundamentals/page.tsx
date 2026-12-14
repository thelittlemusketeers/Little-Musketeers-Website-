import Link from "next/link";

export default function FundamentalsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top bar: Warm Gold with Deep Forest Green Border (Inverted) */}
      <header className="border-b-4 border-emerald-900 bg-amber-400 px-6 py-4 text-emerald-950">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-extrabold tracking-tight hover:opacity-90"
          >
            Little Musketeers <span className="text-emerald-900">Sports</span>
          </Link>
          <Link
            href="/"
            className="text-sm font-bold text-emerald-950 hover:text-emerald-800"
          >
            &larr; Back to Home
          </Link>
        </div>
      </header>

      {/* Page title: Deep Forest Green Hero Banner (Inverted) */}
      <section className="border-b border-slate-200 bg-emerald-900 px-6 py-12 text-center text-white">
        <span className="inline-block rounded-full border border-amber-300 bg-amber-400 px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-950">
          Weekday Skill-Building
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-white">
          FUNdamentals
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-emerald-100">
          Weekday skill-building sports sessions organized by day slot.
        </p>
      </section>

      {/* Weekday Sessions */}
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-12">
        <div className="overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-amber-400 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-100 px-6 py-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Mondays &amp; Wednesdays
              </span>
              <h2 className="text-xl font-bold text-emerald-950">
                Weekday Session
              </h2>
            </div>
            <span className="rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-bold uppercase text-emerald-950">
              Coming Soon
            </span>
          </div>
          <div className="px-6 py-4 text-sm text-slate-600">
            Sports, grades, dates, and fee details coming soon.
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-emerald-800 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-100 px-6 py-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Tuesdays &amp; Thursdays
              </span>
              <h2 className="text-xl font-bold text-emerald-950">
                Weekday Session
              </h2>
            </div>
            <span className="rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-bold uppercase text-emerald-950">
              Coming Soon
            </span>
          </div>
          <div className="px-6 py-4 text-sm text-slate-600">
            Sports, grades, dates, and fee details coming soon.
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link
            href="/schedules"
            className="inline-block rounded-lg bg-amber-400 px-6 py-3 font-bold text-emerald-950 shadow-sm transition hover:bg-amber-300"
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
