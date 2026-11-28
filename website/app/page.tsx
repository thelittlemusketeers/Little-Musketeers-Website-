import Link from "next/link";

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

      {/* Page title */}
      <section className="bg-blue-50 px-6 py-12 text-center">
        <h1 className="text-4xl font-bold text-blue-900">Leagues</h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-700">
          Team play for different ages and skill levels. Register below to join!
        </p>
      </section>

      {/* Registration Section */}
      <section className="mx-auto max-w-3xl px-6 py-12 text-center">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-blue-900">
            League Registration
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-700">
            Complete our quick online registration form to reserve your child&apos;s
            https://forms.gle/j92NfwyWjEG9Wme8A
          </p>
          <a
            href="YOUR_GOOGLE_FORM_LINK_HERE"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-lg bg-blue-900 px-8 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Register Now (Google Form)
          </a>
        </div>

        {/* Back button */}
        <div className="mt-8">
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
