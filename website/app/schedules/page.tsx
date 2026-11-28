import Link from "next/link";

const schedule = [
  { day: "Monday", time: "3:30 PM", activity: "Basketball Practice", location: "School Gym" },
  { day: "Wednesday", time: "3:30 PM", activity: "Soccer Practice", location: "Back Field" },
  { day: "Friday", time: "4:00 PM", activity: "Game Day", location: "To be announced" },
];

export default function SchedulesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="bg-blue-900 px-6 py-4 text-white">
        <h1 className="text-2xl font-bold">Little Musketeers Sports</h1>
      </header>

      <section className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/" className="text-blue-900 underline">
          ← Back to Home
        </Link>

        <h2 className="mt-6 text-3xl font-bold">Practice and Game Schedule</h2>
        <p className="mt-2 text-slate-600">
          These are example times only. Real schedules will go here.
        </p>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="bg-blue-50">
              <tr>
                <th className="border p-3">Day</th>
                <th className="border p-3">Time</th>
                <th className="border p-3">Activity</th>
                <th className="border p-3">Location</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((item) => (
                <tr key={item.day + item.activity}>
                  <td className="border p-3">{item.day}</td>
                  <td className="border p-3">{item.time}</td>
                  <td className="border p-3">{item.activity}</td>
                  <td className="border p-3">{item.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
