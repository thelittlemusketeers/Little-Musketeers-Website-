import Link from "next/link";

interface Program {
  title: string;
  grades: string;
  schedule: string;
  description: string;
  status?: string;
  href: string;
}

// Keep program details here so dates, times, and descriptions are easy to update.
const programs: Program[] = [
  {
    title: "FUNdamentals",
    grades: "Grades PK4–3",
    schedule: "Mon/Wed & Tue/Thu · 5:00–5:40 PM",
    description: "Core sports skills, coordination, and playful games.",
    href: "/fundamentals",
  },
  {
    title: "Saturday Sports",
    grades: "PK3",
    schedule: "Saturday dates and times coming soon",
    description: "Saturday sports opportunities for PK3 students.",
    status: "Dates Coming Soon",
    href: "#contact",
  },
  {
    title: "Club Sports",
    grades: "Grades 3–8",
    schedule: "Fridays · 3:00–5:00 PM",
    description: "Multi-sport sessions, friendly competitions, and games.",
    href: "/club-sports",
  },
  {
    title: "Leagues",
    grades: "All Ages",
    schedule: "Saturdays · 9:00 AM & 10:00 AM",
    description: "Organized team play for different ages and skill levels.",
    href: "/leagues",
  },
  {
    title: "Summer Camp",
    grades: "Grades PK4–7",
    schedule: "Summer sessions",
    description: "Seasonal camp sessions, games, and summer fun.",
    href: "#contact",
  },
];

export default function Home() {
  return (
    <main
      id="home"
      className="min-h-screen bg-slate-50 text-slate-800"
    >
      <header className="sticky top-0 z-50 shadow-sm">
        <nav
          aria-label="Main navigation"
          className="border-b-4 border-amber-400 bg-emerald-900 px-4 text-white sm:px-6"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 py-2.5 sm:flex-row">
            <Link
              href="/"
              className="shrink-0 text-lg font-extrabold tracking-tight text-white"
            >
              Little Musketeers{" "}
              <span className="text-amber-400">Sports</span>
            </Link>
            <div className="flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-2 pb-1 text-sm font-semibold text-emerald-50 sm:w-auto sm:justify-end sm:gap-6 sm:pb-0">
              <Link className="whitespace-nowrap hover:text-amber-300" href="/">
                Home
              </Link>
              <a
                className="whitespace-nowrap hover:text-amber-300"
                href="#programs"
              >
                Programs
              </a>
              <Link
                className="whitespace-nowrap hover:text-amber-300"
                href="/schedules"
              >
                Weekly Schedule
              </Link>
              <Link
                className="whitespace-nowrap hover:text-amber-300"
                href="/announcements"
              >
                Announcements
              </Link>
              <a
                className="whitespace-nowrap hover:text-amber-300"
                href="#contact"
              >
                Contact / FAQ
              </a>
            </div>
          </div>
        </nav>
      </header>

      <section
        aria-labelledby="hero-heading"
        className="border-b border-slate-200 bg-slate-50 px-5 py-12 text-center text-emerald-950 sm:px-8 sm:py-16"
      >
        <div className="mx-auto max-w-4xl">
          <h1
            id="hero-heading"
            className="mx-auto max-w-3xl text-2xl font-black leading-tight tracking-tight sm:text-4xl"
          >
            Find Your Game. Build Your Skills.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-700 sm:text-base">
            The Little Musketeers Sports Program helps students in PK3–Grade 8
            build skills, confidence, and teamwork.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#programs"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-amber-400 px-5 py-2.5 text-sm font-bold text-emerald-950 transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
            >
              View Programs
            </a>
            <Link
              href="/schedules"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-emerald-900 px-5 py-2.5 text-sm font-bold text-emerald-900 transition hover:bg-emerald-900/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              This Week&apos;s Schedule
            </Link>
          </div>
        </div>
      </section>

      <section
        id="programs"
        aria-labelledby="programs-heading"
        className="scroll-mt-36 bg-slate-50 px-5 py-10 sm:px-8 sm:py-12"
      >
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-800">
              Choose your next step
            </p>
            <h2
              id="programs-heading"
              className="mt-1 text-2xl font-extrabold tracking-tight text-emerald-950 sm:text-3xl"
            >
              Programs
            </h2>
          </div>

          <div className="mx-auto mt-4 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <article
                key={program.title}
                className="flex min-h-52 flex-col rounded-xl border border-amber-100 border-t-4 border-t-emerald-800 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-amber-300 bg-amber-100 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-emerald-950">
                    {program.grades}
                  </span>
                  {program.status && (
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      {program.status}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-base font-bold text-emerald-950">
                  {program.title}
                </h3>
                <p className="mt-1.5 text-xs font-semibold text-slate-700">
                  {program.schedule}
                </p>
                <p className="mt-2 flex-1 text-sm leading-5 text-slate-600">
                  {program.description}
                </p>
                <Link
                  href={program.href}
                  className="mt-4 inline-flex min-h-11 items-center justify-center rounded-md bg-emerald-900 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  View Details
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="parent-hub"
        aria-label="Calendar and announcements"
        className="scroll-mt-36 border-t border-slate-200 bg-slate-50 px-5 py-9 sm:px-8 sm:py-10"
      >
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
          <section className="flex flex-col justify-between rounded-2xl border border-emerald-100 bg-white p-5 shadow-md shadow-emerald-950/5">
            <div>
              <h2 className="text-xl font-bold text-emerald-950">Calendar</h2>
              <p className="mt-2 text-slate-600">
                View practice dates, game days, and session times.
              </p>
              <p className="mt-3 text-sm font-semibold text-emerald-900">
                PK3 Saturday Sports dates coming soon.
              </p>
            </div>
            <Link
              href="/schedules"
              className="mt-5 inline-block self-start rounded-lg bg-emerald-900 px-5 py-2.5 font-semibold text-white transition hover:bg-emerald-800"
            >
              View Calendar
            </Link>
          </section>

          <section className="flex flex-col justify-between rounded-2xl border border-emerald-100 bg-white p-5 shadow-md shadow-emerald-950/5">
            <div>
              <h2 className="text-xl font-bold text-emerald-950">
                Announcements
              </h2>
              <p className="mt-2 text-slate-600">
                Check weather updates, schedule changes, and important parent
                notices.
              </p>
            </div>
            <Link
              href="/announcements"
              className="mt-5 inline-block self-start rounded-lg border-2 border-emerald-900 px-5 py-2.5 font-semibold text-emerald-900 transition hover:bg-emerald-50"
            >
              View Announcements
            </Link>
          </section>
        </div>
      </section>

      <footer
        id="contact"
        className="scroll-mt-36 bg-emerald-900 px-5 py-7 text-white sm:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-bold">
              Little Musketeers{" "}
              <span className="text-amber-400">Sports</span>
            </p>
            <p className="mt-1 text-sm text-white/75">
              Questions? Email us at{" "}
              <a
                href="mailto:VariableYSports@Gmail.com"
                className="font-semibold text-amber-300 underline underline-offset-2 hover:text-white"
              >
                VariableYSports@Gmail.com
              </a>
            </p>
          </div>
          <Link
            href="/announcements"
            className="text-sm font-semibold text-white underline decoration-amber-400 underline-offset-4 hover:text-amber-300"
          >
            Parent announcements
          </Link>
        </div>
      </footer>
    </main>
  );
}
