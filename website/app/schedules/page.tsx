import Link from "next/link";

const basketballSessions = [
  {
    day: "Wednesday",
    date: "December 2",
    time: "5:00 PM – 5:40 PM",
  },
  {
    day: "Monday",
    date: "December 7",
    time: "5:00 PM – 5:40 PM",
  },
  {
    day: "Wednesday",
    date: "December 9",
    time: "5:00 PM – 5:40 PM",
  },
  {
    day: "Monday",
    date: "December 14",
    time: "5:00 PM – 5:40 PM",
  },
];

export default function SchedulesPage() {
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
        <h1 className="text-4xl font-bold text-blue-900">Schedules</h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-700">
          Upcoming session dates and times for Little Musketeers Sports.
        </p>
      </section>

      {/* Basketball Schedule Card */}
      <section className="mx-auto max-w-3xl px-6 py-12">
        <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
          {/* Program Header */}
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold text-blue-900">Basketball</h2>
              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-900">
                Grades PK4 &amp; Kindergarten
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              All sessions run from 5:00 PM – 5:40 PM
            </p>
          </div>

          {/* Session Rows */}
          <div className="divide-y divide-slate-200 bg-white">
            {basketballSessions.map((session) => (
              <div
                key={session.date}
                className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="font-semibold text-slate-900">
                    {session.day}, {session.date}
                  </span>
                </div>
                <div className="text-sm font-medium text-slate-700">
                  {session.time}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/announcements"
            className="inline-block rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white"
          >
            View Announcements
          </Link>
          <Link
            href="/"
            className="inline-block rounded-lg border-2 border-blue-900 px-6 py-3 font-semibold text-blue-900"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
