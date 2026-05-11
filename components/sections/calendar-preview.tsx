import Link from "next/link";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { CalendarEvent, formatDate } from "@/lib/content";

export function CalendarPreview({ events }: { events: CalendarEvent[] }) {
  const upcoming = events
    .filter((event) => event.published)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);

  return (
    <section id="calendar" className="bg-white py-20 md:py-32">
      <div className="section-shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="School calendar"
            title="Key dates for parents, learners, and the school community."
          />
          <ButtonLink href="/calendar">View full calendar</ButtonLink>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {upcoming.map((event, index) => (
            <Reveal key={event.id} delay={index * 0.06} className="border border-slate-200 bg-mist p-7 transition hover:border-skybrand hover:shadow-soft">
              <div className="flex items-center gap-3 text-royal">
                <CalendarDays className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-[0.2em]">{formatDate(event.date)}</span>
              </div>
              <h3 className="mt-6 font-serif text-3xl text-navy-950">{event.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{event.description}</p>
              <div className="mt-6 space-y-2 text-sm text-slate-600">
                <p className="flex gap-2"><Clock className="h-4 w-4 text-skybrand" />{event.startTime} - {event.endTime}</p>
                <p className="flex gap-2"><MapPin className="h-4 w-4 text-skybrand" />{event.location}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Link href="/calendar" className="mt-8 inline-flex text-sm font-bold uppercase tracking-[0.18em] text-royal hover:text-navy-950">
          Open monthly calendar
        </Link>
      </div>
    </section>
  );
}
