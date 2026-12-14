import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top bar */}
      <header className="border-b-4 border-amber-400 bg-emerald-900 px-6 py-4 text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">
            Little Musketeers <span className="text-amber-400">Sports</span>
          </h1>
          <nav className="hidden space-x-6 text-sm font-medium text-emerald-100 sm:flex">
            <Link href="/fundamentals" className="hover:text-amber-300">
              FUNdamentals
            </Link>
            <Link href="/club-sports" className="hover:text-amber-300">
              Club Sports
            </Link>
            <Link href="/leagues" className="hover:text-amber-300">
              Leagues
            </Link>
            <Link href="/schedules" className="hover:text-amber-300">
              Schedules
            </Link>
            <Link href="/announcements" className="hover:text-amber-300">
              Announcements
            </Link>
          </nav>
        </div>
      </header>

      {/* Welcome section */}
      <section className="border-b border-slate-200 bg-slate-100 px-6 py-16 text-center">
        <span className="inline-block rounded-full border border-amber-300 bg-amber-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-950">
          PK4 – Middle School
        </span>
        <h2 className="mt-4 text-4xl font-extrabold text-emerald-950">
          Youth Sports for Every Musketeer
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          FUNdamentals, club sports, leagues, and summer camp for children from
          PK4 through middle school. Everything parents need, in one place.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/leagues"
            className="rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-emerald-950 shadow-sm transition hover:bg-amber-300"
          >
            View Leagues &amp; Register
          </Link>
          <Link
            href="/schedules"
            className="rounded-lg border border-emerald-900 bg-white px-6 py-3 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50"
          >
            View Schedules
          </Link>
        </div>
      </section>

      {/* 4 Programs Grid */}
      <section className="mx-auto max-w-5xl px-6 py-14">
        <h2 className="mb-8 text-center text-3xl font-bold text-emerald-950">
          Our Programs
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. FUNdamentals */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 border-t-4 border-t-emerald-800 bg-white p-6 shadow-sm">
            <div>
              <h3 className="text-xl font-bold text-emerald-950">
                FUNdamentals
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Skill-building and active play for younger athletes learning the
                basics in a fun, supportive setting.
              </p>
            </div>
            <Link
              href="/fundamentals"
              className="mt-6 inline-block rounded-lg bg-emerald-900 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Learn More
            </Link>
          </div>

          {/* 2. Club Sports */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 border-t-4 border-t-amber-400 bg-white p-6 shadow-sm">
            <div>
              <h3 className="text-xl font-bold text-emerald-950">
                Club Sports
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                After-school sports clubs focused on teamwork, sportsmanship,
                and athletic development across multiple sports.
              </p>
            </div>
            <Link
              href="/club-sports"
              className="mt-6 inline-block rounded-lg bg-emerald-900 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Explore Clubs
            </Link>
          </div>

          {/* 3. Leagues */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 border-t-4 border-t-emerald-800 bg-white p-6 shadow-sm">
            <div>
              <h3 className="text-xl font-bold text-emerald-950">Leagues</h3>
              <p className="mt-2 text-sm text-slate-600">
                Structured Saturday games, practices, and championship play
                for elementary divisions.
              </p>
            </div>
            <Link
              href="/leagues"
              className="mt-6 inline-block rounded-lg bg-amber-400 px-4 py-2 text-center text-sm font-bold text-emerald-950 transition hover:bg-amber-300"
            >
              View Leagues
            </Link>
          </div>

          {/* 4. Schedules & Updates */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 border-t-4 border-t-amber-400 bg-white p-6 shadow-sm">
            <div>
              <h3 className="text-xl font-bold text-emerald-950">
                Parent Hub
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Check game times, practice calendars, and important weather or
                program announcements.
              </p>
            </div>
            <Link
              href="/announcements"
              className="mt-6 inline-block rounded-lg bg-emerald-900 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Announcements
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-100 px-6 py-8 text-center text-sm text-slate-600">
        <p className="font-semibold text-emerald-950">
          Little Musketeers Sports
        </p>
        <p className="mt-1">Youth Athletics &amp; Programs</p>
      </footer>
    </main>
  );
}
