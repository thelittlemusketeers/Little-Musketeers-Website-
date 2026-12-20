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
      className="min-h-screen bg-stone-100 text-slate-800"
    >
      <header className="sticky top-0 z-50 shadow-sm">
        <nav
          aria-label="Main navigation"
          className="border-b-4 border-amber-300 bg-emerald-900 px-4 text-white sm:px-6"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 py-2.5 sm:flex-row">
            <Link
              href="/"
              className="shrink-0 text-lg font-extrabold tracking-tight text-white"
            >
              Little Musketeers{" "}
              <span className="text-amber-300">Sports</span>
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
        className="border-b border-stone-300 bg-stone-100 px-5 py-12 text-center text-emerald-950 sm:px-8 sm:py-16"
      >
        <div className="mx-auto max-w-4xl">
          <h1
            id="hero-heading"
            className="mx-auto max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-4xl"
          >
            Find Your Game. Build Your Skills.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-700 sm:text-base">
            From PK3 through Grade 8, Little Musketeers brings the energy, fun,
            and FUNdamentals to every game! Students try different sports,
            practice their skills, and build confidence while learning teamwork
            and sportsmanship. Whether they’re just starting out or ready for a
            new challenge, there’s a place for everyone to grow and play.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/schedules"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-emerald-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
            >
              Master Schedule
            </Link>
            <Link
              href="/announcements"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-emerald-900 bg-stone-50 px-4 py-2 text-sm font-semibold text-emerald-900 transition hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
            >
              Announcements
            </Link>
          </div>
        </div>
      </section>

      <section
        id="programs"
        aria-labelledby="programs-heading"
        className="scroll-mt-36 bg-stone-100 px-5 py-10 sm:px-8 sm:py-12"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="programs-heading"
            className="text-2xl font-extrabold tracking-tight text-emerald-950 sm:text-3xl"
          >
            Programs
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <article
                key={program.title}
                className="flex min-h-56 flex-col rounded-xl border border-stone-200 border-t-4 border-t-emerald-800 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-stone-300 bg-stone-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-950">
                    {program.grades}
                  </span>
                  {program.status && (
                    <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      {program.status}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-lg font-bold text-emerald-950">
                  {program.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-slate-700">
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

      <footer
        id="contact"
        className="scroll-mt-36 bg-emerald-900 px-5 py-7 text-white sm:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-bold">
              Little Musketeers{" "}
              <span className="text-amber-300">Sports</span>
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
        </div>
      </footer>
    </main>
  );
}
