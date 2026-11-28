import Link from "next/link";

export default function FundamentalsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Top bar */}
      <header className="bg-blue-900 px-6 py-4 text-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link href="/" className="text-2xl font-bold hover:opacity-90">
            Little Musketeers Sports
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-blue-100 hover:text-white"
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      {/* Page title */}
      <section className="bg-blue-50 px-6 py-12 text-center">
        <h1 className="text-4xl font-bold text-blue-900">FUNdamentals</h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-700">
          Weekday skill-building sports sessions organized by day slot.
        </p>
      </section>

      {/* Weekday Sessions */}
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-12">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-6 py-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                Mondays &amp; Wednesdays
              </span>
              <h2 className="text-xl font-bold text-slate-900">
                Weekday Session
              </h2>
            </div>
            <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-bold uppercase text-slate-700">
              Coming Soon
            </span>
          </div>
          <div className="px-6 py-4 text-sm text-slate-600">
            Sports, grades, dates, and fee details coming soon.
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-6 py-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                Tuesdays &amp; Thursdays
              </span>
              <h2 className="text-xl font-bold text-slate-900">
                Weekday Session
              </h2>
            </div>
            <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-bold uppercase text-slate-700">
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
            className="inline-block rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800"
          >
            View Calendar
          </Link>
          <Link
            href="/"
            className="inline-block rounded-lg border-2 border-blue-900 px-6 py-3 font-semibold text-blue-900 hover:bg-blue-50"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
