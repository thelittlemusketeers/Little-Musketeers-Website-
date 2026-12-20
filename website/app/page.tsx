import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-amber-50 text-slate-900">
      {/* Top bar */}
      <header className="border-b-4 border-amber-400 bg-emerald-900 px-6 py-4 text-white">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-2xl font-bold tracking-tight">
            Little Musketeers <span className="text-amber-400">Sports</span>
          </h1>
        </div>
      </header>

      {/* Welcome section */}
      <section className="relative isolate overflow-hidden border-b border-amber-200 bg-gradient-to-br from-amber-50 via-white to-emerald-50 px-6 py-16 text-center sm:py-24">
        <div
          aria-hidden="true"
          className="absolute -left-20 top-8 -z-10 h-48 w-48 rounded-full bg-amber-200/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -right-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-emerald-200/50 blur-3xl"
        />
        <div className="mx-auto max-w-4xl">
          <p className="mx-auto inline-flex rounded-full border border-emerald-200 bg-white/80 px-4 py-1.5 text-sm font-bold text-emerald-900 shadow-sm">
            Sports for PK3 through Grade 8
          </p>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-emerald-950 sm:text-5xl">
            Big fun. Brave moves.
            <br className="hidden sm:block" /> Great teamwork.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-700">
            A welcoming place for young athletes to learn new skills, build
            confidence, and enjoy being part of a team.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="#programs"
              className="inline-flex justify-center rounded-full bg-amber-400 px-6 py-3 font-bold text-emerald-950 shadow-sm transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
            >
              Explore Programs
            </Link>
            <Link
              href="/schedules"
              className="inline-flex justify-center rounded-full border-2 border-emerald-900 bg-white px-6 py-3 font-bold text-emerald-900 transition hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
            >
              See the Calendar
            </Link>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section id="programs" className="px-6 py-14 sm:py-16">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-emerald-950">
            Find Your Way to Play
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-slate-600">
            Explore programs for every age and stage.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* 1. FUNdamentals */}
          <div className="flex flex-col justify-between rounded-2xl border border-amber-100 border-t-4 border-t-emerald-800 bg-white p-6 shadow-md shadow-emerald-950/5">
            <div>
              <span className="inline-block rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-xs font-bold uppercase text-emerald-950">
                Grades PK4–3
              </span>
              <h3 className="mt-2 text-xl font-bold text-emerald-950">
                FUNdamentals
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Core sports skills, coordination, and playful games.
              </p>
            </div>
            <Link
              href="/fundamentals"
              className="mt-4 inline-block rounded-lg bg-emerald-900 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              View FUNdamentals
            </Link>
          </div>

          {/* Saturday Sports */}
          <div className="flex flex-col justify-between rounded-2xl border border-amber-100 border-t-4 border-t-amber-400 bg-white p-6 shadow-md shadow-emerald-950/5">
            <div>
              <span className="inline-block rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-xs font-bold uppercase text-emerald-950">
                PK3
              </span>
              <h3 className="mt-2 text-xl font-bold text-emerald-950">
                Saturday Sports
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Saturday sports opportunities for PK3 students. Program
                details coming soon.
              </p>
            </div>
          </div>

          {/* 2. Club Sports */}
          <div className="flex flex-col justify-between rounded-2xl border border-amber-100 border-t-4 border-t-amber-400 bg-white p-6 shadow-md shadow-emerald-950/5">
            <div>
              <span className="inline-block rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-xs font-bold uppercase text-emerald-950">
                Grades 3–8
              </span>
              <h3 className="mt-2 text-xl font-bold text-emerald-950">
                Club Sports
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Multi-sport sessions, friendly competitions, and games.
              </p>
            </div>
            <Link
              href="/club-sports"
              className="mt-4 inline-block rounded-lg bg-emerald-900 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              View Club Sports
            </Link>
          </div>

          {/* 3. Leagues */}
          <div className="flex flex-col justify-between rounded-2xl border border-amber-100 border-t-4 border-t-emerald-800 bg-white p-6 shadow-md shadow-emerald-950/5">
            <div>
              <span className="inline-block rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-bold uppercase text-slate-700">
                All Ages
              </span>
              <h3 className="mt-2 text-xl font-bold text-emerald-950">
                Leagues
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Organized team play for different ages and skill levels.
              </p>
            </div>
            <Link
              href="/leagues"
              className="mt-4 inline-block rounded-lg bg-amber-400 px-4 py-2 text-center text-sm font-bold text-emerald-950 transition hover:bg-amber-300"
            >
              View Leagues
            </Link>
          </div>

          {/* 4. Summer Camp */}
          <div className="flex flex-col justify-between rounded-2xl border border-amber-100 border-t-4 border-t-amber-400 bg-white p-6 shadow-md shadow-emerald-950/5">
            <div>
              <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold uppercase text-emerald-950">
                Coming Soon
              </span>
              <h3 className="mt-2 text-xl font-bold text-emerald-950">
                Summer Camp
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Seasonal camp sessions, games, and summer fun.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Separated Calendar and Announcements */}
      <section className="flex-1 border-t border-emerald-100 bg-emerald-50 px-6 py-12">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-emerald-100 bg-white p-6 shadow-md shadow-emerald-950/5">
            <div>
              <h2 className="text-2xl font-bold text-emerald-950">Calendar</h2>
              <p className="mt-2 text-slate-600">
                View practice dates, game days, and session times.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/schedules"
                className="inline-block rounded-lg bg-emerald-900 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
              >
                View Calendar
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-emerald-100 bg-white p-6 shadow-md shadow-emerald-950/5">
            <div>
              <h2 className="text-2xl font-bold text-emerald-950">
                Announcements
              </h2>
              <p className="mt-2 text-slate-600">
                Check weather updates, schedule changes, and important parent
                notices.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/announcements"
                className="inline-block rounded-lg border-2 border-emerald-900 px-6 py-3 font-semibold text-emerald-900 transition hover:bg-emerald-50"
              >
                View Announcements
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Email-Only Contact Footer */}
      <footer className="border-t-4 border-amber-400 bg-emerald-900 px-6 py-6 text-center text-sm text-emerald-100">
        <div className="mx-auto max-w-5xl space-y-1">
          <p className="font-bold text-white">
            Little Musketeers <span className="text-amber-400">Sports</span>
          </p>
          <p>
            Questions? Email us at{" "}
            <a
              href="mailto:VariableYSports@Gmail.com"
              className="font-semibold text-amber-300 underline hover:text-amber-200"
            >
              VariableYSports@Gmail.com
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
