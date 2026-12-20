import Link from "next/link";

export function SiteHeader({ home = false }: { home?: boolean }) {
  return (
    <>
      <div className="bg-green-950 px-5 py-2 text-center text-[11px] font-semibold tracking-wide text-white sm:text-xs">
        <span className="text-yellow-300">WEEKLY SCHEDULE</span>
        {" · "}Check announcements for updates{" · "}
        <a href="mailto:VariableYSports@Gmail.com" className="underline underline-offset-2">
          Questions? VariableYSports@Gmail.com
        </a>
      </div>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-green-900 shadow-lg">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3 whitespace-nowrap text-white">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-yellow-400 text-sm font-black tracking-tight text-yellow-300">LM</span>
            <span className="text-sm font-extrabold tracking-tight sm:text-lg">Little Musketeers Sports</span>
          </Link>
          <div className="flex w-full items-center gap-4 overflow-x-auto whitespace-nowrap pb-1 text-sm font-semibold text-white sm:gap-6 lg:w-auto lg:pb-0">
            <a href={home ? "#programs" : "/#programs"} className="hover:text-yellow-300">Programs</a>
            <a href={home ? "#this-week" : "/#this-week"} className="hover:text-yellow-300">This Week</a>
            <Link href="/schedules" className="hover:text-yellow-300">Calendar</Link>
            <Link href="/announcements" className="hover:text-yellow-300">Announcements</Link>
            <a href="https://st-theresa-athletics.vercel.app/" className="rounded-md border border-yellow-400 px-3 py-2 text-yellow-300 transition hover:bg-yellow-400 hover:text-green-950">
              St. Theresa Athletics <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className="scroll-mt-40 bg-green-950 px-5 py-10 text-white sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-lg font-extrabold">Little Musketeers Sports</p>
          <p className="mt-2 text-sm text-green-100">One for all. All for one.</p>
        </div>
        <div className="text-sm">
          <p className="text-green-100">Questions? We&apos;re here to help.</p>
          <a href="mailto:VariableYSports@Gmail.com" className="mt-1 inline-block font-bold text-yellow-300 underline underline-offset-4">VariableYSports@Gmail.com</a>
        </div>
      </div>
    </footer>
  );
}
