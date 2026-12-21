import Link from "next/link";

export function SiteHeader({ home = false }: { home?: boolean }) {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-yellow-400 bg-green-950 shadow-lg">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3 whitespace-nowrap text-white">
            <span className="text-sm font-extrabold tracking-tight sm:text-lg">Little Musketeers Sports</span>
          </Link>
          <div className="flex w-full items-center gap-4 overflow-x-auto whitespace-nowrap pb-1 text-sm font-extrabold uppercase text-white sm:gap-6 lg:w-auto lg:pb-0">
            <a href={home ? "#programs" : "/#programs"} className="hover:text-yellow-300">Programs</a>
            <Link href="/schedules" className="hover:text-yellow-300">Schedule</Link>
            <Link href="/announcements" className="hover:text-yellow-300">Announcements</Link>
            <a href="https://st-theresa-athletics.vercel.app/" className="rounded-md border border-yellow-400 px-3 py-2 text-yellow-300 transition hover:bg-yellow-400 hover:text-green-950">
              St. Theresa Athletics <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
    </header>
  );
}

export function SiteFooter({ home = false }: { home?: boolean }) {
  return (
    <footer id="contact" className="scroll-mt-40 border-t-2 border-yellow-400 bg-green-950 px-5 py-10 text-white sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-end">
        {!home && (
          <div>
            <p className="text-lg font-extrabold">Little Musketeers Sports</p>
          </div>
        )}
        <div className={home ? "text-sm sm:ml-auto" : "text-sm"}>
          <p className="text-green-100">Questions? We&apos;re here to help.</p>
          <a href="mailto:VariableYSports@Gmail.com" className="mt-1 inline-block font-bold text-yellow-300 underline underline-offset-4">VariableYSports@Gmail.com</a>
        </div>
      </div>
    </footer>
  );
}
