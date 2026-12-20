import Link from "next/link";

export default function ClubSportsPage() {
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
            Grades 3–8 &bull; Co-ed &bull; Fridays 3:00 PM – 5:00 PM
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Club Sports
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-white/80 sm:text-lg">
            Multi-sport sessions, friendly competitions, and games.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-5 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-emerald-900 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-900/20 bg-emerald-950 px-5 py-4 text-white sm:px-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-200">
                Fridays &bull; 3:00 PM – 5:00 PM
              </span>
              <h2 className="mt-1 text-xl font-bold">
                2027 Friday Sports Club
              </h2>
            </div>
            <span className="rounded-full border border-amber-300/60 bg-white/5 px-3 py-1 text-xs font-bold uppercase text-amber-100">
              Grades 3–8
            </span>
          </div>

          {/* Individual Sport Sessions */}
          <div className="grid gap-4 border-b border-slate-200 p-4 sm:grid-cols-2 sm:p-5 lg:p-6">
            {/* Session 1: Volleyball */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 border-t-4 border-t-emerald-800 bg-slate-50 p-4 sm:p-5">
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
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-900 px-4 py-2 text-center text-sm font-bold text-white transition hover:bg-emerald-800"
              >
                Register &amp; Pay: Volleyball ($150) &rarr;
              </a>
            </div>

            {/* Session 2: Flag-Football */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 border-t-4 border-t-amber-500 bg-slate-50 p-4 sm:p-5">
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
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-900 px-4 py-2 text-center text-sm font-bold text-white transition hover:bg-emerald-800"
              >
                Register &amp; Pay: Flag-Football ($150) &rarr;
              </a>
            </div>
          </div>

          {/* 2-Sport Bundle Bar */}
          <div className="flex flex-col justify-between gap-4 bg-white px-5 py-4 sm:flex-row sm:items-center sm:px-6">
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
        <div className="flex flex-wrap justify-center gap-3">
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
