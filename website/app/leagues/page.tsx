import Link from "next/link";

const leagueDates = [
  { date: "Saturday, January 30", event: "Basketball Training Camp" },
  { date: "Saturday, February 6", event: "Team Practice" },
  { date: "Saturday, February 13", event: "Team Practice" },
  { date: "Saturday, February 20", event: "Game Day #1" },
  { date: "Saturday, February 27", event: "Game Day #2" },
  { date: "Saturday, March 6", event: "Game Day #3" },
  { date: "Saturday, March 13", event: "Game Day #4" },
  {
    date: "Saturday, March 20",
    event: "Final Game Day, Championship & Medals (2 Games)",
  },
];

export default function LeaguesPage() {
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
        <h1 className="text-4xl font-bold text-blue-900">Leagues</h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-700">
          Skill development, teamwork, and organized game play in a positive,
          structured environment.
        </p>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-3xl px-6 py-12">
        <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
          {/* Header */}
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold text-blue-900">
                Co-ed Basketball League
              </h2>
              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-900">
                Grades 1–4
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-700">
              <strong>Saturday Times:</strong> 9:00 AM (Grades 1 &amp; 2)
              &nbsp;|&nbsp; 10:00 AM (Grades 3 &amp; 4)
            </p>
            <p className="mt-1 text-sm text-slate-700">
              <strong>Program Fee:</strong> $175 (Check payable to Variable Y
              Sports or Zelle)
            </p>
          </div>

          {/* Dates List */}
          <div className="divide-y divide-slate-200 bg-white">
            {leagueDates.map((item) => (
              <div
                key={item.date}
                className="flex flex-col justify-between gap-1 px-6 py-3.5 sm:flex-row sm:items-center"
              >
                <span className="font-semibold text-slate-900">
                  {item.date}
                </span>
                <span className="text-sm font-medium text-slate-700">
                  {item.event}
                </span>
              </div>
            ))}
          </div>

          {/* Registration Callout */}
          <div className="border-t border-slate-200 bg-blue-50 px-6 py-6 text-center">
            <h3 className="text-xl font-bold text-blue-900">
              Ready to Join?
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-700">
              Complete the online registration form to reserve your child&apos;s
              spot for the season.
            </p>
            <a
              href="https://forms.gle/CWPB8RnEiYmqs3fZ6"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-lg bg-blue-900 px-8 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Register Now
            </a>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/schedules"
            className="inline-block rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white"
          >
            View Schedules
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
