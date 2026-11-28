import Link from "next/link";

export default function ClubSportsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="bg-blue-900 px-6 py-4 text-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link href="/" className="text-2xl font-bold hover:opacity-90">
            Little Musketeers Sports
          </Link>
          <Link href="/" className="text-sm font-medium text-blue-100 hover:text-white">
            ← Back to Home
          </Link>
        </div>
      </header>

      <section className="bg-blue-50 px-6 py-12 text-center">
        <h1 className="text-4xl font-bold text-blue-900">Club Sports</h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-700">
          Co-ed skill development, friendly competitions, and modified games.
        </p>
      </section>

      <section className="mx-auto max-w-4xl space-y-6 px-6 py-12">
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-6 py-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                Fridays • 3:00 PM – 5:00 PM
              </span>
              <h2 className="text-2xl font-bold text-slate-900">
                2027 Friday Sports Club
              </h2>
            </div>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase text-blue-900">
              Grades 3–8 • Co-ed
            </span>
          </div>

          <div className="grid gap-4 border-b border-slate-200 px-6 py-5 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-blue-900">Session 1</p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">Volleyball</h3>
              <p className="mt-1 text-sm text-slate-700">
                <strong>Dates:</strong> January 8, 15, 22, 29
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-blue-900">Session 2</p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">Flag-Football</h3>
              <p className="mt-1 text-sm text-slate-700">
                <strong>Dates:</strong> February 5, 19, 26 &nbsp;|&nbsp; March 5
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 bg-white px-6 py-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">Program Fees</p>
              <p className="mt-1 font-bold text-blue-900">
                $150 (1 Session) &nbsp;|&nbsp; $275 (Both Sessions)
              </p>
              <p className="text-xs text-slate-600">$25 sibling discount per sibling</p>
            </div>

            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLScaUGJQDBZctIC1RY9M80cnLtE_BYH6WY5yNz20zUz88SpDdA/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg border-2 border-blue-900 px-4 py-2 text-sm font-semibold text-blue-900 hover:bg-blue-50"
            >
              Register Now
            </a>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link href="/schedules" className="inline-block rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800">
            View Calendar
          </Link>
          <Link href="/" className="inline-block rounded-lg border-2 border-blue-900 px-6 py-3 font-semibold text-blue-900 hover:bg-blue-50">
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
