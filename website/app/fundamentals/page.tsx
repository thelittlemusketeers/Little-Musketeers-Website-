import Link from "next/link";

export default function FundamentalsPage() {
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
        <h1 className="text-4xl font-bold text-blue-900">FUNdamentals</h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-700">
          Multi-sport skill sessions for different ages on weekdays and weekends.
        </p>
      </section>

      {/* Content placeholder */}
      <section className="mx-auto max-w-3xl px-6 py-12 text-center">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8">
          <h2 className="text-2xl font-bold text-blue-900">Upcoming Sessions</h2>
          <p className="mt-2 text-slate-700">
            Session dates, sports, age groups, and registration details coming soon.
          </p>
        </div>

        <div className="mt-8">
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
