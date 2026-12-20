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
    border: "border-t-amber-400",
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
    border: "border-t-amber-400",
  },
];

const BUNDLE_CODE = "GKVQyDMy";

export default function FundamentalsPage() {
  return (
    <main className="min-h-screen bg-amber-50 text-slate-900">
      <header className="border-b-4 border-amber-400 bg-emerald-900 px-6 py-4 text-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link href="/" className="text-2xl font-bold tracking-tight hover:opacity-90">
            Little Musketeers <span className="text-amber-400">Sports</span>
          </Link>
          <Link href="/" className="text-sm font-medium text-emerald-100 hover:text-amber-300">
            &larr; Back to Home
          </Link>
        </div>
      </header>

      <section className="warm-hero px-6 py-12 text-center">
        <span className="inline-block rounded-full border border-amber-300 bg-amber-100 px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-950">
          Grades PK4–3 &bull; Co-ed &bull; 5:00 PM – 5:40 PM
        </span>
        <h1 className="mt-4 text-4xl font-extrabold text-emerald-950">FUNdamentals PK4–3</h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-600">
          Playful, skill-building weekday sports sessions designed to get young athletes moving, learning core skills, and having fun.
        </p>
      </section>

      <section className="mx-auto max-w-4xl space-y-6 px-6 py-12">
        {/* Mondays & Wednesdays */}
        <div className="overflow-hidden rounded-2xl border border-amber-100 border-t-4 border-t-emerald-800 bg-white shadow-md shadow-emerald-950/5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 bg-amber-50 px-6 py-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Mondays &amp; Wednesdays &bull; 5:00 PM – 5:40 PM
              </span>
              <h2 className="text-xl font-bold text-emerald-950">PK4 &amp; Kindergarten</h2>
            </div>
            <span className="rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-bold uppercase text-emerald-950">
              PK4 &amp; K
            </span>
          </div>
          <div className="grid gap-4 px-6 py-5 sm:grid-cols-2">
            {monWedSessions.map((item) => (
              <div key={item.sport} className={`flex flex-col justify-between rounded-xl border border-amber-100 border-t-4 ${item.border} bg-amber-50 p-4`}>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">{item.session}</p>
                  <h3 className="mt-1 text-lg font-bold text-emerald-950">{item.sport}</h3>
                  <p className="mt-2 text-sm text-slate-700"><strong>Dates:</strong> {item.dates}</p>
                  <p className="mt-1 text-xs text-slate-500"><strong>Weather Flex:</strong> {item.weather}</p>
                </div>
                <a href={`${SQUARE_BASE}/${item.code}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-lg border border-emerald-800 bg-white px-4 py-2 text-center text-xs font-bold text-emerald-900 transition hover:bg-emerald-50">
                  Register &amp; Pay: {item.sport} ($200) &rarr;
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Tuesdays & Thursdays */}
        <div className="overflow-hidden rounded-2xl border border-amber-100 border-t-4 border-t-amber-400 bg-white shadow-md shadow-emerald-950/5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 bg-amber-50 px-6 py-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                Tuesdays &amp; Thursdays &bull; 5:00 PM – 5:40 PM
              </span>
              <h2 className="text-xl font-bold text-emerald-950">Grades K–3</h2>
            </div>
            <span className="rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-bold uppercase text-emerald-950">
              Grades K–3
            </span>
          </div>
          <div className="grid gap-4 px-6 py-5 sm:grid-cols-2">
            {tueThuSessions.map((item) => (
              <div key={item.sport} className={`flex flex-col justify-between rounded-xl border border-amber-100 border-t-4 ${item.border} bg-amber-50 p-4`}>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">{item.session}</p>
                    <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-emerald-950">{item.grades}</span>
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-emerald-950">{item.sport}</h3>
                  <p className="mt-2 text-sm text-slate-700"><strong>Dates:</strong> {item.dates}</p>
                  <p className="mt-1 text-xs text-slate-500"><strong>Weather Flex:</strong> {item.weather}</p>
                </div>
                <a href={`${SQUARE_BASE}/${item.code}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-lg border border-emerald-800 bg-white px-4 py-2 text-center text-xs font-bold text-emerald-900 transition hover:bg-emerald-50">
                  Register &amp; Pay: {item.sport} ($200) &rarr;
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* 2-Sport Bundle Bar */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-100 border-t-4 border-t-emerald-800 bg-white px-6 py-5 shadow-md shadow-emerald-950/5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase text-emerald-800">2-Sport Bundle &bull; Save $60</p>
            <p className="mt-1 text-base font-bold text-emerald-950">Any Two FUNdamentals Sports — $340</p>
          </div>
          <a href={`${SQUARE_BASE}/${BUNDLE_CODE}`} target="_blank" rel="noopener noreferrer" className="inline-block shrink-0 rounded-lg bg-amber-400 px-5 py-2.5 text-center text-xs font-bold text-emerald-950 shadow-sm transition hover:bg-amber-300">
            Register &amp; Pay: 2-Sport Bundle ($340) &rarr;
          </a>
        </div>

        {/* Bottom Navigation */}
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link href="/schedules" className="inline-block rounded-lg bg-emerald-900 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800">
            View Calendar
          </Link>
          <Link href="/" className="inline-block rounded-lg border-2 border-emerald-900 px-6 py-3 font-semibold text-emerald-900 transition hover:bg-emerald-50">
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
