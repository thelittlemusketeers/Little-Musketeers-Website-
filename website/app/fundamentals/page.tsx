import Link from "next/link";

export default function FundamentalsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top bar */}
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

      {/* Page title */}
      <section className="border-b border-slate-200 bg-slate-100 px-6 py-12 text-center">
        <span className="inline-block rounded-full border border-amber-300 bg-amber-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-950">
          PK4 – Grade 3 &bull; Co-ed
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-emerald-950">
          FUNdamentals PK4–3
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-600">
          Playful, skill-building sports sessions designed to get young athletes moving and having fun.
        </p>
      </section>

      {/* Weekday Sessions */}
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-12">
        {/* Monday / Wednesday Card: PK4 & Kindergarten */}
        <div className="overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-emerald-800 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-6 py-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Mondays &amp; Wednesdays &bull; 5:00 PM
              </span>
              <h2 className="text-xl font-bold text-emerald-950">
                PK4 &amp; Kindergarten
              </h2>
            </div>
            <span className="rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-bold uppercase text-emerald-950">
              PK4 &amp; K &bull; Co-ed
            </span>
          </div>

          <div className="grid gap-4 px-6 py-5 sm:grid-cols-2">
            {/* Session 1: Soccer */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-200 border-t-4 border-t-emerald-800 bg-slate-50 p-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                  Session 1
                </p>
                <h3 className="mt-1 text-lg font-bold text-emerald-950">
                  Soccer
                </h3>
                <p className="mt-2 text-sm text-slate-700">
                  <strong>January:</strong> 11, 13, 20, 25, 27
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  <strong>February:</strong> 1, 3, 8
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  <strong>Weather Flex Dates:</strong> February 17, 22
                </p>
              </div>
              <a
                href="https://square.link"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-lg border border-emerald-800 bg-white px-4 py-2 text-center text-xs font-bold text-emerald-900 transition hover:bg-emerald-50"
              >
                Register &amp; Pay: Soccer ($200) &rarr;
              </a>
            </div>

            {/* Session 2: Track & Field */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-200 border-t-4 border-t-amber-400 bg-slate-50 p-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                  Session 2
                </p>
                <h3 className="mt-1 text-lg font-bold text-emerald-950">
                  Track &amp; Field
                </h3>
                <p className="mt-2 text-sm text-slate-700">
                  <strong>February:</strong> 24
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  <strong>March:</strong> 1, 3, 8, 10, 17, 22, 24
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  <strong>Weather Flex Dates:</strong> To be announced
                </p>
              </div>
              <a
                href="https://square.link"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-lg border border-emerald-800 bg-white px-4 py-2 text-center text-xs font-bold text-emerald-900 transition hover:bg-emerald-50"
              >
                Register &amp; Pay: Track &amp; Field ($200) &rarr;
              </a>
            </div>
          </div>
        </div>

        {/* Tuesday / Thursday Card: Grades 1-3 */}
        <div className="overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-amber-400 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-6 py-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Tuesdays &amp; Thursdays &bull; 5:00 PM – 6:00 PM
              </span>
              <h2 className="text-xl font-bold text-emerald-950">
                Grades 1–3
              </h2>
            </div>
            <span className="rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-bold uppercase text-emerald-950">
              Grades 1–3 &bull; Co-ed
            </span>
          </div>

          <div className="p-6">
            <div className="flex flex-col justify-between gap-4 rounded-lg border border-slate-200 border-t-4 border-t-emerald-800 bg-slate-50 p-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                  Session 1
                </p>
                <h3 className="mt-1 text-lg font-bold text-emerald-950">
                  Basketball
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  <strong>January:</strong> 12, 14, 19, 21, 26, 28 &nbsp;|&nbsp;{" "}
                  <strong>February:</strong> 2, 4
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  <strong>Weather Flex Dates:</strong> February 9, 11
                </p>
              </div>
              <a
                href="https://square.link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block shrink-0 rounded-lg border border-emerald-800 bg-white px-4 py-2 text-center text-xs font-bold text-emerald-900 transition hover:bg-emerald-50"
              >
                Register &amp; Pay: Basketball ($200) &rarr;
              </a>
            </div>
          </div>
        </div>

        {/* Pricing & Multi-Sport Bundles */}
        <div className="overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-emerald-800 bg-white shadow-sm">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
            <h2 className="text-xl font-bold text-emerald-950">
              Pricing &amp; Multi-Sport Bundles
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Prices include a one-time $50 non-refundable registration fee per participant.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 border-b border-slate-200 px-6 py-5 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center">
              <p className="text-xs font-bold uppercase text-slate-500">1 Sport</p>
              <p className="mt-1 text-lg font-extrabold text-emerald-950">$200</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center">
              <p className="text-xs font-bold uppercase text-slate-500">2 Sports</p>
              <p className="mt-1 text-lg font-extrabold text-emerald-950">$340</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center">
              <p className="text-xs font-bold uppercase text-slate-500">3 Sports</p>
              <p className="mt-1 text-lg font-extrabold text-emerald-950">$485</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center">
              <p className="text-xs font-bold uppercase text-slate-500">4 Sports</p>
              <p className="mt-1 text-lg font-extrabold text-emerald-950">$630</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center">
              <p className="text-xs font-bold uppercase text-slate-500">5 Sports</p>
              <p className="mt-1 text-lg font-extrabold text-emerald-950">$775</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-center">
              <p className="text-xs font-bold uppercase text-slate-500">6 Sports</p>
              <p className="mt-1 text-lg font-extrabold text-emerald-950">$890</p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 bg-white px-6 py-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-bold text-emerald-950">
