import Link from "next/link";

const SQUARE_BASE = "https://square.link" + "/u";

const monWedSessions = [
  {
    session: "Session 1",
    sport: "Soccer",
    grades: "PK4 & K",
    dates: "Jan 11, 13, 20, 25, 27 | Feb 1, 3, 8",
    weather: "Feb 17, 22",
    code: "BY4C27lG",
    border: "border-t-emerald-800",
  },
  {
    session: "Session 2",
    sport: "Track & Field",
    grades: "PK4 & K",
    dates: "Feb 24 | Mar 1, 3, 8, 10, 17, 22, 24",
    weather: "To be announced",
    code: "BE0Mkn6J",
    border: "border-t-emerald-800",
  },
];

const tueThuSessions = [
  {
    session: "Session 1",
    sport: "Volleyball",
    grades: "Grades 1–3",
    dates: "Jan 12, 14, 19, 21, 26, 28 | Feb 2, 4",
    weather: "Feb 9, 11",
    code: "WzzY7ce9",
    border: "border-t-emerald-800",
  },
  {
    session: "Session 2",
    sport: "Flag Football",
    grades: "Grades K–2",
    dates: "Feb 16, 18, 23, 25 | Mar 2, 4, 9, 11",
    weather: "Mar 16, 18",
    code: "sCuFrCwJ",
    border: "border-t-emerald-800",
  },
];

const BUNDLE_CODE = "GKVQyDMy";

export default function FundamentalsPage() {
  return (
    <main className="min-h-screen bg-stone-100 text-slate-800">
      <header className="border-b-4 border-amber-300 bg-emerald-900 px-4 py-3 text-white sm:px-6">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="shrink-0 text-xl font-bold tracking-tight hover:opacity-90 sm:text-2xl"
          >
            Little Musketeers <span className="text-amber-300">Sports</span>
          </Link>
          <Link
            href="/"
            className="self-start whitespace-nowrap text-sm font-medium text-white hover:text-amber-300 sm:self-auto"
          >
            &larr; Back to Home
          </Link>
        </div>
      </header>

      <section className="border-b border-stone-300 bg-stone-100 px-4 py-8 text-emerald-950 sm:px-6 sm:py-10">
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex rounded-full border border-stone-300 bg-stone-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-950">
            Grades PK4–3 &bull; Co-ed &bull; 5:00 PM – 5:40 PM
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            FUNdamentals PK4–3
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">
            Playful, skill-building weekday sports sessions designed to get
            young athletes moving, learning core skills, and having fun.
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-5 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-2 lg:px-8">
        {/* Mondays & Wednesdays */}
        <div className="overflow-hidden rounded-2xl border border-stone-200 border-t-4 border-t-emerald-800 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-white px-5 py-4 text-emerald-950 sm:px-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Mondays &amp; Wednesdays &bull; 5:00 PM – 5:40 PM
              </span>
              <h2 className="mt-1 text-xl font-bold">PK4 &amp; Kindergarten</h2>
            </div>
            <span className="rounded-full border border-stone-300 bg-stone-100 px-3 py-1 text-xs font-bold uppercase text-emerald-950">
              PK4 &amp; K
            </span>
          </div>
          <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
            {monWedSessions.map((item) => (
              <div
                key={item.sport}
                className={`flex flex-col justify-between rounded-xl border border-stone-200 border-t-4 ${item.border} bg-stone-100 p-4`}
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                    {item.session}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-emerald-950">
                    {item.sport}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-700">
                    <strong>Dates:</strong> {item.dates}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    <strong>Weather Flex:</strong> {item.weather}
                  </p>
                </div>
                <a
                  href={`${SQUARE_BASE}/${item.code}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-900 px-4 py-2 text-center text-sm font-bold text-white transition hover:bg-emerald-800"
                >
                  Register &amp; Pay: {item.sport} ($200) &rarr;
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Tuesdays & Thursdays */}
        <div className="overflow-hidden rounded-2xl border border-stone-200 border-t-4 border-t-emerald-800 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-white px-5 py-4 text-emerald-950 sm:px-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Tuesdays &amp; Thursdays &bull; 5:00 PM – 5:40 PM
              </span>
              <h2 className="mt-1 text-xl font-bold">Grades K–3</h2>
            </div>
            <span className="rounded-full border border-stone-300 bg-stone-100 px-3 py-1 text-xs font-bold uppercase text-emerald-950">
              Grades K–3
            </span>
          </div>
          <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
            {tueThuSessions.map((item) => (
              <div
                key={item.sport}
                className={`flex flex-col justify-between rounded-xl border border-stone-200 border-t-4 ${item.border} bg-stone-100 p-4`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                      {item.session}
                    </p>
                    <span className="rounded border border-stone-300 bg-stone-100 px-2 py-0.5 text-[11px] font-bold text-emerald-950">
                      {item.grades}
                    </span>
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-emerald-950">
                    {item.sport}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-700">
                    <strong>Dates:</strong> {item.dates}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    <strong>Weather Flex:</strong> {item.weather}
                  </p>
                </div>
                <a
                  href={`${SQUARE_BASE}/${item.code}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-900 px-4 py-2 text-center text-sm font-bold text-white transition hover:bg-emerald-800"
                >
                  Register &amp; Pay: {item.sport} ($200) &rarr;
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* 2-Sport Bundle Bar */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 border-l-4 border-l-emerald-800 bg-white px-5 py-4 shadow-sm sm:flex-row sm:items-center sm:px-6 lg:col-span-2">
          <div>
            <p className="text-xs font-bold uppercase text-emerald-800">
              2-Sport Bundle &bull; Save $60
            </p>
            <p className="mt-1 text-base font-bold text-emerald-950">
              Any Two FUNdamentals Sports — $340
            </p>
          </div>
          <a
            href={`${SQUARE_BASE}/${BUNDLE_CODE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-emerald-900 px-5 py-2.5 text-center text-xs font-bold text-white shadow-sm transition hover:bg-emerald-800"
          >
            Register &amp; Pay: 2-Sport Bundle ($340) &rarr;
          </a>
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-wrap justify-center gap-3 lg:col-span-2">
          <Link
            href="/"
            className="inline-block rounded-lg border-2 border-emerald-900 bg-stone-50 px-6 py-3 font-semibold text-emerald-900 transition hover:bg-stone-200"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
