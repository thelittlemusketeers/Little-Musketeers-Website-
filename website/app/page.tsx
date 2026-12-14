import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Top bar */}
      <header className="bg-blue-900 px-6 py-4 text-white">
        <h1 className="text-2xl font-bold">Little Musketeers Sports</h1>
      </header>

      {/* Welcome section */}
      <section className="bg-blue-50 px-6 py-16 text-center">
        <h2 className="text-4xl font-bold text-blue-900">
          Youth Sports for Every Musketeer
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg">
          FUNdamentals, club sports, leagues, and summer camp for children from
          PK4 through middle school. Everything parents need, in one place.
        </p>
      </section>

      {/* 4 Programs Grid */}
      <section className="px-6 py-12">
        <h2 className="mb-6 text-center text-3xl font-bold">Our Programs</h2>
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. FUNdamentals */}
          <div className="flex flex-col justify-between rounded-lg border p-6">
            <div>
              <h3 className="text-xl font-semibold">FUNdamentals</h3>
              <p className="mt-2 text-sm text-slate-700">
                Weekday skill-building sessions across different sports and ages.
              </p>
            </div>
            <Link
              href="/fundamentals"
              className="mt-4 inline-block rounded-lg bg-blue-900 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-blue-800"
            >
              View FUNdamentals
            </Link>
          </div>

          {/* 2. Club Sports */}
          <div className="flex flex-col justify-between rounded-lg border p-6">
            <div>
              <h3 className="text-xl font-semibold">Club Sports</h3>
              <p className="mt-2 text-sm text-slate-700">
                Friday multi-sport sessions, friendly competitions, and games.
              </p>
            </div>
            <Link
              href="/club-sports"
              className="mt-4 inline-block rounded-lg bg-blue-900 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-blue-800"
            >
              View Club Sports
            </Link>
          </div>

          {/* 3. Leagues */}
          <div className="flex flex-col justify-between rounded-lg border p-6">
            <div>
              <h3 className="text-xl font-semibold">Leagues</h3>
              <p className="mt-2 text-sm text-slate-700">
                Organized team play for different ages and skill levels.
              </p>
            </div>
            <Link
              href="/leagues"
              className="mt-4 inline-block rounded-lg bg-blue-900 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-blue-800"
            >
              View Leagues
            </Link>
          </div>

          {/* 4. Summer Camp */}
          <div className="flex flex-col justify-between rounded-lg border p-6">
            <div>
              <h3 className="text-xl font-semibold">Summer Camp</h3>
              <p className="mt-2 text-sm font-medium text-slate-600">
                Coming soon
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Separated Calendar and Announcements */}
      <section className="bg-slate-100 px-6 py-12">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <h2 className="text-2xl font-bold text-blue-900">Calendar</h2>
              <p className="mt-2 text-slate-700">
                View practice dates, game days, and session times.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/schedules"
                className="inline-block rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800"
              >
                View Calendar
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <h2 className="text-2xl font-bold text-blue-900">Announcements</h2>
              <p className="mt-2 text-slate-700">
                Check weather updates, schedule changes, and important parent notices.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/announcements"
                className="inline-block rounded-lg border-2 border-blue-900 px-6 py-3 font-semibold text-blue-900 hover:bg-blue-50"
              >
                View Announcements
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
