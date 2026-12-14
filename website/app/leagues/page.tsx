import Link from "next/link";

const schedule = [
  { date: "Saturday, January 30", title: "Basketball Training Camp" },
  { date: "Saturday, February 6", title: "Team Practice" },
  { date: "Saturday, February 13", title: "Team Practice" },
  { date: "Saturday, February 20", title: "Game Day #1" },
  { date: "Saturday, February 27", title: "Game Day #2" },
  { date: "Saturday, March 6", title: "Game Day #3" },
  { date: "Saturday, March 13", title: "Game Day #4" },
  {
    date: "Saturday, March 20",
    title: "Final Game Day, Championship & Medals",
  },
];

const SQUARE_PAYMENT_URL = "https://square.link/u/GQuWxfna";

export default function LeaguesPage() {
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
        <span className="inline-block rounded-full border border-amber-300 bg-amber-100 px-4 py-1 text-sm font-bold text-emerald-950">
          Grades 1–4
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-emerald-950 sm:text-4xl">
          Co-ed Basketball League
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          Focused on skill development, teamwork, and game understanding in a
          positive and structured environment.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href="#register"
            className="inline-block rounded-lg bg-amber-400 px-7 py-3 text-sm font-bold text-emerald-950 shadow-sm transition hover:bg-amber-300"
          >
            Step 1: Register Below
          </a>
          <a
            href={SQUARE_PAYMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-emerald-900 px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800"
          >
            Step 2: Pay $175 Online &rarr;
          </a>
        </div>
      </section>

      {/* Info Cards & Schedule */}
      <section className="mx-auto max-w-4xl px-6 py-12">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 border-t-4 border-t-emerald-800 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-emerald-950">
              Divisions &amp; Times
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <strong className="text-slate-900">
                  Division 1 (Grades 1 &amp; 2):
                </strong>{" "}
                Saturdays at 9:00 AM
              </li>
              <li>
                <strong className="text-slate-900">
                  Division 2 (Grades 3 &amp; 4):
                </strong>{" "}
                Saturdays at 10:00 AM
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 border-t-4 border-t-amber-400 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-emerald-950">Program Fee</h2>
            <p className="mt-3 text-sm text-slate-600">
              <strong className="text-slate-900">$175</strong> — Pay online via
              Card or Apple Pay, or bring a check payable to Variable Y Sports.
            </p>
            <a
              href={SQUARE_PAYMENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800"
            >
              Pay $175 Online &rarr;
            </a>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-bold text-emerald-950">
            Saturday Session Dates
          </h2>
          <div className="mt-4 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            {schedule.map((item) => (
              <div
                key={item.date}
                className="flex flex-col justify-between px-6 py-4 transition hover:bg-slate-50 sm:flex-row sm:items-center"
              >
                <span className="font-semibold text-emerald-900">{item.date}</span>
                <span className="text-sm font-medium text-slate-600">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Registration Form */}
      <section id="register" className="mx-auto max-w-4xl px-6 pb-16">
        <div className="mb-6 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            Step 1 of 2
          </span>
          <h2 className="mt-1 text-2xl font-bold text-emerald-950">
            Player Registration Form
          </h2>
        </div>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLScH-9pLjw4g1N5lBIDBJt73JUYKxnf_hy-ZiROr3AbZNWv4wg/viewform?usp=header"
            width="100%"
            height="1450"
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
            title="Co-ed Basketball League Registration"
          >
            Loading…
          </iframe>
        </div>

        {/* Step 2 Payment Box Below Form */}
        <div className="mt-8 rounded-xl border-2 border-amber-400 bg-emerald-900 p-8 text-center text-white shadow-md">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
            Step 2 of 2 — Complete Your Registration
          </span>
          <h3 className="mt-2 text-2xl font-bold">
            Ready to Lock In Your Spot?
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-sm text-emerald-100">
            After submitting the registration form above, click below to pay
            your $175 league fee securely by Credit Card, Debit Card, or Apple
            Pay.
          </p>
          <a
            href={SQUARE_PAYMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-lg bg-amber-400 px-8 py-3.5 text-base font-extrabold text-emerald-950 shadow-sm transition hover:bg-amber-300"
          >
            Pay $175 Online Now &rarr;
          </a>
        </div>
      </section>
    </main>
  );
}
