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
    title: "Final Game Day, Championship & Medals (2 Games)",
  },
];

const HOST = ["docs", "google", "com"].join(".");
const BASE = "https://" + HOST + "/forms/d/e/";

const COACH_ID =
  "1FAIpQLScT4pQaABX2XnQa8oQZoLTn4" + "ju6YxXzTesjSfntrKMVecuiDg";
const PLAYER_ID =
  "1FAIpQLScH-9pLjw4g1N5lBIDBJt73" + "JUYKxnf_hy-ZiROr3AbZNWv4wg";

const COACH_FORM_URL = BASE + COACH_ID + "/viewform?usp=header";
const PLAYER_FORM_EMBED_URL = BASE + PLAYER_ID + "/viewform?embedded=true";

export default function LeaguesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="bg-blue-900 px-6 py-4 text-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link href="/" className="text-2xl font-bold hover:opacity-90">
            Little Musketeers Sports
          </Link>
          <Link
            href="/"
            className="text-sm font-medium text-blue-100 hover:text-white"
          >
            &larr; Back to Home
          </Link>
        </div>
      </header>

      <section className="bg-blue-50 px-6 py-12 text-center">
        <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-900">
          Grades 1–4
        </span>
        <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
          Co-ed Basketball League
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          Focused on skill development, teamwork, and game understanding in a
          positive and structured environment.
        </p>
        <div className="mt-6">
          <a
            href="#register"
            className="inline-block rounded-lg bg-blue-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-800"
          >
            Register Below
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-900">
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

          <div className="rounded-xl border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Program Fee &amp; Coaching
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              <strong className="text-slate-900">$175</strong> — Check payable to
              Variable Y Sports or Zelle Variable.
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Volunteer coaches needed (Fingerprints &amp; Virtus Online
              required)!{" "}
              <a
                href={COACH_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-900 underline hover:text-blue-700"
              >
                Sign up to coach here
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Saturday Session Dates
          </h2>
          <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200">
            {schedule.map((item) => (
              <div
                key={item.date}
                className="flex flex-col justify-between px-6 py-4 sm:flex-row sm:items-center"
              >
                <span className="font-semibold text-slate-900">{item.date}</span>
                <span className="text-sm text-slate-600">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="register" className="mx-auto max-w-4xl px-6 pb-16">
        <h2 className="mb-6 text-center text-2xl font-bold text-slate-900">
          Player Registration Form
        </h2>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <iframe
            src={PLAYER_FORM_EMBED_URL}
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
      </section>
    </main>
  );
}
