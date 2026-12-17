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
          Grades 3–8 &bull; Co-ed &bull; Fridays 3:00 PM – 5:00 PM
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-emerald-950">
          Club Sports
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-600">
          Multi-sport sessions, friendly competitions, and games.
        </p>
      </section>

      {/* Friday Sessions & Square Checkout */}
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-12">
        <div className="overflow-hidden rounded-xl border border-slate-200 border-t-4 border-t-emerald-800 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-6 py-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Fridays &bull; 3:00 PM – 5:00 PM
              </span>
              <h2 className="text-xl font-bold text-emerald-950">
                2027 Friday Sports Club
              </h2>
            </div>
            <span className="rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-bold uppercase text-emerald-950">
              Grades 3–8
            </span>
          </div>

          {/* Individual Sport Sessions */}
          <div className="grid gap-4 border-b border-slate-200 px-6 py-5 sm:grid-cols-2">
            {/* Session 1: Volleyball */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-200 border-t-4 border-t-emerald-800 bg-slate-50 p-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                  Session 1
                </p>
                <h3 className="mt-1 text-lg font-bold text-emerald-950">
                  Volleyball
                </h3>
                <p className="mt-2 text-sm text-slate-700">
                  <strong>January:</strong> 8, 15, 22, 29
                </p>
              </div>
              <a
                href="https://square.link/u/Eajay7c9"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-lg border border-emerald-800 bg-white px-4 py-2 text-center text-xs font-bold text-emerald-900 transition hover:bg-emerald-50"
              >
                Register &amp; Pay: Volleyball ($150) &rarr;
              </a>
            </div>

            {/* Session 2: Flag-Football */}
            <div className="flex flex-col justify-between rounded-lg border border-slate-200 border-t-4 border-t-amber-400 bg-slate-50 p-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                  Session 2
                </p>
                <h3 className="mt-1 text-lg font-bold text-emerald-950">
                  Flag-Football
                </h3>
                <p className="mt-2 text-sm text-slate-700">
                  <strong>February:</strong> 5, 19, 26 &nbsp;|&nbsp;{" "}
                  <strong>March:</strong> 5
                </p>
              </div>
              <a
                href="https://square.link/u/LbJOSX8y"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-lg border border-emerald-800 bg-white px-4 py-2 text-center text-xs font-bold text-emerald-900 transition hover:bg-emerald-50"
              >
                Register &amp; Pay: Flag-Football ($150) &rarr;
              </a>
            </div>
          </div>

          {/* 2-Sport Bundle Bar */}
          <div className="flex flex-col justify-between gap-4 bg-white px-6 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase text-emerald-800">
                2-Sport Bundle &bull; Save $25
              </p>
              <p className="mt-1 text-base font-bold text-emerald-950">
                Volleyball + Flag-Football — $275
              </p>
            </div>

            <a
              href="https://square.link/u/rI0vWhXs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block shrink-0 rounded-lg bg-amber-400 px-5 py-2.5 text-center text-xs font-bold text-emerald-950 shadow-sm transition hover:bg-amber-300"
            >
              Register &amp; Pay: Both Sports ($275) &rarr;
            </a>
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
