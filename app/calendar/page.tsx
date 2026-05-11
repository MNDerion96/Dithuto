import { CalendarDays, Clock, MapPin } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";
import { formatDate, getContent } from "@/lib/content";

export const metadata = {
  title: "School Calendar"
};

export default async function CalendarPage() {
  const content = await getContent();
  const events = content.events
    .filter((event) => event.published)
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <Navbar />
      <main className="bg-mist">
        <section className="bg-blue-radial pb-20 pt-36 text-white">
          <div className="section-shell">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-skybrand">School calendar</p>
            <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-tight md:text-7xl">Events, term moments, and important school dates.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/74">Keep up with parent meetings, academic dates, sports activities, admissions moments, and school community events.</p>
          </div>
        </section>
        <section className="py-16 md:py-24">
          <div className="section-shell">
            <div className="grid gap-5">
              {events.map((event) => (
                <article key={event.id} className="grid gap-6 bg-white p-7 shadow-soft md:grid-cols-[220px_1fr] md:p-8">
                  <div>
                    <div className="flex items-center gap-3 text-royal">
                      <CalendarDays className="h-5 w-5" />
                      <span className="text-xs font-bold uppercase tracking-[0.2em]">{formatDate(event.date)}</span>
                    </div>
                    <p className="mt-3 inline-flex bg-mist px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-navy-950">{event.category}</p>
                  </div>
                  <div>
                    <h2 className="font-serif text-3xl text-navy-950 md:text-4xl">{event.title}</h2>
                    <p className="mt-4 leading-8 text-slate-600">{event.description}</p>
                    <div className="mt-6 flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:gap-8">
                      <span className="flex gap-2"><Clock className="h-4 w-4 text-skybrand" />{event.startTime} - {event.endTime}</span>
                      <span className="flex gap-2"><MapPin className="h-4 w-4 text-skybrand" />{event.location}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <Link href="/" className="mt-10 inline-flex text-sm font-bold uppercase tracking-[0.18em] text-royal hover:text-navy-950">Back to homepage</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
