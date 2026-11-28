import Link from "next/link";

const announcements = [
  {
    date: "Dec 1",
    type: "Cancellation",
    title: "Practice canceled due to weather",
    message: "Monday's outdoor practice is canceled because of rain. We will update you about makeup times.",
  },
  {
    date: "Nov 28",
    type: "Update",
    title: "Game time change",
    message: "Friday's game now starts at 4:30 PM instead of 4:00 PM.",
  },
  {
    date: "Nov 25",
    type: "Info",
    title: "Registration is open",
    message: "Spring season registration is now open. Contact us with any questions.",
  },
];

export default function AnnouncementsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="bg-blue-900 px-6 py-4 text-white">
        <h1 className="text-2xl font-bold">Little Musketeers Sports</h1>
      </header>

      <section className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/" className="text-blue-900 underline">
          ← Back to Home
        </Link>

        <h2 className="mt-6 text-3xl font-bold">Announcements</h2>
        <p className="mt-2 text-slate-600">
          These are example announcements only. Real updates will go here.
        </p>

        <div className="mt-8 space-y-4">
          {announcements.map((item) => (
            <div
              key={item.date + item.title}
              className={
                item.type === "Cancellation"
                  ? "rounded-lg border-l-4 border-red-600 bg-red-50 p-5"
                  : "rounded-lg border-l-4 border-blue-900 bg-blue-50 p-5"
              }
            >
              <p className="text-sm font-semibold text-slate-600">
                {item.date} · {item.type}
              </p>
              <h3 className="mt-1 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2">{item.message}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
