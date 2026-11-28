import Link from "next/link";

const sessionDates = [
  { month: "January", date: "Saturday, January 30", event: "Basketball Training Camp" },
  { month: "February", date: "Saturday, February 6", event: "Team Practice" },
  { month: "February", date: "Saturday, February 13", event: "Team Practice" },
  { month: "February", date: "Saturday, February 20", event: "Game Day #1" },
  { month: "February", date: "Saturday, February 27", event: "Game Day #2" },
  { month: "March", date: "Saturday, March 6", event: "Game Day #3" },
  { month: "March", date: "Saturday, March 13", event: "Game Day #4" },
  {
    month: "March",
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

      {/* Hero Section */}
      <section className="bg-blue-50 px-6 py-12 text-center">
        <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-900">
          Grades 1–4
        </span>
        <h1 className="mt-3 text-4xl font-bold text-blue-900">
          Co-ed Basketball League
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-700">
          We are excited to continue our Co-ed Basketball League for students in
          Grades 1–4. This program focuses on skill development, teamwork, and
          game understanding in a positive and structured environment.
        </p>
      </section>

      <section className="mx-auto max-w-4xl space-y-8 px-6 py-12">
        {/* Program Structure, Times & Fee */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-sm font-bold uppercase tracking-wide text-blue-900">
              Program Structure
            </h2>
            <p className="mt-2 text-xs text-slate-600">
              If enrollment allows, we will organize into two divisions:
            </p>
            <ul className="mt-2 space-y-1 text-sm text-slate-800">
              <li>
                <strong>Division 1:</strong> 1st &amp; 2nd Grade
              </li>
              <li>
                <strong>Division 2:</strong> 3rd &amp; 4th Grade
              </li>
            </ul>
            <p className="mt-3 text-xs text-slate-600">
              If enrollment is limited, grades may be combined to create
              balanced teams. If participation numbers are too low to support a
              league, the program will begin with structured basketball training
              sessions and scrimmages.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-sm font-bold uppercase tracking-wide text-blue-900">
              Time (Saturdays)
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-800">
              <li>
                <strong>9:00 AM</strong> – Grades 1 &amp; 2
              </li>
              <li>
                <strong>10:00 AM</strong> – Grades 3 &amp; 4
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-sm font-bold uppercase tracking-wide text-blue-900">
              Program Fee
            </h2>
            <p className="mt-3 text-3xl font-bold text-slate-900">$175</p>
            <p className="mt-2 text-sm text-slate-700">
              Check payable to <strong>Variable Y Sports</strong> or{" "}
              <strong>Zelle Variable</strong>.
            </p>
          </div>
        </div>

        {/* Basketball Session Dates */}
        <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
            <h2 className="text-xl font-bold text-blue-900">
              Basketball Session Dates: Saturdays
            </h2>
          </div>
          <div className="divide-y divide-slate-200 bg-white">
            {sessionDates.map((item) => (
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
        </div>

        {/* Session Details Breakdown */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-blue-900">
              Training Camp – January 30
            </h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>Basketball fundamentals and skill development</li>
              <li>Dribbling, passing, shooting, and defense</li>
              <li>Small-sided scrimmages</li>
              <li>Coaches will observe players to help create balanced teams</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-blue-900">
              Team Practices
            </h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>Teamwork, communication, and game preparation</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-blue-900">Game Days</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>30-minute team practice before each game</li>
              <li>Organized games and continued skill development</li>
              <li>
                Emphasis on teamwork, sportsmanship, and meaningful playing time
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-bold text-blue-900">
              Championship Day – March 20
            </h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              <li>Final games and championship competition</li>
              <li>Trophy presentation and medals</li>
            </ul>
          </div>
        </div>

        {/* Registration Callout */}
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-6 py-8 text-center">
          <h2 className="text-2xl font-bold text-blue-900">Register Here</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-700">
            Questions? Contact <strong>Coach Surita</strong>. Click below to
            complete the online registration form.
          </p>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScH-9pLjw4g1N5lBIDBJt73JUYKxnf_hy-ZiROr3AbZNWv4wg/viewform?usp=header"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-lg bg-blue-900 px-8 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Register Now
          </a>
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-wrap justify-center gap-4 pt-2">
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
