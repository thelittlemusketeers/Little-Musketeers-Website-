import Link from "next/link";

export default function ClubSportsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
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
      <section className="border-b border-slate-200 bg-slate-100 px-6 py-12 text-center">
        <span className="inline-block rounded-full border border-amber-300 bg-amber-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-950">
          Grades 3–8 &bull; Co-ed
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-emerald-950">
          Club Sports
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-600">
          Co-ed skill development, friendly competitions, and modified games.
        </p>
        <div className="mt-6">
          <a
            href="#register"
            className="inline-block rounded-lg bg-amber-400 px-7 py-3 text-sm font-bold text-emerald-950 shadow-sm transition hover:bg-amber-300"
          >
            Register Below
          </a>
        </div>
      </section>

      {/* Club Details */}
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-12">
        <div className="overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-emerald-800 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-6 py-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Fridays &bull; 3:00 PM – 5:00 PM
              </span>
              <h2 className="text-2xl font-bold text-emerald-950">
                2027 Friday Sports Club
              </h2>
            </div>
            <span className="rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-bold uppercase text-emerald-950">
              Grades 3–8 &bull; Co-ed
            </span>
          </div>

          <div className="grid gap-4 border-b border-slate-200 px-6 py-5 sm:grid-cols-2">
            <div className="flex flex-col justify-between rounded-lg border border-slate-200 border-t-4 border-t-emerald-800 bg-slate-50 p-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                  Session 1
                </p>
                <h3 className="mt-1 text-lg font-bold text-emerald-950">
                  Volleyball
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  <strong>Dates:</strong> January 8, 15, 22, 29
                </p>
              </div>
              <a
                href="https://square.link"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-lg border border-emerald-800 bg-white px-4 py-2 text-center text-xs font-bold text-emerald-900 transition hover:bg-emerald-50"
              >
                Pay Volleyball Only ($150) &rarr;
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-slate-200 border-t-4 border-t-amber-400 bg-slate-50 p-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                  Session 2
                </p>
                <h3 className="mt-1 text-lg font-bold text-emerald-950">
                  Flag-Football
                </h3>
                <p className="mt-1 text-sm text-slate-700">
                  <strong>Dates:</strong> February 5, 19, 26 &nbsp;|&nbsp; March 5
                </p>
              </div>
              <a
                href="https://square.link"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-lg border border-emerald-800 bg-white px-4 py-2 text-center text-xs font-bold text-emerald-900 transition hover:bg-emerald-50"
              >
                Pay Flag-Football Only ($150) &rarr;
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 bg-white px-6 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">
                Program Fees
              </p>
              <p className="mt-1 font-bold text-emerald-950">
                $150 (1 Session) &nbsp;|&nbsp; $275 (Both Sessions)
              </p>
              <p className="text-xs text-slate-600">
                $25 sibling discount per sibling
              </p>
            </div>

            <a
              href="https://square.link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg bg-amber-400 px-5 py-2.5 text-center text-sm font-bold text-emerald-950 shadow-sm transition hover:bg-amber-300"
            >
              Pay Bundle: Both Sports ($275 — Save $25!) &rarr;
            </a>
          </div>
        </div>

        {/* Embedded Friday Sports Club Registration Form & Square Checkout */}
        <div id="register" className="pt-6">
          <div className="mb-6 text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Step 1: Register &bull; Step 2: Pay Online
            </span>
            <h2 className="mt-1 text-2xl font-bold text-emerald-950">
              Friday Sports Club Registration &amp; Payment
            </h2>
          </div>

          {/* Square Online Payment Box */}
          <div className="mb-6 rounded-xl border border-slate-200 border-t-4 border-t-amber-400 bg-white p-6 shadow-sm">
            <h3 className="text-center text-lg font-bold text-emerald-950">
              Pay Online with Card (Square)
            </h3>
            <p className="mt-1 text-center text-sm text-slate-600">
              Select your session option below to complete payment securely via Square:
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <a
                href="https://square.link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center rounded-lg border-2 border-emerald-900 bg-white px-4 py-3 text-center transition hover:bg-emerald-50"
              >
                <span className="text-xs font-bold uppercase text-emerald-800">
                  Session 1 Only
                </span>
                <span className="mt-0.5 text-sm font-extrabold text-emerald-950">
                  Volleyball — $150
                </span>
              </a>

              <a
                href="https://square.link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center rounded-lg border-2 border-emerald-900 bg-white px-4 py-3 text-center transition hover:bg-emerald-50"
              >
                <span className="text-xs font-bold uppercase text-emerald-800">
                  Session 2 Only
                </span>
                <span className="mt-0.5 text-sm font-extrabold text-emerald-950">
                  Flag-Football — $150
                </span>
              </a>

              <a
                href="https://square.link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center rounded-lg border-2 border-amber-400 bg-amber-400 px-4 py-3 text-center shadow-sm transition hover:bg-amber-300"
              >
                <span className="text-xs font-bold uppercase text-emerald-950">
                  Both Sessions (Save $25)
                </span>
                <span className="mt-0.5 text-sm font-extrabold text-emerald-950">
                  2-Sport Bundle — $275
                </span>
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLScaUGJQDBZctIC1RY9M80cnLtE_BYH6WY5yNz20zUz88SpDdA/viewform?usp=header"
              width="100%"
              height="1550"
              frameBorder="0"
              marginHeight={0}
              marginWidth={0}
              title="Friday Sports Club Registration"
            >
              Loading…
            </iframe>
          </div>
        </div>

        {/* Bottom Navigation Buttons */}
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
