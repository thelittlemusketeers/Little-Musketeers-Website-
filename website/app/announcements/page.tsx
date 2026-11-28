import Link from "next/link";

export default function AnnouncementsPage() {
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
        <h1 className="text-4xl font-bold text-blue-900">Announcements</h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-700">
          Latest program updates, registration notices, and important reminders
          for families.
        </p>
      </section>

      {/* Announcements List */}
      <section className="mx-auto max-w-3xl space-y-6 px-6 py-12">
        {/* Featured Basketball League Announcement */}
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blue-900">
              Registration Open
            </span>
            <span className="text-sm text-slate-500">Coach Surita</span>
          </div>

          <h2 className="mt-4 text-2xl font-bold text-blue-900">
            Co-ed Basketball League (Grades 1–4)
          </h2>

          <p className="mt-3 text-slate-700">
            Registration is now open for our Saturday Co-ed Basketball League
            focused on skill development, teamwork, and game understanding in a
            positive, structured environment.
          </p>

          {/* Key Highlights */}
          <ul className="mt-5 space-y-2 rounded-lg bg-slate-50 p-4 text-sm text-slate-800">
            <li>
              <strong>Season Dates:</strong> Saturdays, January 30 – March 20
              (opens with Training Camp on Jan. 30)
            </li>
            <li>
              <strong>Session Times:</strong> 9:00 AM (Grades 1 &amp; 2) &nbsp;|&nbsp;
              10:00 AM (Grades 3 &amp; 4)
            </li>
            <li>
              <strong>Program Fee:</strong> $175 (Check payable to Variable Y
              Sports or Zelle Variable)
            </li>
          </ul>

          {/* Direct link to Leagues page */}
          <div className="mt-6">
            <Link
              href="/leagues"
              className="inline-block rounded-lg bg-blue-900 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800"
            >
              View Full League Details &amp; Register →
            </Link>
          </div>
        </article>

        {/* Bottom Navigation */}
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link
            href="/schedules"
            className="inline-block rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800"
          >
            View Calendar
          </Link>
          <Link
            href="/"
            className="inline-block rounded-lg border-2 border-blue-900 px-6 py-3 font-semibold text-blue-900 hover:bg-blue-50"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
